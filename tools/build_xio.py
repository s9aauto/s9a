#!/usr/bin/env python3
"""XIO 전용 진단기 온라인 과정(벤츠·BMW·VAG) 원본 HTML → jsDelivr 로더 JS (2026-12-17)

사용: python3 tools/build_xio.py <브랜드 benz|bmw|vag> <원본 index.html> [자료 출력 json]

무엇을 하나
 · 원본 화면(HTML·CSS·스크립트)은 그대로 두고, 유료 자료만 뺍니다.
   - 강의 영상 번호·해시, 퀴즈·시험 문제와 정답·해설이 든 자료 묶음
     (benz: CHAPTERS·LEXAMS / bmw: CHAPTERS / vag: VIDEO·CURRICULUM·LESSON_EXAMS)
   - 빠진 자리는 window.__S9XIO.<이름> 을 읽게 바꿉니다.
 · 빠진 자료는 세 번째 인자로 준 json 파일에만 씁니다(저장소에 넣지 않음).
   회원에게는 Supabase 함수 xio-course 가 권한을 확인한 뒤에만 내려 줍니다
   (2027-01-02 부터: S9 회원 로그인 + 수강권. 예전 방식인 위젯의 data-token 은 서버에서 그 과정의 토큰이 켜져 있을 때만 통함).
 · 글꼴(base64)은 pages/xio/fonts/ 의 파일로 떼어 내 jsDelivr 주소로 바꿉니다.
 · 화면은 기존 Netlify 방식처럼 iframe 안에 그려서(srcdoc) 아임웹 디자인과 섞이지 않습니다.
 · 영상 번호(8~10자리 숫자), 정답 표시(a:숫자, c:숫자), 토큰처럼 보이는 글자가 남으면 멈춥니다.

아임웹 코드 위젯:
  <div id="s9xio-<브랜드>"></div>
  <script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/xio/<브랜드>.js"></script>
로더(안내·로그인 화면과 강의실 여는 동작)는 tools/xio_loader.js 가 틀이고, tools/xio_loader.py 가 과정 이름·결제 주소·화면을 끼워 넣습니다.
"""
import os, re, sys, json, base64, hashlib, os, subprocess
sys.path.insert(0, os.path.dirname(__file__))
from jsscan import match_end, strip_block_comments

DATA = {'benz': ['CHAPTERS', 'LEXAMS'], 'bmw': ['CHAPTERS'], 'vag': ['VIDEO', 'CURRICULUM', 'LESSON_EXAMS']}
REPO = 's9aauto/s9a'
CDN = 'https://cdn.jsdelivr.net/gh/%s@main/pages/xio/' % REPO

brand, src = sys.argv[1], sys.argv[2]
data_out = sys.argv[3] if len(sys.argv) > 3 else None
here = os.path.dirname(os.path.abspath(__file__))
pages = os.path.join(here, '..', 'pages', 'xio')
t = open(src, encoding='utf-8').read()

# 1) 유료 자료 묶음 떼기
sc0 = t.rfind('<script>')
extracted = {}
for nm in DATA[brand]:
    m = re.search(r'(const|let|var)\s+' + nm + r'\s*=\s*', t[sc0:])
    if not m:
        sys.exit('멈춤: %s 를 못 찾음' % nm)
    st = sc0 + m.end(); en = match_end(t, st)
    lit = t[st:en]
    js = 'const v=(%s);process.stdout.write(JSON.stringify(v));' % lit
    out = subprocess.run(['node', '-e', js], capture_output=True, text=True)
    if out.returncode:
        sys.exit('멈춤: %s 변환 실패 %s' % (nm, out.stderr[:300]))
    extracted[nm] = json.loads(out.stdout)
    t = t[:st] + '(window.__S9XIO||{})[%s]' % json.dumps(nm) + t[en:]

# 2) 글꼴 떼기
os.makedirs(os.path.join(pages, 'fonts'), exist_ok=True)
def font_sub(m):
    raw = base64.b64decode(m.group(2))
    h = hashlib.sha1(raw).hexdigest()[:10]
    name = '%s-%s.woff' % (brand, h)
    open(os.path.join(pages, 'fonts', name), 'wb').write(raw)
    return 'url(%sfonts/%s)' % (CDN, name)
t = re.sub(r'url\((["\']?)data:font/woff;base64,([A-Za-z0-9+/=]+)\1\)', font_sub, t)
t = re.sub(r'<!--.*?-->', '', t, flags=re.S)
# 스크립트 안 /* */ 주석 지움(작성 안내 주석에 예시 영상 번호·정답 예시가 있음) + 문법 확인
def _clean(m):
    body = strip_block_comments(m.group(1))
    chk = subprocess.run(['node', '-e', 'new Function(require("fs").readFileSync(0,"utf8"))'], input=body, capture_output=True, text=True)
    if chk.returncode:
        sys.exit('멈춤: 주석 정리 후 문법 오류 ' + chk.stderr[:300])
    return '<script>' + body + '</script>'
t = re.sub(r'<script>(.*?)</script>', _clean, t, flags=re.S)

# 3) 남은 유료 흔적·토큰 검사
script = ''.join(re.findall(r'<script>(.*?)</script>', t, flags=re.S))
probs = []
for bad in ('S9test-', 'eyJhbGci', 'sk-ant', 'service_role'):
    if bad in t: probs.append(bad)
if re.search(r'vimeo\s*:\s*["\']\d{6,}', script): probs.append('영상 번호')
if re.search(r'player\.vimeo\.com/video/\d{6,}', t): probs.append('영상 주소')
if re.search(r'[?&]h=[0-9a-f]{6,}', t): probs.append('영상 해시')
if re.search(r'\b(a|c)\s*:\s*\d\s*[,}]', script): probs.append('정답 표시')
if probs:
    sys.exit('멈춤: 원본에 남은 것 %s' % probs)

# 4) 로더 JS — 틀은 tools/xio_loader.js (S9 회원 로그인으로 수강권 확인, 2027-01-02). 로더만 바꿀 때는 tools/rewrap_xio.py
from xio_loader import make_loader
loader = make_loader(brand, t)
out_js = os.path.join(pages, brand + '.js')
open(out_js, 'w', encoding='utf-8').write(loader)
if data_out:
    json.dump(extracted, open(data_out, 'w', encoding='utf-8'), ensure_ascii=False)
print(out_js, len(loader), '자료', {k: len(json.dumps(v, ensure_ascii=False)) for k, v in extracted.items()})

# 로더(바뀌지 않음) + 실제 화면(.app.js)으로 나눔 — 방문자 브라우저 7일 저장 문제 해결
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make_boot import make_boot
make_boot(out_js, root_id='s9xio-' + brand)   # 자리 이름을 직접 넘김(로더 틀은 이름을 변수로 쓰므로 찾아내지 못함)

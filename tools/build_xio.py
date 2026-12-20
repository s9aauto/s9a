#!/usr/bin/env python3
"""XIO 전용 진단기 온라인 과정(벤츠·BMW·VAG) 원본 HTML → jsDelivr 로더 JS (2026-12-17)

사용: python3 tools/build_xio.py <브랜드 benz|bmw|vag> <원본 index.html> [자료 출력 json]

무엇을 하나
 · 원본 화면(HTML·CSS·스크립트)은 그대로 두고, 유료 자료만 뺍니다.
   - 강의 영상 번호·해시, 퀴즈·시험 문제와 정답·해설이 든 자료 묶음
     (benz: CHAPTERS·LEXAMS / bmw: CHAPTERS / vag: VIDEO·CURRICULUM·LESSON_EXAMS)
   - 빠진 자리는 window.__S9XIO.<이름> 을 읽게 바꿉니다.
 · 빠진 자료는 세 번째 인자로 준 json 파일에만 씁니다(저장소에 넣지 않음).
   회원에게는 Supabase 함수 xio-course 가 위젯의 data-token 을 확인한 뒤에만 내려 줍니다.
 · 글꼴(base64)은 pages/xio/fonts/ 의 파일로 떼어 내 jsDelivr 주소로 바꿉니다.
 · 화면은 기존 Netlify 방식처럼 iframe 안에 그려서(srcdoc) 아임웹 디자인과 섞이지 않습니다.
 · 영상 번호(8~10자리 숫자), 정답 표시(a:숫자, c:숫자), 토큰처럼 보이는 글자가 남으면 멈춥니다.

아임웹 코드 위젯(회원 전용 페이지):
  <div id="s9xio-<브랜드>" data-token="이용권 토큰"></div>
  <script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/xio/<브랜드>.js"></script>
"""
import os, re, sys, json, base64, hashlib, os, subprocess
sys.path.insert(0, os.path.dirname(__file__))
from jsscan import match_end, strip_block_comments

DATA = {'benz': ['CHAPTERS', 'LEXAMS'], 'bmw': ['CHAPTERS'], 'vag': ['VIDEO', 'CURRICULUM', 'LESSON_EXAMS']}
REPO = 's9aauto/s9a'
CDN = 'https://cdn.jsdelivr.net/gh/%s@main/pages/xio/' % REPO
FUNC = 'https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/xio-course'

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

# 4) 로더 JS
root_id = 's9xio-' + brand
loader = r'''/* XIO 전용 진단기 온라인 과정 (%(brand)s) — jsDelivr 로더 (tools/build_xio.py 로 만듦, 직접 고치지 마세요)
   아임웹 회원 전용 페이지 코드 위젯:
     <div id="%(root)s" data-token="이용권 토큰"></div>
     <script src="%(cdn)s%(brand)s.js"></script>
   화면만 공개 저장소에 있고, 강의 영상 번호·문제·정답은 Supabase 함수 xio-course 가 토큰을 확인한 뒤에만 보냅니다. */
(function(){
  'use strict';
  var cs=document.currentScript;
  var root=document.getElementById(%(rootj)s);
  if(!root){ root=document.createElement('div'); root.id=%(rootj)s; (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(root, cs||null); }
  if(root.getAttribute('data-s9-done')) return; root.setAttribute('data-s9-done','1');
  var token=(root.getAttribute('data-token')||'').trim();
  var HTML=%(html)s;
  /* iframe 안에서 쓰는 도우미: (1) 화면 전환 때 바깥 페이지를 과정 화면 위쪽으로 올림
     (2) Vimeo 영상이 끝나면 알려 줌(시청 완료 → 강의 시험) */
  var HELP="(function(){var fe=window.frameElement;if(fe){window.scrollTo=function(a,b){try{var y=(a&&typeof a==='object')?(a.top||0):(+b||0);var P=fe.ownerDocument.defaultView;var t=fe.getBoundingClientRect().top+y;if(t<0||t>P.innerHeight*0.5){P.scrollTo({top:Math.max(0,P.pageYOffset+t-140),behavior:'smooth'});}}catch(e){}};}"
   +"var cur=null;function hook(){if(!cur)return;['ended','timeupdate'].forEach(function(n){try{cur.f.contentWindow.postMessage(JSON.stringify({method:'addEventListener',value:n}),'*');}catch(e){}});}"
   +"window.addEventListener('message',function(e){if(!cur||!/^https:\\/\\/player\\.vimeo\\.com$/.test(e.origin)||e.source!==cur.f.contentWindow)return;var d=e.data;if(typeof d==='string'){try{d=JSON.parse(d);}catch(x){return;}}if(!d||!d.event)return;if(d.event==='ready'){hook();return;}"
   +"var x=d.data||{};var end=d.event==='ended'||(d.event==='timeupdate'&&x.duration>30&&(x.duration-x.seconds<=1.5||x.percent>=0.99));if(end&&!cur.done){cur.done=true;try{cur.cb();}catch(y){}}});"
   +"window.__s9VimeoEnd=function(f,cb){if(!f)return;cur={f:f,cb:cb,done:false};f.addEventListener('load',function(){setTimeout(hook,300);});hook();};})();";
  function msg(t){ root.innerHTML='<div style="padding:40px 16px;text-align:center;font:15px/1.6 sans-serif;color:#555">'+t+'</div>'; }
  if(!token){ msg('이 과정은 회원 전용입니다. 로그인 후 다시 열어 주세요.'); return; }
  msg('강의를 불러오는 중입니다…');
  fetch(%(func)s,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({brand:%(brandj)s,token:token})})
    .then(function(r){ return r.json().then(function(j){ return {ok:r.ok,j:j}; }); })
    .then(function(res){
      if(!res.ok||!res.j||!res.j.data){ msg((res.j&&res.j.message)||'강의를 열 수 없습니다. 관리자에게 문의해 주세요.'); return; }
      var inject='<script>window.__S9XIO='+JSON.stringify(res.j.data).replace(/<\//g,'<\\/')+';<\/script>';
      inject+='<script>'+HELP+'<\/script>';
      var doc=HTML.replace(/<script>/,inject+'<script>');
      var f=document.createElement('iframe');
      f.setAttribute('title','XIO 온라인 과정');
      f.setAttribute('allow','autoplay; fullscreen; picture-in-picture');
      f.setAttribute('allowfullscreen','');
      f.style.cssText='width:100%%;border:0;display:block;min-height:600px';
      root.innerHTML=''; root.appendChild(f);
      f.srcdoc=doc;
      var fit=function(){ try{ var d=f.contentDocument; if(d&&d.documentElement){ f.style.height=Math.max(600,d.documentElement.scrollHeight)+'px'; } }catch(e){} };
      f.addEventListener('load',function(){ fit(); try{ new ResizeObserver(fit).observe(f.contentDocument.documentElement); }catch(e){ setInterval(fit,1000); } });
    })
    .catch(function(){ msg('네트워크 오류로 강의를 불러오지 못했습니다. 잠시 후 다시 열어 주세요.'); });
})();
''' % {'brand': brand, 'brandj': json.dumps(brand), 'root': root_id, 'rootj': json.dumps(root_id),
       'cdn': CDN, 'func': json.dumps(FUNC), 'html': json.dumps(t, ensure_ascii=False)}
out_js = os.path.join(pages, brand + '.js')
open(out_js, 'w', encoding='utf-8').write(loader)
if data_out:
    json.dump(extracted, open(data_out, 'w', encoding='utf-8'), ensure_ascii=False)
print(out_js, len(loader), '자료', {k: len(json.dumps(v, ensure_ascii=False)) for k, v in extracted.items()})

# 로더(바뀌지 않음) + 실제 화면(.app.js)으로 나눔 — 방문자 브라우저 7일 저장 문제 해결
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make_boot import make_boot
make_boot(out_js)

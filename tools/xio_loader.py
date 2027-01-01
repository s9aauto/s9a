#!/usr/bin/env python3
"""XIO 강의실 로더 만들기 — tools/xio_loader.js(틀)에 과정 이름·결제 주소·원본 화면(HTML)을 끼워 pages/xio/<브랜드>.app.js 내용을 만든다.
build_xio.py(원본 HTML 에서 새로 만들 때)와 rewrap_xio.py(지금 있는 .app.js 의 화면은 그대로 두고 로더만 바꿀 때)가 같이 쓴다.
틀 파일은 그대로도 문법이 맞는 JS 다(자리 표시: /*@이름*/기본값/*@*/ , 머리말의 @@BRAND@@)."""
import json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
# 과정 이름(안내 화면 제목)과 결제 상품 주소(pages/xio/lab.app.js 의 PAY 와 같은 값)
COURSE = {
    'bmw':  {'title': 'BMW 전용진단기 기본과정',  'pay': 'https://s9a.co.kr/1524/?idx=320'},
    'benz': {'title': '벤츠 전용진단기 기본과정', 'pay': 'https://s9a.co.kr/1524/?idx=321'},
    'vag':  {'title': 'VAG 전용진단기 기본과정',  'pay': 'https://s9a.co.kr/1524/?idx=322'},
}

def make_loader(brand, html):
    tpl = open(os.path.join(HERE, 'xio_loader.js'), encoding='utf-8').read()
    c = COURSE[brand]
    for name, value in (('brand', json.dumps(brand)), ('title', json.dumps(c['title'], ensure_ascii=False)),
                        ('pay', json.dumps(c['pay'])), ('html', json.dumps(html, ensure_ascii=False))):
        pat = re.compile(r'/\*@%s\*/.*?/\*@\*/' % name, re.S)
        if len(pat.findall(tpl)) != 1:
            raise SystemExit('멈춤: 틀(xio_loader.js)에 자리 표시 %s 가 한 번만 있어야 함' % name)
        tpl = pat.sub(lambda m, v=value: v, tpl)
    if '/*@' in tpl or '@@BRAND@@' not in tpl:
        raise SystemExit('멈춤: 틀(xio_loader.js)의 자리 표시가 맞지 않음')
    return tpl.replace('@@BRAND@@', brand)

def read_html(app_js):
    """지금 있는 pages/xio/<브랜드>.app.js 에서 원본 화면(HTML 글자)을 꺼낸다."""
    src = open(app_js, encoding='utf-8').read()
    i = src.find('var HTML=')
    if i < 0:
        raise SystemExit('멈춤: %s 에 var HTML= 이 없음' % app_js)
    html, _ = json.JSONDecoder().raw_decode(src[i + len('var HTML='):])
    if not isinstance(html, str) or '<script>' not in html or '__S9XIO' not in html:
        raise SystemExit('멈춤: %s 의 화면 내용이 예상과 다름' % app_js)
    return html

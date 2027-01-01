#!/usr/bin/env python3
"""XIO 강의실: 화면(원본 HTML)은 그대로 두고 로더만 새 틀(tools/xio_loader.js)로 다시 만든다.

사용: python3 tools/rewrap_xio.py <브랜드 benz|bmw|vag> [더…]

원본 HTML 과 자료(json)가 없어도 된다 — 지금 있는 pages/xio/<브랜드>.app.js 안의 화면 글자를 꺼내 그대로 다시 넣는다.
pages/xio/<브랜드>.js(바뀌지 않는 작은 로더)는 건드리지 않는다. 끝난 뒤 push → 5분쯤 뒤 퍼지:
  https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/xio/<브랜드>.app.js
"""
import os, sys, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from xio_loader import make_loader, read_html, COURSE

pages = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'pages', 'xio')
for brand in sys.argv[1:]:
    if brand not in COURSE:
        sys.exit('멈춤: 브랜드는 %s 중 하나' % ' | '.join(COURSE))
    app = os.path.join(pages, brand + '.app.js')
    html = read_html(app)
    out = make_loader(brand, html)
    chk = subprocess.run(['node', '--check', '-'], input=out, capture_output=True, text=True)
    if chk.returncode:
        sys.exit('멈춤: 만든 파일의 문법 오류 ' + chk.stderr[:300])
    open(app, 'w', encoding='utf-8').write(out)
    if read_html(app) != html:
        sys.exit('멈춤: 다시 만든 %s 의 화면 내용이 원래와 다름' % app)
    print(app, len(out), '화면', len(html))

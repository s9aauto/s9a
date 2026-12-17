#!/usr/bin/env python3
"""아임웹 코드 위젯 HTML 한 개 → jsDelivr 로더용 JS 한 개 (2026-12-17)
사용: python3 tools/wrap_widget.py <원본.html> <출력.js> <자리 id> "<설명>"
 · 원본의 <link>·<style> 은 head 에, 마크업은 자리 div 안에, <script> 는 마크업을 넣은 뒤 그대로 실행
 · 원본 주석(<!-- -->)은 뺌. 원본 내용은 바꾸지 않음
 · 토큰처럼 보이는 문자열(S9test-, eyJhbGci, sk-ant, service_role)이 있으면 멈춤 — 공개 저장소이므로
"""
import re, sys, json
src, out, root_id, desc = sys.argv[1:5]
t = open(src, encoding='utf-8').read()
for bad in ('S9test-', 'eyJhbGci', 'sk-ant', 'service_role'):
    if bad in t:
        sys.exit('멈춤: %s 에 %s 가 있습니다' % (src, bad))
t = re.sub(r'<!--.*?-->', '', t, flags=re.S)
links = re.findall(r'<link\b[^>]*>', t, flags=re.I)
styles = re.findall(r'<style\b[^>]*>(.*?)</style>', t, flags=re.S | re.I)
scripts = re.findall(r'<script\b[^>]*>(.*?)</script>', t, flags=re.S | re.I)
markup = t
for pat in (r'<link\b[^>]*>', r'<style\b[^>]*>.*?</style>', r'<script\b[^>]*>.*?</script>'):
    markup = re.sub(pat, '', markup, flags=re.S | re.I)
markup = markup.strip()
hrefs = [re.search(r'href="([^"]+)"', l).group(1) for l in links if 'stylesheet' in l and 'href=' in l]
js = []
js.append('/* %s — jsDelivr 로더용 (원본: %s · 옮김 2026-12-17)\n' % (desc, src.split('/')[-1]))
js.append('   아임웹 코드 위젯 2줄:\n     <div id="%s"></div>\n     <script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/%s"></script>\n' % (root_id, out.split('pages/')[-1]))
js.append('   수정: 원본 HTML 고친 뒤 python3 tools/wrap_widget.py 로 다시 만들고 push → https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/%s */\n' % out.split('pages/')[-1])
js.append('(function(){\n  \'use strict\';\n  var cs=document.currentScript;\n')
js.append('  var root=document.getElementById(%s);\n' % json.dumps(root_id))
js.append('  if(!root){ root=document.createElement("div"); root.id=%s; (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(root, cs||null); }\n' % json.dumps(root_id))
js.append('  if(root.getAttribute("data-s9-done")) return; root.setAttribute("data-s9-done","1");\n')
js.append('  var LINKS=%s;\n' % json.dumps(hrefs, ensure_ascii=False))
js.append('  LINKS.forEach(function(h){ if(!document.querySelector(\'link[href="\'+h+\'"]\')){ var l=document.createElement("link"); l.rel="stylesheet"; l.href=h; document.head.appendChild(l);} });\n')
js.append('  var CSS=%s;\n' % json.dumps('\n'.join(styles), ensure_ascii=False))
js.append('  var st=document.createElement("style"); st.textContent=CSS; document.head.appendChild(st);\n')
js.append('  root.innerHTML=%s;\n' % json.dumps(markup, ensure_ascii=False))
for i, s in enumerate(scripts):
    js.append('  // ── 원본 스크립트 %d ──\n  (function(){\n%s\n  })();\n' % (i + 1, s.strip('\n')))
js.append('})();\n')
open(out, 'w', encoding='utf-8').write(''.join(js))
print(out, 'links', len(hrefs), 'styles', len(styles), 'scripts', len(scripts), 'markup', len(markup))

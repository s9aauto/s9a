#!/usr/bin/env python3
"""pages/X.js(완성본)를 X.app.js 로 옮기고, X.js 는 바뀌지 않는 작은 로더로 바꿉니다.
jsDelivr 가 @main 파일을 방문자 브라우저에 7일 저장하므로, 로더가 X.app.js 를 10분마다 바뀌는 주소(?t=)로 불러와
GitHub 수정이 빨리 반영되게 합니다. (diag_start.js 와 같은 방식)
사용: python3 tools/make_boot.py pages/xio/benz.js [더 많은 파일…]
wrap_widget.py · build_xio.py 가 끝에서 자동으로 부릅니다."""
import sys, os, re, json

BOOT_MARK = '/* S9 로더(바뀌지 않음)'

def make_boot(path, root_id=None, css=None):
    src = open(path, encoding='utf-8').read()
    if src.startswith(BOOT_MARK):
        return False  # 이미 로더
    name = os.path.basename(path)[:-3]
    app = os.path.join(os.path.dirname(path), name + '.app.js')
    open(app, 'w', encoding='utf-8').write(src)
    if root_id is None:
        m = re.search(r'getElementById\(\s*["\']([^"\']+)["\']\s*\)', src)
        root_id = m.group(1) if m else None
    lines = [BOOT_MARK + ' — 실제 화면은 같은 폴더의 %s.app.js 입니다. 고칠 때는 그 파일을 고치세요.' % name,
             '   이 파일은 %s.app.js 를 10분마다 바뀌는 주소(?t=)로 불러옵니다(jsDelivr 가 @main 파일을 브라우저에 7일 저장하므로). */' % name,
             '(function () {',
             "  'use strict';",
             '  var cs = document.currentScript;',
             "  var base = (cs && cs.src) ? cs.src.replace(/[^\\/?#]*([?#].*)?$/, '') : '';",
             '  var t = Math.floor(Date.now() / 600000);']
    if root_id:
        lines += ['  var rid = %s;' % json.dumps(root_id),
                  '  if (!document.getElementById(rid)) {',
                  "    var slot = document.createElement('div'); slot.id = rid;",
                  '    if (cs && cs.parentNode && document.body && document.body.contains(cs)) cs.parentNode.insertBefore(slot, cs);',
                  '    else if (document.body) document.body.appendChild(slot);',
                  '  }']
    for c in (css or []):
        lines += ["  if (!document.querySelector('link[data-s9-app=\"%s\"]')) {" % c,
                  "    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = base + %s + '?t=' + t; l.setAttribute('data-s9-app', %s);" % (json.dumps(c), json.dumps(c)),
                  '    (document.head || document.documentElement).appendChild(l);',
                  '  }']
    lines += ["  if (document.querySelector('script[data-s9-app=\"%s\"]')) return;" % (name + '.app.js'),
              "  var s = document.createElement('script');",
              "  s.src = base + %s + '?t=' + t;" % json.dumps(name + '.app.js'),
              "  s.setAttribute('data-s9-app', %s);" % json.dumps(name + '.app.js'),
              '  (document.head || document.documentElement).appendChild(s);',
              '})();', '']
    open(path, 'w', encoding='utf-8').write('\n'.join(lines))
    return True

if __name__ == '__main__':
    for p in sys.argv[1:]:
        print(p, '→ 로더' if make_boot(p) else '(이미 로더)')

/* S9 로더(바뀌지 않음) — 실제 화면은 같은 폴더의 back_electrical.app.js 입니다. 고칠 때는 그 파일을 고치세요.
   이 파일은 back_electrical.app.js 를 10분마다 바뀌는 주소(?t=)로 불러옵니다(jsDelivr 가 @main 파일을 브라우저에 7일 저장하므로). */
(function () {
  'use strict';
  var cs = document.currentScript;
  var base = (cs && cs.src) ? cs.src.replace(/[^\/?#]*([?#].*)?$/, '') : '';
  var t = Math.floor(Date.now() / 600000);
  var rid = "s9-diag-back-electrical";
  if (!document.getElementById(rid)) {
    var slot = document.createElement('div'); slot.id = rid;
    if (cs && cs.parentNode && document.body && document.body.contains(cs)) cs.parentNode.insertBefore(slot, cs);
    else if (document.body) document.body.appendChild(slot);
  }
  if (document.querySelector('script[data-s9-app="back_electrical.app.js"]')) return;
  var s = document.createElement('script');
  s.src = base + "back_electrical.app.js" + '?t=' + t;
  s.setAttribute('data-s9-app', "back_electrical.app.js");
  (document.head || document.documentElement).appendChild(s);
})();

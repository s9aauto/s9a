/* S9 피트스톱 연차 관리자 — 로더 (아임웹 /pit_stop_admin 코드 위젯이 부르는 파일)
     <div id="s9-pit_stop_admin"></div>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/pit_stop_admin.js"></script>
   · 화면·스타일·동작은 같은 폴더의 pit_stop_admin.app.js 에 있습니다. 고칠 때는 그 파일을 고칩니다.
   · 이 파일은 pit_stop_admin.app.js 를 10분마다 바뀌는 주소(?t=)로 불러옵니다(jsDelivr 가 @main 파일을 브라우저에 7일 저장하게 하므로).
     이 파일은 고치지 않습니다. 접근 제한은 아임웹 회원 등급으로 합니다. */
(function () {
  'use strict';
  var cs = document.currentScript;
  var base = (cs && cs.src) ? cs.src.replace(/[^\/?#]*([?#].*)?$/, '') : 'https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/';
  if (!document.getElementById('s9-pit_stop_admin')) {
    var slot = document.createElement('div'); slot.id = 's9-pit_stop_admin';
    if (cs && cs.parentNode && document.body && document.body.contains(cs)) cs.parentNode.insertBefore(slot, cs);
    else document.body.appendChild(slot);
  }
  if (document.querySelector('script[data-s9-pit-stop-admin-app]')) return;
  var app = document.createElement('script');
  app.src = base + 'pit_stop_admin.app.js?t=' + Math.floor(Date.now() / 600000);
  app.setAttribute('data-s9-pit-stop-admin-app', '');
  (document.head || document.documentElement).appendChild(app);
})();

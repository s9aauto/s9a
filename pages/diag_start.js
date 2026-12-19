/* S9 정비 진단실 — 차량진단 페이지 로더 (아임웹 /diag_start 코드 위젯이 부르는 파일)
     <div id="s9-diag_start" data-cfg='{"diagAdminPw":"(값)"}'></div>
     <script>window.S9_CFG=Object.assign(window.S9_CFG||{},{"diagAdminPw":"(값)"});</script>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/diag_start.js"></script>
   · 관리자 비밀번호(diagAdminPw)는 이 저장소에 없습니다. 아임웹 위젯의 자리 div(data-cfg)와 설정 줄 두 곳에만 둡니다.
   · 화면·스타일·동작은 같은 폴더의 diag_start.app.js 에 있습니다. 고칠 때는 그 파일을 고칩니다.
   · 이 파일은 diag_start.app.js 를 10분마다 바뀌는 주소(?t=)로 불러옵니다(jsDelivr 가 @main 파일을 브라우저에 7일 저장하게 하므로).
     이 파일은 고치지 않습니다. 접근 제한은 아임웹 회원 등급으로 합니다. */
(function () {
  'use strict';
  var cs = document.currentScript;
  var base = (cs && cs.src) ? cs.src.replace(/[^\/?#]*([?#].*)?$/, '') : 'https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/';
  if (!document.getElementById('s9-diag_start')) {
    var slot = document.createElement('div'); slot.id = 's9-diag_start';
    if (cs && cs.parentNode && document.body && document.body.contains(cs)) cs.parentNode.insertBefore(slot, cs);
    else document.body.appendChild(slot);
  }
  if (document.querySelector('script[data-s9-diag-start-app]')) return;
  var app = document.createElement('script');
  app.src = base + 'diag_start.app.js?t=' + Math.floor(Date.now() / 600000);
  app.setAttribute('data-s9-diag-start-app', '');
  (document.head || document.documentElement).appendChild(app);
})();

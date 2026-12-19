/* S9 작업 매뉴얼 승인 — 로더 (아임웹 /manual_admin 코드 위젯이 부르는 파일 · 관리자 전용 페이지)
     <div id="s9-manual_admin" data-cfg='{"laborAdminKey":"(값)","memberToken":"(값)"}' data-write-url="/work_manual"></div>
     <script>window.S9_CFG=Object.assign(window.S9_CFG||{},{"laborAdminKey":"(값)","memberToken":"(값)"});</script>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/manual_admin.js"></script>
   · 관리자 키(laborAdminKey — 작업시간 승인 페이지와 같은 값)·회원 토큰(memberToken)은 이 저장소에 없습니다. 아임웹 위젯 두 곳에만 둡니다.
   · data-write-url 은 위쪽 "✎ 작성 페이지" 링크 주소 (비우면 링크 숨김)
   · 화면·스타일·동작은 같은 폴더의 manual_admin.app.js 에 있습니다. 고칠 때는 그 파일을 고칩니다.
   · 이 파일은 manual_admin.app.js 를 10분마다 바뀌는 주소(?t=)로 불러옵니다(jsDelivr 가 @main 파일을 브라우저에 7일 저장하게 하므로).
     이 파일은 고치지 않습니다. 접근 제한은 아임웹 페이지 접근 권한(관리자 등급)으로 합니다. */
(function () {
  'use strict';
  var cs = document.currentScript;
  var base = (cs && cs.src) ? cs.src.replace(/[^\/?#]*([?#].*)?$/, '') : 'https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/';
  if (!document.getElementById('s9-manual_admin')) {
    var slot = document.createElement('div'); slot.id = 's9-manual_admin';
    if (cs && cs.parentNode && document.body && document.body.contains(cs)) cs.parentNode.insertBefore(slot, cs);
    else document.body.appendChild(slot);
  }
  if (document.querySelector('script[data-s9-manual-admin-app]')) return;
  var app = document.createElement('script');
  app.src = base + 'manual_admin.app.js?t=' + Math.floor(Date.now() / 600000);
  app.setAttribute('data-s9-manual-admin-app', '');
  (document.head || document.documentElement).appendChild(app);
})();

/* S9 작업 매뉴얼 작성 — 로더 (아임웹 /work_manual 코드 위젯이 부르는 파일 · 구독자 전용 페이지)
     <div id="s9-work_manual" data-cfg='{"memberToken":"(값)"}' data-brand="" data-admin-url="/manual_admin"></div>
     <script>window.S9_CFG=Object.assign(window.S9_CFG||{},{"memberToken":"(값)"});</script>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/work_manual.js"></script>
   · 회원 토큰(memberToken)은 이 저장소에 없습니다. 아임웹 위젯의 자리 div(data-cfg)와 설정 줄 두 곳에만 둡니다.
   · data-brand="bmw" 처럼 넣으면 그 브랜드만 보임 · data-admin-url 은 관리자 버튼 주소
   · 화면·스타일·동작은 같은 폴더의 work_manual.app.js 에 있습니다. 고칠 때는 그 파일을 고칩니다.
   · 이 파일은 work_manual.app.js 를 10분마다 바뀌는 주소(?t=)로 불러옵니다(jsDelivr 가 @main 파일을 브라우저에 7일 저장하게 하므로).
     이 파일은 고치지 않습니다. 접근 제한은 아임웹 회원 등급(구독자)으로 합니다. */
(function () {
  'use strict';
  var cs = document.currentScript;
  var base = (cs && cs.src) ? cs.src.replace(/[^\/?#]*([?#].*)?$/, '') : 'https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/';
  if (!document.getElementById('s9-work_manual')) {
    var slot = document.createElement('div'); slot.id = 's9-work_manual';
    if (cs && cs.parentNode && document.body && document.body.contains(cs)) cs.parentNode.insertBefore(slot, cs);
    else document.body.appendChild(slot);
  }
  if (document.querySelector('script[data-s9-work-manual-app]')) return;
  var app = document.createElement('script');
  app.src = base + 'work_manual.app.js?t=' + Math.floor(Date.now() / 600000);
  app.setAttribute('data-s9-work-manual-app', '');
  (document.head || document.documentElement).appendChild(app);
})();

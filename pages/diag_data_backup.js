/* S9 지난 정비사례 이관 · 정비사례 직접 등록 — 로더 (아임웹 /diag_data_backup 코드 위젯이 부르는 파일)
     <div id="s9-diag_data_backup"></div>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/diag_data_backup.js"></script>
   · 화면·스타일·동작은 같은 폴더의 diag_data_backup.app.js 에 있습니다. 고칠 때는 그 파일을 고칩니다.
   · 이 파일은 diag_data_backup.app.js 를 10분마다 바뀌는 주소(?t=)로 불러옵니다(jsDelivr 가 @main 파일을 브라우저에 7일 저장하게 하므로).
     이 파일은 고치지 않습니다. 접근 제한은 아임웹 회원 등급으로 합니다. */
(function () {
  'use strict';
  var cs = document.currentScript;
  var base = (cs && cs.src) ? cs.src.replace(/[^\/?#]*([?#].*)?$/, '') : 'https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/';
  if (!document.getElementById('s9-diag_data_backup')) {
    var slot = document.createElement('div'); slot.id = 's9-diag_data_backup';
    if (cs && cs.parentNode && document.body && document.body.contains(cs)) cs.parentNode.insertBefore(slot, cs);
    else document.body.appendChild(slot);
  }
  if (document.querySelector('script[data-s9-diag-data-backup-app]')) return;
  var app = document.createElement('script');
  app.src = base + 'diag_data_backup.app.js?t=' + Math.floor(Date.now() / 600000);
  app.setAttribute('data-s9-diag-data-backup-app', '');
  (document.head || document.documentElement).appendChild(app);
})();

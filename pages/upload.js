/* S9 자료 올리기 — 로더 (아임웹 /s9upload 코드 위젯의 2줄이 부르는 파일)
     <div id="s9-upload"></div>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/upload.js"></script>
   정비사례 · 정비 매뉴얼 · 작업시간을 한곳에서 골라 올리는 화면은 같은 폴더의 upload.app.js 가 그립니다. 고칠 때는 그 파일을 고칩니다.
   이 파일은 upload.app.js 를 10분마다 바뀌는 주소(?t=)로 불러옵니다(side.js · cases.js 와 같은 방식). jsDelivr 는 @main 파일을
   방문자 브라우저에 7일 동안 저장하게 하므로, 이렇게 불러야 고친 내용이 다녀간 사람에게도 10분 안에 보입니다.
   이 파일은 고치지 않습니다(고쳐도 이미 다녀간 브라우저에는 최대 7일 뒤에 반영됩니다).
   아래 주소와 공개 키는 다른 페이지 파일(side.js · branch.js 등)에 이미 들어 있는 것과 같은 값입니다.
   화면 파일(upload.app.js)에는 키를 두지 않고 여기서 속성으로 넘깁니다. */
(function () {
  'use strict';
  var cs = document.currentScript;
  var base = (cs && cs.src) ? cs.src.replace(/[^\/?#]*([?#].*)?$/, '') : 'https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/';
  var S9SB = 'https://sdzcpjogqvhqkrbvzoxx.supabase.co', S9KEY = 'sb_publishable_LyJzLPc51UEWHtPtLJqqIg_ugA1D_78';
  var slot = document.getElementById('s9-upload');
  if (!slot) {
    // 자리(<div id="s9-upload">)가 없으면 이 스크립트 바로 앞에 만든다. 자리를 알 수 없으면 아무것도 하지 않는다(본문 끝에 붙이지 않음)
    if (!cs || !cs.parentNode || cs.parentNode === document.head || cs.parentNode === document.documentElement) return;
    slot = document.createElement('div'); slot.id = 's9-upload'; cs.parentNode.insertBefore(slot, cs);
  }
  if (document.querySelector('script[data-s9upload-app]')) return;
  var app = document.createElement('script');
  app.src = base + 'upload.app.js?t=' + Math.floor(Date.now() / 600000);
  app.setAttribute('data-s9upload-app', ''); app.setAttribute('data-sb', S9SB); app.setAttribute('data-key', S9KEY);
  (document.head || document.documentElement).appendChild(app);
})();

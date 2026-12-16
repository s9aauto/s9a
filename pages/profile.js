/* 배선구 대표 소개 페이지 — 로더 (아임웹 코드 위젯의 2줄이 부르는 파일, 아임웹 페이지 /121)
     <div id="s9-profile"></div>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/profile.js"></script>
   화면·스타일·동작은 같은 폴더의 profile.app.js 에 있습니다. 고칠 때는 그 파일을 고칩니다.
   이 파일은 profile.app.js 를 10분마다 바뀌는 주소(?t=)로 불러옵니다. jsDelivr 는 @main 파일을 방문자
   브라우저에 7일 동안 저장하게 하므로, 이렇게 불러야 고친 내용이 다녀간 사람에게도 10분 안에 보입니다.
   이 파일은 고치지 않습니다(고쳐도 이미 다녀간 브라우저에는 최대 7일 뒤에 반영됩니다). */
(function () {
  'use strict';
  var cs = document.currentScript;
  var base = (cs && cs.src) ? cs.src.replace(/[^\/?#]*([?#].*)?$/, '') : 'https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/';
  if (!document.getElementById('s9-profile')) {
    var slot = document.createElement('div'); slot.id = 's9-profile';
    if (cs && cs.parentNode) cs.parentNode.insertBefore(slot, cs); else document.body.appendChild(slot);
  }
  if (document.querySelector('script[data-s9bni-app]')) return;
  var app = document.createElement('script');
  app.src = base + 'profile.app.js?t=' + Math.floor(Date.now() / 600000);
  app.setAttribute('data-s9bni-app', '');
  (document.head || document.documentElement).appendChild(app);
})();

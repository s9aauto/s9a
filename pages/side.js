/* S9 게시판 좌측 칸 — 로더 (아임웹 코드 위젯의 2줄이 부르는 파일)
     <div id="s9-side"></div>
     <script async src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/side.js"></script>
   async 를 꼭 붙입니다. 이 위젯은 게시판 본문보다 앞(좌측 칸)에 놓이므로, async 가 없으면 jsDelivr 가 늦거나 막힌 날
   게시판 본문까지 이 파일을 기다리게 됩니다.
   좌측 칸의 「내 기여 카드」는 같은 폴더의 side.app.js 가 그립니다. 고칠 때는 그 파일을 고칩니다.
   이 파일은 side.app.js 를 10분마다 바뀌는 주소(?t=)로 불러옵니다(cases.js 와 같은 방식). jsDelivr 는 @main 파일을
   방문자 브라우저에 7일 동안 저장하게 하므로, 이렇게 불러야 고친 내용이 다녀간 사람에게도 10분 안에 보입니다.
   이 파일은 고치지 않습니다(고쳐도 이미 다녀간 브라우저에는 최대 7일 뒤에 반영됩니다).
   아래 주소와 공개 키는 다른 페이지 파일(branch.js 등)에 이미 들어 있는 것과 같은 값입니다.
   화면 파일(side.app.js)에는 키를 두지 않고 여기서 속성으로 넘깁니다. */
(function () {
  'use strict';
  var cs = document.currentScript;
  var base = (cs && cs.src) ? cs.src.replace(/[^\/?#]*([?#].*)?$/, '') : 'https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/';
  var S9SB = 'https://sdzcpjogqvhqkrbvzoxx.supabase.co', S9KEY = 'sb_publishable_LyJzLPc51UEWHtPtLJqqIg_ugA1D_78';
  var slot = document.getElementById('s9-side');
  if (!slot) {
    // 자리(<div id="s9-side">)가 없으면 이 스크립트 바로 앞에 만든다. 자리를 알 수 없으면 아무것도 하지 않는다(본문 끝에 붙이지 않음)
    if (!cs || !cs.parentNode || cs.parentNode === document.head || cs.parentNode === document.documentElement) return;
    slot = document.createElement('div'); slot.id = 's9-side'; cs.parentNode.insertBefore(slot, cs);
  }
  if (document.querySelector('script[data-s9side-app]')) return;
  var app = document.createElement('script');
  app.src = base + 'side.app.js?t=' + Math.floor(Date.now() / 600000);
  app.setAttribute('data-s9side-app', ''); app.setAttribute('data-sb', S9SB); app.setAttribute('data-key', S9KEY);
  (document.head || document.documentElement).appendChild(app);
})();

/* 증상·고장코드 electrical 진단 다이어그램 — jsDelivr 로더용 (원본: electrical.html · 옮김 2026-12-17)
   아임웹 코드 위젯 2줄:
     <div id="s9-diag-electrical"></div>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/diag/electrical.js"></script>
   수정: 원본 HTML 고친 뒤 python3 tools/wrap_widget.py 로 다시 만들고 push → https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/diag/electrical.js */
(function(){
  'use strict';
  var cs=document.currentScript;
  var root=document.getElementById("s9-diag-electrical");
  if(!root){ root=document.createElement("div"); root.id="s9-diag-electrical"; (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(root, cs||null); }
  if(root.getAttribute("data-s9-done")) return; root.setAttribute("data-s9-done","1");
  var LINKS=["https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css"];
  LINKS.forEach(function(h){ if(!document.querySelector('link[href="'+h+'"]')){ var l=document.createElement("link"); l.rel="stylesheet"; l.href=h; document.head.appendChild(l);} });
  var CSS="\n  .dxe{\n    --g:#0F3D2E;--g-deep:#0B2F23;--gold:#C6A15B;\n    --ink:#1B211C;--mute:#82887F;--line:#E7E5DC;--card:#FFFFFF;--soft:#F7F6F1;\n    --mono:ui-monospace,'SF Mono','Cascadia Mono',Consolas,'Roboto Mono',monospace;\n    font-family:'Pretendard Variable',Pretendard,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;\n    color:var(--ink);max-width:1160px;margin:0 auto;\n    padding:64px 20px 72px;-webkit-font-smoothing:antialiased;\n  }\n  .dxe{position:relative;}\n  .dxe *,.dxe *::before,.dxe *::after{box-sizing:border-box;}\n\n  /* ---------- 로고 워터마크 ---------- */\n  .dxe-mark{\n    position:absolute;left:50%;top:55%;\n    transform:translate(-50%,-50%);\n    width:min(468px,49.5%);height:auto;\n    fill:rgba(15,61,46,.05);\n    pointer-events:none;user-select:none;z-index:0;\n  }\n  .dxe>*:not(.dxe-mark){position:relative;z-index:1;}\n  .dxe a{text-decoration:none;color:inherit;}\n  .dxe button{\n    font-family:inherit;background:none;border:0;padding:0;margin:0;\n    cursor:pointer;color:inherit;text-align:left;width:100%;\n  }\n\n  /* ---------- 헤더 ---------- */\n  .dxe-eyebrow{\n    display:flex;align-items:center;gap:10px;\n    font-family:var(--mono);\n    font-size:11px;font-weight:600;letter-spacing:.22em;\n    text-transform:uppercase;color:var(--gold);margin:0 0 12px;\n  }\n  .dxe-eyebrow::before{content:\"\";display:block;width:28px;height:1px;background:var(--gold);}\n  .dxe-h2{\n    margin:0;font-size:clamp(24px,3.6vw,34px);\n    font-weight:800;letter-spacing:-.03em;line-height:1.25;color:var(--g);\n  }\n  .dxe-h2 span{\n    font-family:var(--mono);font-weight:600;color:var(--mute);\n    font-size:.62em;letter-spacing:0;margin-left:10px;\n  }\n  .dxe-hint{margin:10px 0 0;font-size:13px;color:var(--mute);}\n  .dxe-rule{height:1px;background:var(--line);margin:26px 0 40px;position:relative;}\n  .dxe-rule::before{\n    content:\"\";position:absolute;left:0;top:0;width:72px;height:1px;background:var(--g);\n  }\n\n  /* ---------- 다이어그램 그리드 (3단계 확장) ---------- */\n  .dxe-map{\n    display:grid;align-items:center;min-height:300px;\n    grid-template-columns:\n      minmax(200px,1fr) 100px minmax(240px,1.1fr) 0px 0fr 0px 0fr;\n    transition:grid-template-columns .35s ease;\n  }\n  .dxe-map.open{\n    grid-template-columns:\n      minmax(170px,.85fr) 76px minmax(210px,1fr) 76px minmax(210px,1fr) 0px 0fr;\n  }\n  .dxe-map.deep{\n    grid-template-columns:\n      minmax(130px,.65fr) 50px minmax(105px,.5fr) 50px minmax(185px,.95fr) 50px minmax(200px,1.05fr);\n  }\n\n  /* ---------- 루트 노드 ---------- */\n  .dxe-root{\n    position:relative;overflow:hidden;\n    background:var(--g);border-radius:18px;\n    padding:28px 24px;color:#fff;\n    box-shadow:0 16px 32px rgba(15,61,46,.18);\n  }\n  .dxe-root .dxe-code{\n    position:absolute;top:12px;right:16px;\n    font-family:var(--mono);font-size:44px;font-weight:600;line-height:1;\n    color:rgba(198,161,91,.5);letter-spacing:-.04em;\n    user-select:none;pointer-events:none;\n  }\n  .dxe-root small{\n    display:block;font-family:var(--mono);\n    font-size:10px;font-weight:600;letter-spacing:.16em;\n    text-transform:uppercase;color:rgba(255,255,255,.55);margin-bottom:8px;\n  }\n  .dxe-root b{display:block;font-size:20px;font-weight:800;letter-spacing:-.02em;}\n  .dxe-root p{margin:10px 0 0;font-size:12.5px;line-height:1.55;color:rgba(255,255,255,.62);}\n  .dxe-map.deep .dxe-root p{display:none;}\n\n  /* ---------- 연결선 ---------- */\n  /* SVG가 레이아웃 높이에 영향을 주지 않도록 절대배치 (높이 폭주 방지) */\n  .dxe-linkcell{position:relative;align-self:stretch;min-width:0;}\n  .dxe-links{\n    position:absolute;inset:0;width:100%;height:100%;display:block;\n    overflow:visible;\n  }\n  .dxe-links path{\n    fill:none;stroke:var(--line);stroke-width:1.5;\n    vector-effect:non-scaling-stroke;\n    transition:stroke .25s ease;\n  }\n  .dxe-links path.hot{stroke:var(--gold);}\n  .dxe-links circle{fill:var(--gold);}\n  .dxe-l2,.dxe-l3{opacity:0;transition:opacity .3s ease .1s;}\n  .dxe-map.open .dxe-l2{opacity:1;}\n  .dxe-map.deep .dxe-l3{opacity:1;}\n\n  /* ---------- 공통 노드 ---------- */\n  .dxe-mid{display:flex;flex-direction:column;gap:14px;align-items:center;}\n  .dxe-mid .dxe-sysrow{width:auto;max-width:100%;}\n  .dxe-sys{width:auto;min-width:230px;max-width:100%;}\n  .dxe-sys,.dxe-leaf{\n    display:flex;align-items:center;justify-content:space-between;gap:12px;\n    background:var(--card);border:1px solid var(--line);border-radius:14px;\n    transition:background-color .28s ease,border-color .28s ease,box-shadow .28s ease;\n  }\n  .dxe-sys{padding:18px 18px;}\n  .dxe-sys:hover,.dxe-leaf:hover{border-color:var(--gold);box-shadow:0 8px 20px rgba(27,33,28,.06);}\n  .dxe-sys:focus-visible,.dxe-leaf:focus-visible{outline:2px solid var(--gold);outline-offset:3px;}\n  .dxe-sys b{\n    display:block;font-size:16px;font-weight:800;\n    letter-spacing:-.02em;color:var(--g);\n    transition:color .28s ease;\n  }\n  .dxe-sys small{\n    display:block;margin-top:3px;\n    font-family:var(--mono);\n    font-size:10px;font-weight:600;letter-spacing:.14em;\n    text-transform:uppercase;color:var(--mute);\n    transition:color .28s ease;\n  }\n  .dxe-map.deep .dxe-sys small{display:none;}\n\n  /* 3단계 펼침 시: 계통(2라인) 카드를 절반 폭 컴팩트로 */\n  .dxe-sys>span:first-child{min-width:0;}\n  .dxe-map.deep .dxe-sys{padding:14px 13px;gap:8px;}\n  .dxe-map.deep .dxe-sys b{\n    font-size:13.5px;\n    white-space:nowrap;overflow:hidden;text-overflow:ellipsis;\n  }\n  .dxe-map.deep .dxe-sys .dxe-plus{width:20px;height:20px;}\n\n  /* + 아이콘 */\n  .dxe-plus{\n    width:24px;height:24px;flex-shrink:0;position:relative;\n    border:1px solid var(--line);border-radius:50%;\n    transition:border-color .25s ease,background-color .25s ease,transform .3s ease;\n  }\n  .dxe-plus::before,.dxe-plus::after{\n    content:\"\";position:absolute;left:50%;top:50%;background:var(--g);\n    transition:background-color .25s ease;\n  }\n  .dxe-plus::before{width:9px;height:1.5px;transform:translate(-50%,-50%);}\n  .dxe-plus::after{width:1.5px;height:9px;transform:translate(-50%,-50%);}\n\n  /* 선택 상태 (계통/증상 공통) */\n  .dxe-sys.on,.dxe-leaf.on{\n    background:var(--g);border-color:var(--g-deep);\n    box-shadow:0 14px 28px rgba(15,61,46,.2);\n  }\n  .dxe-sys.on b,.dxe-leaf.on b{color:#fff;}\n  .dxe-sys.on small{color:var(--gold);}\n  .dxe-sys.on .dxe-plus,.dxe-leaf.on .dxe-plus{\n    background:rgba(255,255,255,.12);border-color:transparent;transform:rotate(45deg);\n  }\n  .dxe-sys.on .dxe-plus::before,.dxe-sys.on .dxe-plus::after,\n  .dxe-leaf.on .dxe-plus::before,.dxe-leaf.on .dxe-plus::after{background:var(--gold);}\n\n  /* ---------- 증상 / 상세 노드 ---------- */\n  .dxe-leafcol,.dxe-detcol{min-width:0;overflow:hidden;}\n  .dxe-leaves,.dxe-details{\n    display:none;flex-direction:column;gap:12px;align-items:center;\n  }\n  .dxe-leaves>*,.dxe-details>*{width:auto;min-width:230px;max-width:100%;}\n  .dxe-leaves .dxe-leaf,.dxe-details .dxe-leaf,.dxe-leafrow .dxe-leaf{width:100%;}\n  .dxe-leaves,.dxe-details{\n    opacity:0;transform:translateX(-8px);\n    transition:opacity .3s ease .12s,transform .3s ease .12s;\n  }\n  .dxe-map.open .dxe-leaves.on{display:flex;opacity:1;transform:none;}\n  .dxe-map.deep .dxe-details.on{display:flex;opacity:1;transform:none;}\n  .dxe-leaf{padding:14px 16px;white-space:nowrap;}\n  .dxe-leaf b{\n    font-size:14.5px;font-weight:700;letter-spacing:-.01em;color:var(--ink);\n    transition:color .25s ease;\n  }\n  .dxe-arrow{\n    font-size:13px;font-weight:700;color:var(--g);flex-shrink:0;\n    transition:color .25s ease,transform .25s ease;\n  }\n  a.dxe-leaf:hover{background:var(--g);border-color:var(--g-deep);}\n  a.dxe-leaf:hover b{color:#fff;}\n  a.dxe-leaf:hover .dxe-arrow{color:var(--gold);transform:translateX(3px);}\n\n  /* 증상(3라인) 열: 링크형 항목도 펼침형과 동일한 외형으로 통일 */\n  .dxe-leaves>a.dxe-leaf{background:transparent;border-color:transparent;}\n\n  /* 링크형 계통도 버튼형과 동일한 외형 */\n  a.dxe-sys{background:transparent;border-color:transparent;}\n  a.dxe-sys:hover{background:var(--soft);border-color:transparent;box-shadow:none;}\n  a.dxe-sys:hover .dxe-arrow{color:var(--gold);transform:translateX(3px);}\n\n  /* 2라인(계통)부터 텍스트 가운데 정렬 (아이콘은 오른쪽 유지) */\n  .dxe-sys>span:first-child{flex:1;min-width:0;text-align:center;}\n  .dxe-leaf>b{flex:1;min-width:0;text-align:center;}\n  .dxe-leaves>a.dxe-leaf:hover{\n    background:var(--soft);border-color:transparent;box-shadow:none;\n  }\n  .dxe-leaves>a.dxe-leaf:hover b{color:var(--g);}\n  .dxe-leaves>a.dxe-leaf:hover .dxe-arrow{color:var(--gold);transform:translateX(3px);}\n\n  /* ---------- 반응형: 모바일 세로 트리 ---------- */\n  @media (max-width:900px){\n    .dxe{padding:48px 16px 56px;}\n    .dxe-map,.dxe-map.open,.dxe-map.deep{display:block;}\n    .dxe-linkcell{display:none;}\n    .dxe-map.deep .dxe-root p,.dxe-map.deep .dxe-sys small{display:block;}\n    .dxe-map.deep .dxe-sys{padding:18px 18px;gap:12px;}\n    .dxe-map.deep .dxe-sys b{font-size:16px;white-space:normal;overflow:visible;}\n    .dxe-map.deep .dxe-sys .dxe-plus{width:24px;height:24px;}\n    .dxe-mid{\n      margin:22px 0 0 26px;padding-left:22px;\n      border-left:1.5px solid var(--line);\n    }\n    .dxe-sysrow,.dxe-leafrow{position:relative;}\n    .dxe-sysrow::before{\n      content:\"\";position:absolute;left:-22px;top:29px;\n      width:22px;height:1.5px;background:var(--line);\n    }\n    .dxe-leafcol,.dxe-detcol{overflow:visible;}\n    .dxe-map .dxe-leaves.on{\n      display:flex;opacity:1;transform:none;\n      margin:12px 0 4px 24px;padding-left:20px;\n      border-left:1.5px solid var(--line);\n    }\n    .dxe-map .dxe-details.on{\n      display:flex;opacity:1;transform:none;\n      margin:12px 0 4px 20px;padding-left:18px;\n      border-left:1.5px solid var(--line);\n    }\n    .dxe-leaf{position:relative;white-space:normal;}\n    .dxe-mid,.dxe-leaves,.dxe-details{align-items:stretch;}\n    .dxe-mid .dxe-sysrow,.dxe-sys,.dxe-leaves>*,.dxe-details>*{width:100%;min-width:0;max-width:none;}\n    .dxe-leaves.on>.dxe-leafrow::before,\n    .dxe-leaves.on>a.dxe-leaf::before,\n    .dxe-details.on>a.dxe-leaf::before{\n      content:\"\";position:absolute;left:-20px;top:50%;\n      width:20px;height:1.5px;background:var(--line);\n    }\n    .dxe-leaves.on>.dxe-leafrow::before{top:26px;}\n    .dxe-leafrow .dxe-leaf::before{display:none;}\n  }\n  @media (prefers-reduced-motion:reduce){\n    .dxe-map,.dxe-leaves,.dxe-details,.dxe-plus,.dxe-leaf,.dxe-sys{transition:none !important;}\n  }\n";
  var st=document.createElement("style"); st.textContent=CSS; document.head.appendChild(st);
  root.innerHTML="<div class=\"dxe\">\n\n  <svg class=\"dxe-mark\" viewBox=\"250 269 500 462\" aria-hidden=\"true\"><polygon points=\"364.3,462.27 332.88,423.73 299.73,423.73 393.98,308.09 606.01,308.09 668.86,385.19 718.58,385.19 624.32,269.54 375.67,269.54 250,423.73 281.42,462.27\"/><polygon points=\"667.11,423.73 635.69,462.27 668.84,462.27 499.99,669.45 393.98,539.37 443.71,539.37 499.99,608.42 650.53,423.73 587.7,346.64 412.29,346.64 349.46,423.73 380.87,462.27 552.8,462.27 584.22,423.73 399.21,423.73 430.6,385.19 569.39,385.19 600.79,423.73 499.99,547.41 462.02,500.82 312.83,500.82 499.99,730.46 750,423.73\"/></svg>\n\n  <p class=\"dxe-eyebrow\">증상 및 고장코드별 진단 사례 노하우</p>\n  <h2 class=\"dxe-h2\">전기<span>Electrical · E-Code</span></h2>\n  <p class=\"dxe-hint\">계통을 선택하면 하위 메뉴가 열립니다. + 표시가 있는 항목은 한 번 더 펼칠 수 있습니다.</p>\n\n  <div class=\"dxe-rule\"></div>\n\n  <div class=\"dxe-map\" id=\"dxeMap\">\n\n    \n    <div class=\"dxe-root\">\n      <span class=\"dxe-code\">E</span>\n      <small>Electrical</small>\n      <b>전 기</b>\n      <p>전기·전자 제어에 관련된<br>모든 계통의 진단 기록</p>\n    </div>\n\n    \n    <div class=\"dxe-linkcell\"><svg class=\"dxe-links dxe-l1\" viewBox=\"0 0 100 100\" preserveAspectRatio=\"none\" aria-hidden=\"true\"></svg></div>\n\n    \n    <div class=\"dxe-mid\">\n      <div class=\"dxe-sysrow\">\n        <button class=\"dxe-sys\" data-i=\"0\" aria-expanded=\"false\">\n          <span><b>실내 온도 조절 시스템</b><small>Temperature Control</small></span>\n          <span class=\"dxe-plus\"></span>\n        </button>\n      </div>\n      <div class=\"dxe-sysrow\">\n        <button class=\"dxe-sys\" data-i=\"1\" aria-expanded=\"false\">\n          <span><b>계기판</b><small>Instrument Cluster</small></span>\n          <span class=\"dxe-plus\"></span>\n        </button>\n      </div>\n      <div class=\"dxe-sysrow\">\n        <button class=\"dxe-sys\" data-i=\"2\" aria-expanded=\"false\">\n          <span><b>운전자 지원 기능</b><small>Driver Assistance</small></span>\n          <span class=\"dxe-plus\"></span>\n        </button>\n      </div>\n      <div class=\"dxe-sysrow\">\n        <a class=\"dxe-sys\" href=\"https://s9a.co.kr/221\">\n          <span><b>정보 및 엔터테이먼트</b><small>Infotainment</small></span>\n          <span class=\"dxe-arrow\">→</span>\n        </a>\n      </div>\n      <div class=\"dxe-sysrow\">\n        <button class=\"dxe-sys\" data-i=\"4\" aria-expanded=\"false\">\n          <span><b>배터리</b><small>Battery System</small></span>\n          <span class=\"dxe-plus\"></span>\n        </button>\n      </div>\n      <div class=\"dxe-sysrow\">\n        <a class=\"dxe-sys\" href=\"https://s9a.co.kr/4_6\">\n          <span><b>라이트</b><small>Light</small></span>\n          <span class=\"dxe-arrow\">→</span>\n        </a>\n      </div>\n      <div class=\"dxe-sysrow\">\n        <a class=\"dxe-sys\" href=\"https://s9a.co.kr/4_7\">\n          <span><b>모듈 통신 네트워크</b><small>Module Network</small></span>\n          <span class=\"dxe-arrow\">→</span>\n        </a>\n      </div>\n    </div>\n\n    \n    <div class=\"dxe-linkcell\"><svg class=\"dxe-links dxe-l2\" viewBox=\"0 0 100 100\" preserveAspectRatio=\"none\" aria-hidden=\"true\" id=\"dxeL2\"></svg></div>\n\n    \n    <div class=\"dxe-leafcol\">\n\n      \n      <div class=\"dxe-leaves\" data-i=\"0\">\n        <a class=\"dxe-leaf\" href=\"https://s9a.co.kr/4_1_01\"><b>공조기 제어 및 블로워 작동</b><span class=\"dxe-arrow\">→</span></a>\n        <a class=\"dxe-leaf\" href=\"https://s9a.co.kr/4_1_02\"><b>에어컨, 히터 컨트롤</b><span class=\"dxe-arrow\">→</span></a>\n        <a class=\"dxe-leaf\" href=\"https://s9a.co.kr/4_1_03\"><b>소음, 악취</b><span class=\"dxe-arrow\">→</span></a>\n      </div>\n\n      \n      <div class=\"dxe-leaves\" data-i=\"1\">\n        <a class=\"dxe-leaf\" href=\"https://s9a.co.kr/4_2_01\"><b>상태 표시등, 서비스 리셋</b><span class=\"dxe-arrow\">→</span></a>\n        <a class=\"dxe-leaf\" href=\"https://s9a.co.kr/4_2_02\"><b>작동 불능</b><span class=\"dxe-arrow\">→</span></a>\n      </div>\n\n      \n      <div class=\"dxe-leaves\" data-i=\"2\">\n        <a class=\"dxe-leaf\" href=\"https://s9a.co.kr/4_3_01\"><b>주차 보조 시스템</b><span class=\"dxe-arrow\">→</span></a>\n        <a class=\"dxe-leaf\" href=\"https://s9a.co.kr/4_3_02\"><b>자율 주행, 차선 유지</b><span class=\"dxe-arrow\">→</span></a>\n        <a class=\"dxe-leaf\" href=\"https://s9a.co.kr/4_3_03\"><b>교통, 텔레메틱 신호</b><span class=\"dxe-arrow\">→</span></a>\n        <a class=\"dxe-leaf\" href=\"https://s9a.co.kr/4_3_04\"><b>카메라 디스플레이</b><span class=\"dxe-arrow\">→</span></a>\n      </div>\n\n      \n      <div class=\"dxe-leaves\" data-i=\"4\">\n        <a class=\"dxe-leaf\" href=\"https://s9a.co.kr/4_5_01\"><b>충전 시스템</b><span class=\"dxe-arrow\">→</span></a>\n        <a class=\"dxe-leaf\" href=\"https://s9a.co.kr/4_5_02\"><b>암전류 (방전)</b><span class=\"dxe-arrow\">→</span></a>\n        <a class=\"dxe-leaf\" href=\"https://s9a.co.kr/4_5_03\"><b>배터리 모니터링</b><span class=\"dxe-arrow\">→</span></a>\n      </div>\n\n    </div>\n\n    \n    <div class=\"dxe-linkcell\"><svg class=\"dxe-links dxe-l3\" viewBox=\"0 0 100 100\" preserveAspectRatio=\"none\" aria-hidden=\"true\" id=\"dxeL3\"></svg></div>\n\n    \n    <div class=\"dxe-detcol\">\n      \n    </div>\n  </div>\n</div>";
  // ── 원본 스크립트 1 ──
  (function(){
(function(){
  var map=document.getElementById('dxeMap');
  if(!map){return;}
  var svgNS='http://www.w3.org/2000/svg';
  var l1=map.querySelector('.dxe-l1');
  var l2=document.getElementById('dxeL2');
  var l3=document.getElementById('dxeL3');
  var sysBtns=map.querySelectorAll('.dxe-sys');
  var state={sysIdx:null,leafIdx:null,leafKey:null};
  var isMobile=function(){return window.matchMedia('(max-width:900px)').matches;};

  /* ---- 실제 노드 좌표를 측정해서 선 그리기 ---- */
  function drawReal(svg,fromEl,toEls,hotIdx){
    while(svg.firstChild){svg.removeChild(svg.firstChild);}
    if(!fromEl||!toEls||!toEls.length){return;}
    var r=svg.getBoundingClientRect();
    if(r.width<2||r.height<2){return;}
    svg.setAttribute('viewBox','0 0 '+r.width+' '+r.height);
    svg.setAttribute('preserveAspectRatio','none');
    var f=fromEl.getBoundingClientRect();
    var fy=f.top+f.height/2-r.top;
    var fx=f.right-r.left;              /* 시작: 출발 카드의 오른쪽 가장자리 */
    toEls.forEach(function(el,k){
      var t=el.getBoundingClientRect();
      var ty=t.top+t.height/2-r.top;
      var tx=t.left-r.left;             /* 끝: 도착 카드의 왼쪽 가장자리 */
      var mx=fx+(tx-fx)*0.5;
      var p=document.createElementNS(svgNS,'path');
      p.setAttribute('d', Math.abs(ty-fy)<1
        ? 'M'+fx+','+fy+' L'+tx+','+ty
        : 'M'+fx+','+fy+' C'+mx+','+fy+' '+mx+','+ty+' '+tx+','+ty);
      if(hotIdx===k){p.classList.add('hot');}
      svg.appendChild(p);
    });
    var c=document.createElementNS(svgNS,'circle');
    c.setAttribute('cx',fx);c.setAttribute('cy',fy);c.setAttribute('r','2.5');
    svg.appendChild(c);
  }

  function leafRows(group){
    return Array.prototype.slice.call(group.children).filter(function(el){
      return el.classList.contains('dxe-leaf')||el.classList.contains('dxe-leafrow');
    });
  }
  function rowNode(el){
    return el.classList.contains('dxe-leafrow')?el.querySelector('.dxe-leaf'):el;
  }

  /* ---- 현재 상태에 맞춰 모든 선 다시 그리기 ---- */
  function redraw(){
    if(isMobile()){return;}
    var root=map.querySelector('.dxe-root');
    drawReal(l1,root,Array.prototype.slice.call(sysBtns),
      state.sysIdx===null?undefined:state.sysIdx);

    if(state.sysIdx!==null){
      var group=map.querySelector('.dxe-leaves.on');
      if(group){
        var rows=leafRows(group).map(rowNode);
        drawReal(l2,sysBtns[state.sysIdx],rows,
          state.leafIdx===null?undefined:state.leafIdx);
      }
    }
    if(state.leafKey!==null){
      var det=map.querySelector('.dxe-details.on');
      var branch=map.querySelector('.dxe-branch[data-l="'+state.leafKey+'"]');
      if(det&&branch){
        drawReal(l3,branch,Array.prototype.slice.call(det.children));
      }
    }
  }

  /* 레이아웃 전환(그리드 애니메이션) 중에도 선이 따라오도록 반복 갱신 */
  function redrawAnimated(){
    var start=performance.now();
    (function tick(now){
      redraw();
      if(now-start<450){requestAnimationFrame(tick);}
    })(start);
  }

  /* 3단계(상세) 접기 */
  function closeDeep(){
    map.classList.remove('deep');
    state.leafIdx=null;state.leafKey=null;
    map.querySelectorAll('.dxe-branch').forEach(function(b){
      b.classList.remove('on');b.setAttribute('aria-expanded','false');
    });
    map.querySelectorAll('.dxe-details').forEach(function(g){g.classList.remove('on');});
    while(l3.firstChild){l3.removeChild(l3.firstChild);}
  }

  /* 전체 접기 */
  function closeAll(){
    closeDeep();
    map.classList.remove('open');
    state.sysIdx=null;
    sysBtns.forEach(function(b){b.classList.remove('on');b.setAttribute('aria-expanded','false');});
    map.querySelectorAll('.dxe-leaves').forEach(function(g){g.classList.remove('on');});
    while(l2.firstChild){l2.removeChild(l2.firstChild);}
  }

  /* 계통 클릭 */
  sysBtns.forEach(function(btn,idx){
    if(btn.tagName==='A'){return;} /* 링크형 계통은 바로 이동 */
    btn.addEventListener('click',function(){
      var wasOn=btn.classList.contains('on');
      closeAll();
      if(wasOn){redrawAnimated();return;}

      btn.classList.add('on');
      btn.setAttribute('aria-expanded','true');
      var group=map.querySelector('.dxe-leaves[data-i="'+btn.dataset.i+'"]');
      group.classList.add('on');

      if(isMobile()){btn.parentElement.appendChild(group);}
      else{map.querySelector('.dxe-leafcol').appendChild(group);}

      state.sysIdx=idx;
      map.classList.add('open');
      redrawAnimated();
    });
  });

  /* 증상(하위 있음) 클릭 */
  map.querySelectorAll('.dxe-branch').forEach(function(btn){
    btn.addEventListener('click',function(){
      var key=btn.dataset.l;
      var wasOn=btn.classList.contains('on');
      closeDeep();
      if(wasOn){redrawAnimated();return;}

      btn.classList.add('on');
      btn.setAttribute('aria-expanded','true');
      var det=map.querySelector('.dxe-details[data-l="'+key+'"]');
      det.classList.add('on');

      if(isMobile()){btn.parentElement.appendChild(det);}
      else{map.querySelector('.dxe-detcol').appendChild(det);}

      var group=btn.closest('.dxe-leaves');
      var rows=leafRows(group);
      state.leafIdx=rows.indexOf(btn.closest('.dxe-leafrow')||btn);
      state.leafKey=key;
      map.classList.add('deep');
      redrawAnimated();
    });
  });

  /* 초기 표시 및 창 크기 변경 대응 */
  window.addEventListener('resize',redraw);
  if(document.readyState==='complete'){redrawAnimated();}
  else{window.addEventListener('load',redrawAnimated);}
  redraw();
})();
  })();
})();

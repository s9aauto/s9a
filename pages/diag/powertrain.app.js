/* 증상·고장코드 powertrain 진단 다이어그램 — jsDelivr 로더용 (원본: powertrain.html · 옮김 2026-12-17)
   아임웹 코드 위젯 2줄:
     <div id="s9-diag-powertrain"></div>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/diag/powertrain.js"></script>
   수정: 원본 HTML 고친 뒤 python3 tools/wrap_widget.py 로 다시 만들고 push → https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/diag/powertrain.js */
(function(){
  'use strict';
  var cs=document.currentScript;
  var root=document.getElementById("s9-diag-powertrain");
  if(!root){ root=document.createElement("div"); root.id="s9-diag-powertrain"; (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(root, cs||null); }
  if(root.getAttribute("data-s9-done")) return; root.setAttribute("data-s9-done","1");
  var LINKS=["https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css"];
  LINKS.forEach(function(h){ if(!document.querySelector('link[href="'+h+'"]')){ var l=document.createElement("link"); l.rel="stylesheet"; l.href=h; document.head.appendChild(l);} });
  var CSS="\n  .dxi{\n    --g:#0F3D2E;--g-deep:#0B2F23;--gold:#C6A15B;\n    --ink:#1B211C;--mute:#82887F;--line:#E7E5DC;--card:#FFFFFF;--soft:#F7F6F1;\n    --mono:ui-monospace,'SF Mono','Cascadia Mono',Consolas,'Roboto Mono',monospace;\n    font-family:'Pretendard Variable',Pretendard,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;\n    color:var(--ink);max-width:1160px;margin:0 auto;\n    padding:64px 20px 72px;-webkit-font-smoothing:antialiased;\n  }\n  .dxi{position:relative;}\n  .dxi *,.dxi *::before,.dxi *::after{box-sizing:border-box;}\n\n  /* ---------- 로고 워터마크 ---------- */\n  .dxi-mark{\n    position:absolute;left:50%;top:55%;\n    transform:translate(-50%,-50%);\n    width:min(468px,49.5%);height:auto;\n    fill:rgba(15,61,46,.05);\n    pointer-events:none;user-select:none;z-index:0;\n  }\n  .dxi>*:not(.dxi-mark){position:relative;z-index:1;}\n  .dxi a{text-decoration:none;color:inherit;}\n  .dxi button{\n    font-family:inherit;background:none;border:0;padding:0;margin:0;\n    cursor:pointer;color:inherit;text-align:left;width:100%;\n  }\n\n  /* ---------- 헤더 ---------- */\n  .dxi-eyebrow{\n    display:flex;align-items:center;gap:10px;\n    font-family:var(--mono);\n    font-size:11px;font-weight:600;letter-spacing:.22em;\n    text-transform:uppercase;color:var(--gold);margin:0 0 12px;\n  }\n  .dxi-eyebrow::before{content:\"\";display:block;width:28px;height:1px;background:var(--gold);}\n  .dxi-h2{\n    margin:0;font-size:clamp(24px,3.6vw,34px);\n    font-weight:800;letter-spacing:-.03em;line-height:1.25;color:var(--g);\n  }\n  .dxi-h2 span{\n    font-family:var(--mono);font-weight:600;color:var(--mute);\n    font-size:.62em;letter-spacing:0;margin-left:10px;\n  }\n  .dxi-hint{margin:10px 0 0;font-size:13px;color:var(--mute);}\n  .dxi-rule{height:1px;background:var(--line);margin:26px 0 40px;position:relative;}\n  .dxi-rule::before{\n    content:\"\";position:absolute;left:0;top:0;width:72px;height:1px;background:var(--g);\n  }\n\n  /* ---------- 다이어그램 그리드 (3단계 확장) ---------- */\n  .dxi-map{\n    display:grid;align-items:center;min-height:300px;\n    grid-template-columns:\n      minmax(200px,1fr) 100px minmax(240px,1.1fr) 0px 0fr 0px 0fr;\n    transition:grid-template-columns .35s ease;\n  }\n  .dxi-map.open{\n    grid-template-columns:\n      minmax(170px,.85fr) 76px minmax(210px,1fr) 76px minmax(210px,1fr) 0px 0fr;\n  }\n  .dxi-map.deep{\n    grid-template-columns:\n      minmax(130px,.65fr) 50px minmax(105px,.5fr) 50px minmax(185px,.95fr) 50px minmax(200px,1.05fr);\n  }\n\n  /* ---------- 루트 노드 ---------- */\n  .dxi-root{\n    position:relative;overflow:hidden;\n    background:var(--g);border-radius:18px;\n    padding:28px 24px;color:#fff;\n    box-shadow:0 16px 32px rgba(15,61,46,.18);\n  }\n  .dxi-root .dxi-code{\n    position:absolute;top:12px;right:16px;\n    font-family:var(--mono);font-size:44px;font-weight:600;line-height:1;\n    color:rgba(198,161,91,.5);letter-spacing:-.04em;\n    user-select:none;pointer-events:none;\n  }\n  .dxi-root small{\n    display:block;font-family:var(--mono);\n    font-size:10px;font-weight:600;letter-spacing:.16em;\n    text-transform:uppercase;color:rgba(255,255,255,.55);margin-bottom:8px;\n  }\n  .dxi-root b{display:block;font-size:20px;font-weight:800;letter-spacing:-.02em;}\n  .dxi-root p{margin:10px 0 0;font-size:12.5px;line-height:1.55;color:rgba(255,255,255,.62);}\n  .dxi-map.deep .dxi-root p{display:none;}\n\n  /* ---------- 연결선 ---------- */\n  /* SVG가 레이아웃 높이에 영향을 주지 않도록 절대배치 (높이 폭주 방지) */\n  .dxi-linkcell{position:relative;align-self:stretch;min-width:0;}\n  .dxi-links{\n    position:absolute;inset:0;width:100%;height:100%;display:block;\n    overflow:visible;\n  }\n  .dxi-links path{\n    fill:none;stroke:var(--line);stroke-width:1.5;\n    vector-effect:non-scaling-stroke;\n    transition:stroke .25s ease;\n  }\n  .dxi-links path.hot{stroke:var(--gold);}\n  .dxi-links circle{fill:var(--gold);}\n  .dxi-l2,.dxi-l3{opacity:0;transition:opacity .3s ease .1s;}\n  .dxi-map.open .dxi-l2{opacity:1;}\n  .dxi-map.deep .dxi-l3{opacity:1;}\n\n  /* ---------- 공통 노드 ---------- */\n  .dxi-mid{display:flex;flex-direction:column;gap:14px;}\n  .dxi-sys,.dxi-leaf{\n    display:flex;align-items:center;justify-content:space-between;gap:12px;\n    background:var(--card);border:1px solid var(--line);border-radius:14px;\n    transition:background-color .28s ease,border-color .28s ease,box-shadow .28s ease;\n  }\n  .dxi-sys{padding:18px 18px;}\n  .dxi-sys:hover,.dxi-leaf:hover{border-color:var(--gold);box-shadow:0 8px 20px rgba(27,33,28,.06);}\n  .dxi-sys:focus-visible,.dxi-leaf:focus-visible{outline:2px solid var(--gold);outline-offset:3px;}\n  .dxi-sys b{\n    display:block;font-size:16px;font-weight:800;\n    letter-spacing:-.02em;color:var(--g);\n    transition:color .28s ease;\n  }\n  .dxi-sys small{\n    display:block;margin-top:3px;\n    font-family:var(--mono);\n    font-size:10px;font-weight:600;letter-spacing:.14em;\n    text-transform:uppercase;color:var(--mute);\n    transition:color .28s ease;\n  }\n  .dxi-map.deep .dxi-sys small{display:none;}\n\n  /* 3단계 펼침 시: 계통(2라인) 카드를 절반 폭 컴팩트로 */\n  .dxi-sys>span:first-child{min-width:0;}\n  .dxi-map.deep .dxi-sys{padding:14px 13px;gap:8px;}\n  .dxi-map.deep .dxi-sys b{\n    font-size:13.5px;\n    white-space:nowrap;overflow:hidden;text-overflow:ellipsis;\n  }\n  .dxi-map.deep .dxi-sys .dxi-plus{width:20px;height:20px;}\n\n  /* + 아이콘 */\n  .dxi-plus{\n    width:24px;height:24px;flex-shrink:0;position:relative;\n    border:1px solid var(--line);border-radius:50%;\n    transition:border-color .25s ease,background-color .25s ease,transform .3s ease;\n  }\n  .dxi-plus::before,.dxi-plus::after{\n    content:\"\";position:absolute;left:50%;top:50%;background:var(--g);\n    transition:background-color .25s ease;\n  }\n  .dxi-plus::before{width:9px;height:1.5px;transform:translate(-50%,-50%);}\n  .dxi-plus::after{width:1.5px;height:9px;transform:translate(-50%,-50%);}\n\n  /* 선택 상태 (계통/증상 공통) */\n  .dxi-sys.on,.dxi-leaf.on{\n    background:var(--g);border-color:var(--g-deep);\n    box-shadow:0 14px 28px rgba(15,61,46,.2);\n  }\n  .dxi-sys.on b,.dxi-leaf.on b{color:#fff;}\n  .dxi-sys.on small{color:var(--gold);}\n  .dxi-sys.on .dxi-plus,.dxi-leaf.on .dxi-plus{\n    background:rgba(255,255,255,.12);border-color:transparent;transform:rotate(45deg);\n  }\n  .dxi-sys.on .dxi-plus::before,.dxi-sys.on .dxi-plus::after,\n  .dxi-leaf.on .dxi-plus::before,.dxi-leaf.on .dxi-plus::after{background:var(--gold);}\n\n  /* ---------- 증상 / 상세 노드 ---------- */\n  .dxi-leafcol,.dxi-detcol{min-width:0;overflow:hidden;}\n  .dxi-leaves,.dxi-details{\n    display:none;flex-direction:column;gap:12px;\n    opacity:0;transform:translateX(-8px);\n    transition:opacity .3s ease .12s,transform .3s ease .12s;\n  }\n  .dxi-map.open .dxi-leaves.on{display:flex;opacity:1;transform:none;}\n  .dxi-map.deep .dxi-details.on{display:flex;opacity:1;transform:none;}\n  .dxi-leaf{padding:14px 16px;white-space:nowrap;}\n  .dxi-leaf b{\n    font-size:14.5px;font-weight:700;letter-spacing:-.01em;color:var(--ink);\n    transition:color .25s ease;\n  }\n  .dxi-arrow{\n    font-size:13px;font-weight:700;color:var(--g);flex-shrink:0;\n    transition:color .25s ease,transform .25s ease;\n  }\n  a.dxi-leaf:hover{background:var(--g);border-color:var(--g-deep);}\n  a.dxi-leaf:hover b{color:#fff;}\n  a.dxi-leaf:hover .dxi-arrow{color:var(--gold);transform:translateX(3px);}\n\n  /* 증상(3라인) 열: 링크형 항목도 펼침형과 동일한 외형으로 통일 */\n  .dxi-leaves>a.dxi-leaf{background:transparent;border-color:transparent;}\n\n  /* 2라인(계통)부터 텍스트 가운데 정렬 (아이콘은 오른쪽 유지) */\n  .dxi-sys>span:first-child{flex:1;min-width:0;text-align:center;}\n  .dxi-leaf>b{flex:1;min-width:0;text-align:center;}\n  .dxi-leaves>a.dxi-leaf:hover{\n    background:var(--soft);border-color:transparent;box-shadow:none;\n  }\n  .dxi-leaves>a.dxi-leaf:hover b{color:var(--g);}\n  .dxi-leaves>a.dxi-leaf:hover .dxi-arrow{color:var(--gold);transform:translateX(3px);}\n\n  /* ---------- 반응형: 모바일 세로 트리 ---------- */\n  @media (max-width:900px){\n    .dxi{padding:48px 16px 56px;}\n    .dxi-map,.dxi-map.open,.dxi-map.deep{display:block;}\n    .dxi-linkcell{display:none;}\n    .dxi-map.deep .dxi-root p,.dxi-map.deep .dxi-sys small{display:block;}\n    .dxi-map.deep .dxi-sys{padding:18px 18px;gap:12px;}\n    .dxi-map.deep .dxi-sys b{font-size:16px;white-space:normal;overflow:visible;}\n    .dxi-map.deep .dxi-sys .dxi-plus{width:24px;height:24px;}\n    .dxi-mid{\n      margin:22px 0 0 26px;padding-left:22px;\n      border-left:1.5px solid var(--line);\n    }\n    .dxi-sysrow,.dxi-leafrow{position:relative;}\n    .dxi-sysrow::before{\n      content:\"\";position:absolute;left:-22px;top:29px;\n      width:22px;height:1.5px;background:var(--line);\n    }\n    .dxi-leafcol,.dxi-detcol{overflow:visible;}\n    .dxi-map .dxi-leaves.on{\n      display:flex;opacity:1;transform:none;\n      margin:12px 0 4px 24px;padding-left:20px;\n      border-left:1.5px solid var(--line);\n    }\n    .dxi-map .dxi-details.on{\n      display:flex;opacity:1;transform:none;\n      margin:12px 0 4px 20px;padding-left:18px;\n      border-left:1.5px solid var(--line);\n    }\n    .dxi-leaf{position:relative;white-space:normal;}\n    .dxi-leaves.on>.dxi-leafrow::before,\n    .dxi-leaves.on>a.dxi-leaf::before,\n    .dxi-details.on>a.dxi-leaf::before{\n      content:\"\";position:absolute;left:-20px;top:50%;\n      width:20px;height:1.5px;background:var(--line);\n    }\n    .dxi-leaves.on>.dxi-leafrow::before{top:26px;}\n    .dxi-leafrow .dxi-leaf::before{display:none;}\n  }\n  @media (prefers-reduced-motion:reduce){\n    .dxi-map,.dxi-leaves,.dxi-details,.dxi-plus,.dxi-leaf,.dxi-sys{transition:none !important;}\n  }\n";
  var st=document.createElement("style"); st.textContent=CSS; document.head.appendChild(st);
  root.innerHTML="<div class=\"dxi\">\n\n  <svg class=\"dxi-mark\" viewBox=\"250 269 500 462\" aria-hidden=\"true\"><polygon points=\"364.3,462.27 332.88,423.73 299.73,423.73 393.98,308.09 606.01,308.09 668.86,385.19 718.58,385.19 624.32,269.54 375.67,269.54 250,423.73 281.42,462.27\"/><polygon points=\"667.11,423.73 635.69,462.27 668.84,462.27 499.99,669.45 393.98,539.37 443.71,539.37 499.99,608.42 650.53,423.73 587.7,346.64 412.29,346.64 349.46,423.73 380.87,462.27 552.8,462.27 584.22,423.73 399.21,423.73 430.6,385.19 569.39,385.19 600.79,423.73 499.99,547.41 462.02,500.82 312.83,500.82 499.99,730.46 750,423.73\"/></svg>\n\n  <p class=\"dxi-eyebrow\">증상 및 고장코드별 진단 사례 노하우</p>\n  <h2 class=\"dxi-h2\">파워트레인<span>Powertrain · P-Code</span></h2>\n  <p class=\"dxi-hint\">계통을 선택하면 하위 메뉴가 열립니다. + 표시가 있는 항목은 한 번 더 펼칠 수 있습니다.</p>\n\n  <div class=\"dxi-rule\"></div>\n\n  <div class=\"dxi-map\" id=\"dxiMap\">\n\n    \n    <div class=\"dxi-root\">\n      <span class=\"dxi-code\">P</span>\n      <small>Powertrain</small>\n      <b>파워트레인</b>\n      <p>동력의 발생과 전달에 관련된<br>모든 계통의 진단 기록</p>\n    </div>\n\n    \n    <div class=\"dxi-linkcell\"><svg class=\"dxi-links dxi-l1\" viewBox=\"0 0 100 100\" preserveAspectRatio=\"none\" aria-hidden=\"true\"></svg></div>\n\n    \n    <div class=\"dxi-mid\">\n      <div class=\"dxi-sysrow\">\n        <button class=\"dxi-sys\" data-i=\"0\" aria-expanded=\"false\">\n          <span><b>엔진 시스템</b><small>Engine System</small></span>\n          <span class=\"dxi-plus\"></span>\n        </button>\n      </div>\n      <div class=\"dxi-sysrow\">\n        <button class=\"dxi-sys\" data-i=\"1\" aria-expanded=\"false\">\n          <span><b>변속기 시스템</b><small>Transmission System</small></span>\n          <span class=\"dxi-plus\"></span>\n        </button>\n      </div>\n      <div class=\"dxi-sysrow\">\n        <button class=\"dxi-sys\" data-i=\"2\" aria-expanded=\"false\">\n          <span><b>하이브리드 및 EV</b><small>Hybrid · EV System</small></span>\n          <span class=\"dxi-plus\"></span>\n        </button>\n      </div>\n    </div>\n\n    \n    <div class=\"dxi-linkcell\"><svg class=\"dxi-links dxi-l2\" viewBox=\"0 0 100 100\" preserveAspectRatio=\"none\" aria-hidden=\"true\" id=\"dxiL2\"></svg></div>\n\n    \n    <div class=\"dxi-leafcol\">\n\n      \n      <div class=\"dxi-leaves\" data-i=\"0\">\n        <div class=\"dxi-leafrow\">\n          <button class=\"dxi-leaf dxi-branch\" data-l=\"cooling\" aria-expanded=\"false\">\n            <b>엔진 냉각</b>\n            <span class=\"dxi-plus\"></span>\n          </button>\n        </div>\n        <div class=\"dxi-leafrow\">\n          <button class=\"dxi-leaf dxi-branch\" data-l=\"performance\" aria-expanded=\"false\">\n            <b>엔진 성능</b>\n            <span class=\"dxi-plus\"></span>\n          </button>\n        </div>\n        <a class=\"dxi-leaf\" href=\"https://s9a.co.kr/1_1_03\"><b>누유, 줄어듦</b><span class=\"dxi-arrow\">→</span></a>\n        <div class=\"dxi-leafrow\">\n          <button class=\"dxi-leaf dxi-branch\" data-l=\"exhaust\" aria-expanded=\"false\">\n            <b>배출 가스</b>\n            <span class=\"dxi-plus\"></span>\n          </button>\n        </div>\n      </div>\n\n      \n      <div class=\"dxi-leaves\" data-i=\"1\">\n        <a class=\"dxi-leaf\" href=\"https://s9a.co.kr/1_2_01\"><b>변속기 오일 누유</b><span class=\"dxi-arrow\">→</span></a>\n        <a class=\"dxi-leaf\" href=\"https://s9a.co.kr/1_2_02\"><b>기어 래버 오작동</b><span class=\"dxi-arrow\">→</span></a>\n        <a class=\"dxi-leaf\" href=\"https://s9a.co.kr/1_2_03\"><b>변속 이상, 체크등</b><span class=\"dxi-arrow\">→</span></a>\n      </div>\n\n      \n      <div class=\"dxi-leaves\" data-i=\"2\">\n        <a class=\"dxi-leaf\" href=\"https://s9a.co.kr/1_3_01\"><b>마일드 하이브리드</b><span class=\"dxi-arrow\">→</span></a>\n        <a class=\"dxi-leaf\" href=\"https://s9a.co.kr/1_3_02\"><b>플러그인 하이브리드</b><span class=\"dxi-arrow\">→</span></a>\n        <a class=\"dxi-leaf\" href=\"https://s9a.co.kr/1_3_03\"><b>EV 전기차</b><span class=\"dxi-arrow\">→</span></a>\n      </div>\n\n    </div>\n\n    \n    <div class=\"dxi-linkcell\"><svg class=\"dxi-links dxi-l3\" viewBox=\"0 0 100 100\" preserveAspectRatio=\"none\" aria-hidden=\"true\" id=\"dxiL3\"></svg></div>\n\n    \n    <div class=\"dxi-detcol\">\n\n      \n      <div class=\"dxi-details\" data-l=\"cooling\">\n        <a class=\"dxi-leaf\" href=\"https://s9a.co.kr/1_1_01_001\"><b>오염, 손실, 체크등</b><span class=\"dxi-arrow\">→</span></a>\n        <a class=\"dxi-leaf\" href=\"https://s9a.co.kr/1_1_01_002\"><b>냉각 팬 작동 이상</b><span class=\"dxi-arrow\">→</span></a>\n        <a class=\"dxi-leaf\" href=\"https://s9a.co.kr/1_1_01_003\"><b>엔진 온도 제어 불량</b><span class=\"dxi-arrow\">→</span></a>\n      </div>\n\n      \n      <div class=\"dxi-details\" data-l=\"performance\">\n        <a class=\"dxi-leaf\" href=\"https://s9a.co.kr/1_1_02_001\"><b>시동 불량, 꺼짐</b><span class=\"dxi-arrow\">→</span></a>\n        <a class=\"dxi-leaf\" href=\"https://s9a.co.kr/1_1_02_002\"><b>가속불량 (출력제한, 부족)</b><span class=\"dxi-arrow\">→</span></a>\n        <a class=\"dxi-leaf\" href=\"https://s9a.co.kr/1_1_02_003\"><b>소음, 떨림, 실화</b><span class=\"dxi-arrow\">→</span></a>\n        <a class=\"dxi-leaf\" href=\"https://s9a.co.kr/1_1_02_004\"><b>공연비 불량, 높은 공회전</b><span class=\"dxi-arrow\">→</span></a>\n        <a class=\"dxi-leaf\" href=\"https://s9a.co.kr/1_1_02_005\"><b>엔진 체크등</b><span class=\"dxi-arrow\">→</span></a>\n      </div>\n\n      \n      <div class=\"dxi-details\" data-l=\"exhaust\">\n        <a class=\"dxi-leaf\" href=\"https://s9a.co.kr/1_1_04_001\"><b>매연, 악취, 소음</b><span class=\"dxi-arrow\">→</span></a>\n        <a class=\"dxi-leaf\" href=\"https://s9a.co.kr/1_1_04_002\"><b>증발가스, 2차 공기 제어</b><span class=\"dxi-arrow\">→</span></a>\n        <a class=\"dxi-leaf\" href=\"https://s9a.co.kr/1_1_04_003\"><b>배출가스 관련 경고등</b><span class=\"dxi-arrow\">→</span></a>\n      </div>\n\n    </div>\n  </div>\n</div>";
  // ── 원본 스크립트 1 ──
  (function(){
(function(){
  var map=document.getElementById('dxiMap');
  if(!map){return;}
  var svgNS='http://www.w3.org/2000/svg';
  var l1=map.querySelector('.dxi-l1');
  var l2=document.getElementById('dxiL2');
  var l3=document.getElementById('dxiL3');
  var sysBtns=map.querySelectorAll('.dxi-sys');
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
    var w=r.width;
    toEls.forEach(function(el,k){
      var t=el.getBoundingClientRect();
      var ty=t.top+t.height/2-r.top;
      var p=document.createElementNS(svgNS,'path');
      p.setAttribute('d', Math.abs(ty-fy)<1
        ? 'M0,'+fy+' L'+w+','+ty
        : 'M0,'+fy+' C'+(w*0.4)+','+fy+' '+(w*0.55)+','+ty+' '+w+','+ty);
      if(hotIdx===k){p.classList.add('hot');}
      svg.appendChild(p);
    });
    var c=document.createElementNS(svgNS,'circle');
    c.setAttribute('cx','0');c.setAttribute('cy',fy);c.setAttribute('r','2.5');
    svg.appendChild(c);
  }

  function leafRows(group){
    return Array.prototype.slice.call(group.children).filter(function(el){
      return el.classList.contains('dxi-leaf')||el.classList.contains('dxi-leafrow');
    });
  }
  function rowNode(el){
    return el.classList.contains('dxi-leafrow')?el.querySelector('.dxi-leaf'):el;
  }

  /* ---- 현재 상태에 맞춰 모든 선 다시 그리기 ---- */
  function redraw(){
    if(isMobile()){return;}
    var root=map.querySelector('.dxi-root');
    drawReal(l1,root,Array.prototype.slice.call(sysBtns),
      state.sysIdx===null?undefined:state.sysIdx);

    if(state.sysIdx!==null){
      var group=map.querySelector('.dxi-leaves.on');
      if(group){
        var rows=leafRows(group).map(rowNode);
        drawReal(l2,sysBtns[state.sysIdx],rows,
          state.leafIdx===null?undefined:state.leafIdx);
      }
    }
    if(state.leafKey!==null){
      var det=map.querySelector('.dxi-details.on');
      var branch=map.querySelector('.dxi-branch[data-l="'+state.leafKey+'"]');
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
    map.querySelectorAll('.dxi-branch').forEach(function(b){
      b.classList.remove('on');b.setAttribute('aria-expanded','false');
    });
    map.querySelectorAll('.dxi-details').forEach(function(g){g.classList.remove('on');});
    while(l3.firstChild){l3.removeChild(l3.firstChild);}
  }

  /* 전체 접기 */
  function closeAll(){
    closeDeep();
    map.classList.remove('open');
    state.sysIdx=null;
    sysBtns.forEach(function(b){b.classList.remove('on');b.setAttribute('aria-expanded','false');});
    map.querySelectorAll('.dxi-leaves').forEach(function(g){g.classList.remove('on');});
    while(l2.firstChild){l2.removeChild(l2.firstChild);}
  }

  /* 계통 클릭 */
  sysBtns.forEach(function(btn,idx){
    btn.addEventListener('click',function(){
      var wasOn=btn.classList.contains('on');
      closeAll();
      if(wasOn){redrawAnimated();return;}

      btn.classList.add('on');
      btn.setAttribute('aria-expanded','true');
      var group=map.querySelector('.dxi-leaves[data-i="'+btn.dataset.i+'"]');
      group.classList.add('on');

      if(isMobile()){btn.parentElement.appendChild(group);}
      else{map.querySelector('.dxi-leafcol').appendChild(group);}

      state.sysIdx=idx;
      map.classList.add('open');
      redrawAnimated();
    });
  });

  /* 증상(하위 있음) 클릭 */
  map.querySelectorAll('.dxi-branch').forEach(function(btn){
    btn.addEventListener('click',function(){
      var key=btn.dataset.l;
      var wasOn=btn.classList.contains('on');
      closeDeep();
      if(wasOn){redrawAnimated();return;}

      btn.classList.add('on');
      btn.setAttribute('aria-expanded','true');
      var det=map.querySelector('.dxi-details[data-l="'+key+'"]');
      det.classList.add('on');

      if(isMobile()){btn.parentElement.appendChild(det);}
      else{map.querySelector('.dxi-detcol').appendChild(det);}

      var group=btn.closest('.dxi-leaves');
      var rows=leafRows(group);
      state.leafIdx=rows.indexOf(btn.closest('.dxi-leafrow')||btn);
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

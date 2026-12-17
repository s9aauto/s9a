/* powertrain 게시판 다이어그램 돌아가기 버튼 — jsDelivr 로더용 (원본: back_powertrain.html · 옮김 2026-12-17)
   아임웹 코드 위젯 2줄:
     <div id="s9-diag-back-powertrain"></div>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/diag/back_powertrain.js"></script>
   수정: 원본 HTML 고친 뒤 python3 tools/wrap_widget.py 로 다시 만들고 push → https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/diag/back_powertrain.js */
(function(){
  'use strict';
  var cs=document.currentScript;
  var root=document.getElementById("s9-diag-back-powertrain");
  if(!root){ root=document.createElement("div"); root.id="s9-diag-back-powertrain"; (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(root, cs||null); }
  if(root.getAttribute("data-s9-done")) return; root.setAttribute("data-s9-done","1");
  var LINKS=["https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css"];
  LINKS.forEach(function(h){ if(!document.querySelector('link[href="'+h+'"]')){ var l=document.createElement("link"); l.rel="stylesheet"; l.href=h; document.head.appendChild(l);} });
  var CSS="\n  .s9back{\n    --g:#0F3D2E;--g-deep:#0B2F23;--gold:#C6A15B;\n    --mono:ui-monospace,'SF Mono','Cascadia Mono',Consolas,'Roboto Mono',monospace;\n    font-family:'Pretendard Variable',Pretendard,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;\n    max-width:1160px;margin:0 auto;padding:20px 20px 4px;\n    -webkit-font-smoothing:antialiased;\n  }\n  .s9back a{\n    display:inline-flex;align-items:center;gap:10px;\n    padding:11px 18px 11px 14px;border-radius:999px;\n    background:var(--g);border:1px solid var(--g-deep);\n    color:#fff;font-size:14px;font-weight:700;letter-spacing:-.01em;\n    text-decoration:none;\n    box-shadow:0 8px 20px rgba(15,61,46,.16);\n    transition:transform .2s ease,box-shadow .2s ease;\n  }\n  .s9back a:hover{\n    transform:translateY(-2px);\n    box-shadow:0 12px 26px rgba(15,61,46,.22);\n  }\n  .s9back a::before{content:\"←\";font-size:14px;color:var(--gold);}\n  .s9back a i{\n    font-style:normal;font-family:var(--mono);\n    font-size:10.5px;font-weight:600;letter-spacing:.14em;color:var(--gold);\n  }\n  @media (max-width:600px){.s9back{padding:14px 14px 2px;}}\n";
  var st=document.createElement("style"); st.textContent=CSS; document.head.appendChild(st);
  root.innerHTML="<div class=\"s9back\">\n  <a href=\"https://s9a.co.kr/1\"><i>P</i>파워트레인 진단 다이어그램</a>\n</div>";
})();

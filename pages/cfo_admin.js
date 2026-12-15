/* S9 CFO 관리자 (대표용) — jsDelivr 로더용 (원본 cfo_admin.html · 옮김 2026-12-15)
   아임웹 /s9_cfo_admin 페이지 코드 위젯에는 아래 줄만 둡니다 (첫 줄 = 화면을 그릴 자리. 키는 자리 div와 설정 줄 두 곳에 같이 넣어, 아임웹이 한쪽을 지워도 동작).
     <div id="s9-cfo_admin" data-cfg='{"cfoAdminKey":"(값)"}'></div>
     <script>window.S9_CFG=Object.assign(window.S9_CFG||{},{cfoAdminKey:"(값)"});</script>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/cfo_admin.js"></script>
   · 키·비밀번호는 이 저장소에 없습니다. 아임웹 설정 줄(window.S9_CFG, 또는 자리 div의 data-cfg)에서만 읽습니다. 설정이 늦게 실행돼도 최대 6초 기다립니다: cfoAdminKey(CFO 관리자 페이지 키)
   · 화면(CSS·HTML)과 동작(아래 원본 스크립트)은 원본 그대로입니다. 접근 제한은 아임웹 회원 등급으로 합니다.
   수정 후: git push → https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/cfo_admin.js */
(function () {
  'use strict';
  var NAME = "cfo_admin";
  // 그릴 자리 찾기: 아임웹은 코드 위젯 스크립트를 나중에 따로 실행하므로(document.currentScript 가 위젯 안이 아님)
  // ① <div id="s9-이름"> 이 있으면 그 안 ② 위젯 안에 남아 있는 이 로더 <script src> 바로 앞 ③ currentScript(본문 안일 때) ④ 본문 끝
  var cs = document.currentScript;
  var root = document.getElementById('s9-' + NAME);
  var anchor = null;
  var tags = document.querySelectorAll('script[src*="/pages/' + NAME + '.js"]');
  for (var i = tags.length - 1; i >= 0; i--) { if (document.body && document.body.contains(tags[i])) { anchor = tags[i]; break; } }
  if (!anchor && cs && document.body && document.body.contains(cs)) anchor = cs;
  var srcEl = (anchor && anchor.src) ? anchor : ((cs && cs.src) ? cs : null);
  var BASE = srcEl ? srcEl.src.replace(/[^\/?#]*([?#].*)?$/, '') : "https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/";
  window.S9A_BASE = window.S9A_BASE || BASE;
  // 설정(키)은 <div id="s9-이름" data-cfg='{...}'> 에서 읽음 (아임웹이 스크립트 실행 순서를 바꿔도 안전) · 예전 방식 window.S9_CFG 도 지원
  if (root && root.getAttribute('data-cfg')) {
    try { window.S9_CFG = Object.assign(window.S9_CFG || {}, JSON.parse(root.getAttribute('data-cfg'))); }
    catch (e) { if (window.console) console.warn('[S9] data-cfg 형식 오류', NAME); }
  }
  function put(node) {
    if (root) root.appendChild(node);
    else if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(node, anchor);
    else document.body.appendChild(node);
  }
  var LINKS = [];
  LINKS.forEach(function (href) {
    if (document.querySelector('link[href="' + href + '"]')) return;
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; put(l);
  });
  var CSS = `    .cfo{font-family:"맑은 고딕","Malgun Gothic",Apple SD Gothic Neo,sans-serif;max-width:1100px;margin:0 auto;padding:16px;color:#1f2937;font-size:14px;line-height:1.5;word-break:keep-all}
    .cfo h2{font-size:20px;margin:0 0 12px}.cfo h3{font-size:15px;margin:16px 0 8px;color:#374151}
    .cfo .c-card{background:#fff;border:1px solid #e5e7eb;border-radius:10px;padding:16px;margin-bottom:14px;box-shadow:0 1px 2px rgba(0,0,0,.04)}
    .cfo label{display:block;font-size:12px;color:#6b7280;margin:8px 0 4px}
    .cfo input,.cfo select,.cfo textarea{box-sizing:border-box;border:1px solid #d1d5db;border-radius:8px;padding:8px 10px;font-size:14px;font-family:inherit;background:#fff}
    .cfo button{border:0;border-radius:8px;padding:8px 14px;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit}
    .cfo .btn-p{background:#111827;color:#fff}.cfo .btn-s{background:#f3f4f6;color:#111827}.cfo .btn-g{background:#16a34a;color:#fff}.cfo .btn-r{background:#dc2626;color:#fff}.cfo button:disabled{opacity:.5}
    .cfo .c-tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}.cfo .c-tabs button{background:#f3f4f6}.cfo .c-tabs button.c-on{background:#111827;color:#fff}
    .cfo .c-badge{display:inline-block;padding:2px 8px;border-radius:999px;font-size:12px;font-weight:600}
    .cfo .b-uploaded{background:#e5e7eb}.cfo .b-parsed{background:#dbeafe;color:#1e40af}.cfo .b-error{background:#fee2e2;color:#991b1b}.cfo .b-approved{background:#dcfce7;color:#166534}.cfo .b-rejected{background:#fef3c7;color:#92400e}
    .cfo .b-none{background:#e5e7eb;color:#374151}.cfo .b-submitted{background:#dbeafe;color:#1e40af}.cfo .b-ok{background:#dcfce7;color:#166534}.cfo .b-fix{background:#fee2e2;color:#991b1b}
    .cfo button.c-cell{padding:4px 9px;font-size:12px;border-radius:999px;font-weight:600;white-space:nowrap}.cfo tr.c-sun td{background:#fafafa}
    .cfo .c-pill{display:inline-block;padding:1px 8px;border-radius:999px;font-size:11px;font-weight:700;color:#fff;margin-right:4px}.cfo .c-pill.c-d{background:#2563eb}.cfo .c-pill.c-w{background:#16a34a}.cfo .c-pill.c-m{background:#ea580c}.cfo .c-pill.c-p{background:#9a3412}
    .cfo table{width:100%;border-collapse:collapse;font-size:13px}.cfo th,.cfo td{border-bottom:1px solid #eee;padding:6px;text-align:left;vertical-align:top}.cfo th{color:#6b7280;font-weight:600;font-size:12px;white-space:nowrap}.cfo td.c-n,.cfo th.c-n{text-align:right;white-space:nowrap}
    .cfo .c-muted{color:#6b7280;font-size:12px}.cfo .c-warn{background:#fffbeb;border:1px solid #fcd34d;border-radius:8px;padding:10px;margin-top:8px;font-size:13px}.cfo .c-err{background:#fef2f2;border:1px solid #fca5a5;border-radius:8px;padding:10px;margin-top:8px;font-size:13px}.cfo .c-ok{background:#f0fdf4;border:1px solid #86efac;border-radius:8px;padding:10px;margin-top:8px;font-size:13px}
    .cfo .c-kpi{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}.cfo .c-kpi div{background:#f9fafb;border-radius:8px;padding:10px}.cfo .c-kpi b{display:block;font-size:17px}.cfo .c-kpi .c-sub{font-size:11px;color:#6b7280}
    .cfo .c-red{color:#b91c1c}.cfo .c-green{color:#166534}
    .cfo .c-rate{display:inline-block;padding:2px 10px;border-radius:999px;font-size:12px;font-weight:700;white-space:nowrap}.cfo .r-good{background:#dcfce7;color:#166534}.cfo .r-watch{background:#fef3c7;color:#92400e}.cfo .r-bad{background:#fee2e2;color:#991b1b}.cfo .r-none{background:#e5e7eb;color:#6b7280}
    .cfo .c-scard{border-left:6px solid #9ca3af;padding:10px 12px}.cfo .c-scard.c-g{border-left-color:#16a34a}.cfo .c-scard.c-w{border-left-color:#f59e0b}.cfo .c-scard.c-b{border-left-color:#dc2626}.cfo .c-scard .c-v{font-size:22px;font-weight:700;color:#111827;margin:2px 0}.cfo .c-scard .c-k{font-size:12px;color:#6b7280}
    .cfo .c-grid3{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}.cfo .c-chart{width:100%;height:auto;display:block}
    .cfo .c-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}@media(max-width:700px){.cfo .c-row{grid-template-columns:1fr}}
    .cfo .c-top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}.cfo tr.c-sel{background:#eef2ff}.cfo tr.c-click{cursor:pointer}
    .cfo .c-chip{display:inline-block;border:1px solid #d1d5db;border-radius:6px;padding:2px 8px;margin:2px;font-size:12px}
    /* Imweb(Bootstrap) 전역 CSS 충돌 방지: 모든 클래스는 c- 접두, 입력 글자색·그리드 의사요소 고정 */
    .cfo input,.cfo select,.cfo textarea{color:#111827;-webkit-text-fill-color:#111827;opacity:1;position:static;height:auto;line-height:1.4;margin:0;box-shadow:none;text-indent:0}
    .cfo input::placeholder,.cfo textarea::placeholder{color:#9ca3af;-webkit-text-fill-color:#9ca3af;opacity:1}
    .cfo .c-row::before,.cfo .c-row::after,.cfo .c-row3::before,.cfo .c-row3::after,.cfo .c-kpi::before,.cfo .c-kpi::after,.cfo .c-strip::before,.cfo .c-strip::after{content:none;display:none}
    .cfo .c-row,.cfo .c-row3,.cfo .c-kpi,.cfo .c-strip{margin-left:0;margin-right:0}
    .cfo *,.cfo *::before,.cfo *::after{box-sizing:border-box}
    .cfo label{float:none;width:auto;max-width:none;font-weight:400;text-align:left}.cfo table{display:table;float:none}.cfo h2,.cfo h3{font-weight:700;line-height:1.3;color:#111827}.cfo b{font-weight:700}
  `;
  var st = document.createElement('style'); st.setAttribute('data-s9a', NAME);
  st.textContent = CSS.split('{{S9A_BASE}}').join(BASE); put(st);
  var HTML = `<!-- S9모터스 CFO 관리자 페이지 (대표용) — v3.4 2026-11-09 (주간 대사: 프로그램 주간 결산 파일 ↔ 일일결산 비교·보정 내역, 제출 현황 타일, 일일 확인 "주" 표시). v3.3 2026-11-03 (경영 판단 탭: 양호/관리/개선요망 판정 + 판단 기준 + 그래프 + 전년 비교 · 월결산 파일(mclose) 월별 집계 · 설정에 BEP B′·판단 기준 JSON). v3.2: 미수금 추이·전표, 인건비 합계, 주간 자료 현황 · 아임웹 CSS 충돌 수정: 클래스 c- 접두 · 카드사별·작업자별 집계 표시. 접속 코드·로그인 없음: 아임웹 페이지 권한으로 접근 통제, 관리자 이름만 입력. 여러 지점 지원.
     Imweb 코드 위젯에 그대로 붙여넣기. 페이지 키(ADMIN_KEY)는 서버 호출 보호용이며 사용자에게 보이지 않음. 이 페이지는 관리자 등급 회원만 볼 수 있게 아임웹에서 설정할 것. -->
<div id="cfo-admin" class="cfo">

  <div class="c-top"><h2>S9 CFO 관리자</h2>
    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
      <span class="c-muted">관리자</span><input id="ad-name" placeholder="관리자 이름" maxlength="20" style="width:120px">
      <span class="c-muted">지점</span><select id="ad-branch" style="min-width:110px"><option value="">전체 지점</option></select>
      <a class="btn-s" style="text-decoration:none;display:inline-block" href="https://s9a.co.kr/s9_cfo_daily">일일결산 페이지</a>
      <a class="btn-s" style="text-decoration:none;display:inline-block" href="https://s9a.co.kr/s9_cfo">← 업로드 페이지</a></div></div>
  <div id="ad-msg" class="c-muted" style="margin-bottom:10px"></div>

  <div id="ad-main">
    <div class="c-tabs" id="ad-tabs">
      <button data-t="score" class="c-on">경영 판단</button><button data-t="status">제출 현황</button><button data-t="daily">일일 확인</button><button data-t="monthly">월간 리뷰</button><button data-t="kpi">KPI</button><button data-t="review">검토</button><button data-t="list">업로드 목록</button><button data-t="setting">설정</button>
    </div>
    <div id="ad-pane"><div class="c-muted">관리자 이름을 입력하면 시작합니다.</div></div>
  </div>

</div>
`;
  var tpl = document.createElement('template');
  tpl.innerHTML = HTML.split('{{S9A_BASE}}').join(BASE);
  put(tpl.content);
  var NEED = [["cfoAdminKey", "CFO 관리자 페이지 키"]];
  /* 원본 스크립트는 아래 CODE 문자열 그대로. 키 설정이 늦게 와도(아임웹 실행 순서) 최대 6초 기다렸다가 실행 */
  var CODE = `
  (function(){
    const FN = "https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/cfo-api";
    const APIKEY = "sb_publishable_LyJzLPc51UEWHtPtLJqqIg_ugA1D_78";
    const ADMIN_KEY = (window.S9_CFG && window.S9_CFG.cfoAdminKey) || "";   // 관리자 페이지 키 (서버 호출 보호용, 사용자 입력 없음)
    const $ = id => document.getElementById(id);
    const fmt = n => (n===null||n===undefined) ? "-" : Number(n).toLocaleString("ko-KR");
    const man = n => (n===null||n===undefined) ? "-" : (Math.round(Number(n)/10000)).toLocaleString("ko-KR")+"만";
    const pct = n => (n===null||n===undefined) ? "-" : (Number(n)*100).toFixed(1)+"%";
    const dt = s => s ? new Date(s).toLocaleString("ko-KR",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}) : "-";
    const ST = {uploaded:"업로드",parsed:"검토 대기",error:"오류",approved:"승인",rejected:"반려"};
    const PILL = {daily:'<span class="c-pill c-d">매일</span>',weekly:'<span class="c-pill c-w">매주</span>',ar:'<span class="c-pill c-w">매주</span>',bank:'<span class="c-pill c-w">매주</span>',card:'<span class="c-pill c-w">매주</span>',wclose:'<span class="c-pill c-w">매주</span>',mclose:'<span class="c-pill c-m">월말</span>',monthly:'<span class="c-pill c-m">월말</span>',package:'<span class="c-pill c-p">월말</span>',payroll:'<span class="c-pill c-m">월말</span>'};
    let NAME = localStorage.getItem("s9cfo-admin")||"", TYPES=[], BRANCHES=[], CUR="status", AI=false;
    const DST = {none:"미입력",submitted:"제출",ok:"확인",fix:"수정 요청"};   // 일일결산 항목 상태
    const DOW = ["일","월","화","수","목","금","토"];
    const esc0 = s => String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
    const lab = c => (TYPES.find(t=>t.code===c)||{label:c}).label;
    const lab2 = c => (PILL[c]||"")+lab(c);
    const pad = n => String(n).padStart(2,"0");
    const ymdL = d => \`\${d.getFullYear()}-\${pad(d.getMonth()+1)}-\${pad(d.getDate())}\`;   // 현지(한국) 날짜 — toISOString 은 UTC 라서 하루 밀릴 수 있음
    const mondayOf = d => { const x=new Date(d); const k=(x.getDay()+6)%7; x.setDate(x.getDate()-k); return ymdL(x); };
    const BR = () => $("ad-branch").value || null;
    async function api(body){
      const b={...body, actor_name:NAME}; if(BR() && b.branch===undefined) b.branch=BR();
      const res = await fetch(FN,{method:"POST",headers:{"apikey":APIKEY,"x-cfo-key":ADMIN_KEY,"Content-Type":"application/json"},body:JSON.stringify(b)});
      let j={}; try{ j=await res.json(); }catch(_){ j={error:"서버 응답 오류 "+res.status}; }
      if(!res.ok||j.error) throw new Error(j.error||("HTTP "+res.status)); return j;
    }
    $("ad-name").value=NAME;
    $("ad-name").addEventListener("change", ()=>{ NAME=$("ad-name").value.trim(); localStorage.setItem("s9cfo-admin",NAME); show(CUR); });
    $("ad-branch").addEventListener("change", ()=>{ localStorage.setItem("s9cfo-admin-branch", $("ad-branch").value); show(CUR); });
    $("ad-tabs").addEventListener("click", e=>{ const b=e.target.closest("button"); if(!b) return; show(b.dataset.t); });
    function show(t){ CUR=t; [...$("ad-tabs").children].forEach(b=>b.classList.toggle("c-on", b.dataset.t===t));
      if(NAME.length<2){ $("ad-pane").innerHTML='<div class="c-warn">관리자 이름을 입력하세요(2자 이상). 이 브라우저에 기억됩니다.</div>'; $("ad-name").focus(); return; }
      $("ad-pane").innerHTML='<div class="c-muted">불러오는 중…</div>'; ({score, status, review, kpi, list, setting, monthly, daily})[t]().catch(e=>{ $("ad-pane").innerHTML=\`<div class="c-err">\${e.message}</div>\`; }); }
    async function init(){
      try{ const d=await api({action:"me", branch:null}); if(d.mode!=="open"){ $("ad-msg").innerHTML=\`<span class="c-red">현재 서버 모드가 '\${d.mode}' 입니다. 이 페이지는 open 모드용입니다.</span>\`; }
        if(d.role!=="admin"){ $("ad-msg").innerHTML='<span class="c-red">관리자 페이지 키가 아닙니다.</span>'; return; }
        TYPES=d.report_types||[]; BRANCHES=d.branches||[]; AI=!!d.ai_ocr; fillBranches(localStorage.getItem("s9cfo-admin-branch")||"");
        $("ad-msg").textContent=\`지점 \${BRANCHES.length}개 · 접근 통제: 아임웹 페이지 권한 · 사진 AI 판독 \${AI?"사용 중":"미설정(브라우저 OCR만)"}\`;
        show("score");
      }catch(e){ $("ad-msg").innerHTML=\`<span class="c-red">\${e.message}</span>\`; }
    }
    function fillBranches(sel){ $("ad-branch").innerHTML='<option value="">전체 지점</option>'+BRANCHES.map(b=>\`<option value="\${b}" \${b===sel?"selected":""}>\${b}</option>\`).join(""); }
    let DASH=null;
    async function dash(){ DASH=await api({action:"dashboard"}); return DASH; }


    // ---------- 경영 판단 (스코어카드): 양호 / 관리 / 개선요망 + 판단 기준 + 그래프 + 연간 비교
    let SC_YEAR=null, SC_MONTH=null;
    const RULES_DEFAULT = {
      bep:      {label:"매출 vs 손익분기(BEP A′)", unit:"ratio", good:[">=",1.15], watch:[">=",1.0], why:"월매출(VAT 포함) ÷ BEP A′. BEP는 고정비를 공헌이익률로 나눈 '본전' 매출. 15% 이상 넘어야 세금·대출 상환·대표 생활비까지 감당되므로 1.15 이상 양호, 1.0~1.15 관리, 1.0 미만(적자권) 개선요망"},
      trend:    {label:"매출 추세", unit:"pct", good:[">=",0.05], watch:[">=",-0.05], why:"전년 같은 달(없으면 전월) 대비 증감률. ±5% 안이면 유지, −5% 밑이면 입고 감소인지 대당 하락인지 원인을 봐야 함"},
      same_day: {label:"당일 결제율", unit:"pct", good:[">=",0.60], watch:[">=",0.40], why:"당일결제 ÷ 매출(VAT 포함). 출고 당일 결제된 매출의 비율로, 낮을수록 외상·미수가 쌓이고 현금이 늦게 들어옴. 법인·보험 고객이 많으면 구조적으로 낮을 수 있으니 월내 수금률과 같이 봄"},
      collect:  {label:"월내 수금률", unit:"pct", good:[">=",0.85], watch:[">=",0.70], why:"(당일결제 + 외상수금 + 선입금 − 환불) ÷ 매출. 그 달에 실제로 들어온 돈의 비율. 85% 이상이면 미수가 늘지 않는 수준"},
      labor:    {label:"공임 비중", unit:"pct", good:[">=",0.45], watch:[">=",0.35], why:"공임 ÷ (부품 + 공임), 공급가 기준. 부품 마진은 5~30%뿐이라 이익은 공임에서 나옴. 45% 이상이 건강한 정비 구성"},
      per_car:  {label:"대당 매출", unit:"won", good:[">=",600000], watch:[">=",450000], why:"매출(VAT 포함) ÷ 출고 대수. 2026년 1~5월 64~88만 수준이 기준점. 45만 아래면 경정비 위주로 수익성이 떨어짐"},
      discount: {label:"할인율", unit:"pct", good:["<=",0.01], watch:["<=",0.02], why:"할인 ÷ 매출. 1% 이하 정상, 2% 넘으면 가격 정책·할인 승인 규칙 점검"},
      ar:       {label:"미수금 (최근 현황)", unit:"pct", good:["<=",0.10], watch:["<=",0.20], why:"최근 미수금 현황 합계 ÷ 월매출. 10% 이하 양호, 20% 초과 개선요망. 30일 초과 미수가 있으면 한 단계 낮춤"},
      room:     {label:"지출계좌 한도 여분", unit:"won", good:[">=",10000000], watch:[">=",5000000], why:"마이너스 통장 한도(−2,500만)까지 남은 금액, 그 달 일일결산 마감 잔액 중 최저 기준(장중 최저는 반영 안 됨). 1,000만 이상이면 급여·카드대금 결제일에 여유, 500만 미만이면 보충 이체 필요"},
      payroll:  {label:"급여 비중", unit:"pct", good:["<=",0.22], watch:["<=",0.30], why:"급여 지급총액 ÷ 매출(공급가). 정비업 적정선 20~25%. 30% 넘으면 매출 대비 인력이 많거나 매출이 부족"},
      deposit:  {label:"선입금 순증", unit:"won", good:[">=",0], watch:[">=",-5000000], why:"선입금 수령 − 환불. 환불이 수령보다 많으면 취소·불만 신호"},
      opm:      {label:"정비 영업이익률 (A′)", unit:"pct", good:[">=",0.15], watch:[">=",0.05], why:"CFO 월간 리뷰의 정비 영업이익 A′(장부 원가 기준) ÷ 매출(공급가). 리뷰가 작성된 달만 표시. 15% 이상이면 세금·상환·생활비 후에도 적립이 가능한 수준"},
    };
    const CORE = ["bep","trend","same_day","labor","per_car","discount","ar","room","payroll"];
    function rulesMerged(d){ const r=JSON.parse(JSON.stringify(RULES_DEFAULT)); const o=d.rules||{}; for(const k of Object.keys(o)){ if(!r[k]) continue; if(o[k].good) r[k].good=o[k].good; if(o[k].watch) r[k].watch=o[k].watch; if(o[k].why) r[k].why=o[k].why; } return r; }
    const cmp=(op,v,t)=> op===">="? v>=t : op==="<="? v<=t : op===">"? v>t : v<t;
    function rate(rule, v, adj){ if(v===null||v===undefined||!Number.isFinite(v)) return "none"; let r = cmp(rule.good[0],v,rule.good[1])?"good":cmp(rule.watch[0],v,rule.watch[1])?"watch":"bad"; if(adj&&r!=="bad") r = r==="good"?"watch":"bad"; return r; }
    const RL = {good:"양호",watch:"관리",bad:"개선요망",none:"자료 없음"}; const RC={good:"c-g",watch:"c-w",bad:"c-b",none:""};
    const fv=(unit,v)=> v===null||v===undefined||!Number.isFinite(v)?"-": unit==="pct"?(v*100).toFixed(1)+"%": unit==="ratio"?(v*100).toFixed(0)+"%": man(v);
    const thr=(rule)=>{ const f=x=>fv(rule.unit,x[1]); const inv=rule.good[0].startsWith("<"); return inv? \`양호 ≤ \${f(rule.good)} · 관리 ≤ \${f(rule.watch)} · 개선요망 > \${f(rule.watch)}\` : \`양호 ≥ \${f(rule.good)} · 관리 ≥ \${f(rule.watch)} · 개선요망 < \${f(rule.watch)}\`; };
    // 월 데이터: 월결산 파일(import) 우선, 없으면 일일결산 합산(rollup). 잔액은 rollup 에서
    function mrow(d,k){ const imp=(d.monthly||[]).find(x=>x.month_key===k); let ru=(d.rollup||{})[k]; if(ru&&!imp&&(ru.active_days||0)<3) ru=null; /* 일일결산 3일 미만인 달은 월 지표로 쓰지 않음(테스트 입력 등) */ if(!imp&&!ru) return null; const m = imp? {...imp} : {...ru, source:"rollup"}; if(ru){ m.min_balance=ru.min_balance; m.last_balance=ru.last_balance; m.last_balance_d=ru.last_balance_d; m.rollup_days=ru.active_days; } return m; }
    function metrics(d,k){ const m=mrow(d,k); if(!m) return null; const sales=m.sales||0; const supply=(m.parts_amt!=null&&m.labor_amt!=null)?(m.parts_amt+m.labor_amt):Math.round(sales/1.1);
      const pay=(d.payroll||[]).find(p=>p.month_key===k)||null; const rv=(d.reviews||[]).find(r=>r.month_key===k)||null; const mt=rv&&rv.metrics||null;
      const bep=d.bep||0; const prevY=(+k.slice(0,4)-1)+k.slice(4); const pm=mrow(d,prevY); const prevMk=(()=>{ const y=+k.slice(0,4), mo=+k.slice(5,7); const dd=new Date(y,mo-2,1); return \`\${dd.getFullYear()}-\${String(dd.getMonth()+1).padStart(2,"0")}\`; })(); const pmm=mrow(d,prevMk);
      const base = (pm&&pm.sales)? {ref:"전년 동월", sales:pm.sales, intake:pm.intake} : (pmm&&pmm.sales)? {ref:"전월", sales:pmm.sales, intake:pmm.intake} : null;
      const ar = (d.ar||[]).filter(a=>a.as_of<=k+"-31").slice(-1)[0] || (d.ar||[]).slice(-1)[0] || null;
      return { k, m, sales, supply, pay, rv, mt,
        bep_ratio: bep? sales/bep : null, trend: base&&base.sales? sales/base.sales-1 : null, trend_ref: base?base.ref:null, intake_trend: base&&base.intake? (m.intake||0)/base.intake-1 : null,
        same_day: sales? (m.paid_same_day||0)/sales : null, collect: sales? (m.receipts_total||0)/sales : null,
        labor: (m.parts_amt!=null&&m.labor_amt!=null&&(m.parts_amt+m.labor_amt))? m.labor_amt/(m.parts_amt+m.labor_amt) : null,
        per_car: m.released? sales/m.released : null, discount: sales? (m.discount||0)/sales : null,
        ar_ratio: ar&&sales? (ar.total||0)/sales : null, ar, ar_over30: ar? (ar.over30||0) : 0,
        room: m.min_balance!=null? m.min_balance+25000000 : null, payroll_share: pay&&supply? pay.gross/supply : null,
        deposit_net: (m.deposit_in||0)-(m.deposit_refund||0), opm: mt&&mt.op_profit_a&&supply? mt.op_profit_a/supply : null,
        avg_daily: m.active_days? sales/m.active_days : null };
    }
    function ratings(d, M, R){ const out={};
      out.bep=rate(R.bep,M.bep_ratio); out.trend=rate(R.trend,M.trend); out.same_day=rate(R.same_day,M.same_day); out.collect=rate(R.collect,M.collect); out.labor=rate(R.labor,M.labor); out.per_car=rate(R.per_car,M.per_car);
      out.discount=rate(R.discount,M.discount); out.ar=rate(R.ar,M.ar_ratio,M.ar_over30>0); out.room=rate(R.room,M.room); out.payroll=rate(R.payroll,M.payroll_share); out.deposit=rate(R.deposit,M.deposit_net); out.opm=rate(R.opm,M.opm);
      const core=CORE.map(k=>out[k]).filter(x=>x!=="none"); const bad=core.filter(x=>x==="bad").length, watch=core.filter(x=>x==="watch").length;
      out._overall = !core.length?"none": bad>=2?"bad": (bad===1||watch>=3)?"watch":"good"; out._counts={good:core.filter(x=>x==="good").length,watch,bad,n:core.length}; return out; }
    // SVG 차트 (막대 그룹 + 선). series: [{name, values[12], color, type:'bar'|'line', dash}]
    function chartSvg(labels, series, opt){ opt=opt||{}; const W=opt.w||760, H=opt.h||220, L=58, Rm=12, T=18, B=28; const iw=W-L-Rm, ih=H-T-B; const n=labels.length;
      const vals=series.flatMap(s=>s.values).filter(v=>v!==null&&v!==undefined&&Number.isFinite(v)); if(!vals.length) return '<div class="c-muted">자료 없음</div>';
      let max=Math.max(...vals,0), min=Math.min(...vals,0); if(opt.max!==undefined) max=Math.max(max,opt.max); if(opt.min!==undefined) min=Math.min(min,opt.min); if(max===min) max=min+1;
      const nice=x=>{ const p=Math.pow(10,Math.floor(Math.log10(Math.abs(x)||1))); return Math.ceil(x/p*2)/2*p; }; if(max>0) max=nice(max); if(min<0) min=-nice(-min);
      const y=v=>T+ih-(v-min)/(max-min)*ih; const x0=i=>L+i*(iw/n); const slot=iw/n; const fmtY=opt.fmtY||(v=>man(v));
      let g=""; const ticks=4; for(let i=0;i<=ticks;i++){ const v=min+(max-min)*i/ticks; g+=\`<line x1="\${L}" x2="\${W-Rm}" y1="\${y(v).toFixed(1)}" y2="\${y(v).toFixed(1)}" stroke="#e5e7eb"/><text x="\${L-6}" y="\${(y(v)+4).toFixed(1)}" font-size="10" text-anchor="end" fill="#6b7280">\${fmtY(v)}</text>\`; }
      if(min<0) g+=\`<line x1="\${L}" x2="\${W-Rm}" y1="\${y(0)}" y2="\${y(0)}" stroke="#9ca3af"/>\`;
      const bars=series.filter(s=>s.type!=="line"); const bw=Math.max(4,(slot*0.7)/Math.max(1,bars.length));
      bars.forEach((s,si)=>{ s.values.forEach((v,i)=>{ if(v===null||v===undefined||!Number.isFinite(v)) return; const xx=x0(i)+slot*0.15+si*bw; const yy=y(Math.max(0,v)), hh=Math.abs(y(v)-y(0)); g+=\`<rect x="\${xx.toFixed(1)}" y="\${yy.toFixed(1)}" width="\${bw.toFixed(1)}" height="\${Math.max(1,hh).toFixed(1)}" fill="\${s.color}" rx="2"></rect>\`; }); });
      series.filter(s=>s.type==="line").forEach(s=>{ const pts=s.values.map((v,i)=> (v===null||v===undefined||!Number.isFinite(v))? null : [x0(i)+slot/2, y(v)]); let dd="", prev=false; pts.forEach(pt=>{ if(!pt){ prev=false; return; } dd+=(prev?"L":"M")+pt[0].toFixed(1)+" "+pt[1].toFixed(1); prev=true; }); g+=\`<path d="\${dd}" fill="none" stroke="\${s.color}" stroke-width="2" \${s.dash?'stroke-dasharray="6 4"':""}/>\`; pts.forEach((pt,i)=>{ if(pt) g+=\`<circle cx="\${pt[0].toFixed(1)}" cy="\${pt[1].toFixed(1)}" r="3" fill="\${s.color}"></circle>\`; }); });
      labels.forEach((lb,i)=>{ g+=\`<text x="\${(x0(i)+slot/2).toFixed(1)}" y="\${H-8}" font-size="10" text-anchor="middle" fill="#6b7280">\${lb}</text>\`; });
      let lx=L; const legend=series.map(s=>{ const t=\`<rect x="\${lx}" y="2" width="10" height="10" fill="\${s.color}" rx="2"/><text x="\${lx+13}" y="11" font-size="10" fill="#374151">\${esc0(s.name)}</text>\`; lx+=14+s.name.length*9+12; return t; }).join("");
      return \`<svg class="c-chart" viewBox="0 0 \${W} \${H}" preserveAspectRatio="xMinYMin meet">\${g}\${legend}</svg>\`; }
    async function score(){
      const year = SC_YEAR || String(new Date().getFullYear());
      const d=await api({action:"scorecard", branch: BR()||undefined, year}); const R=rulesMerged(d);
      const months=[...new Set([...(d.monthly||[]).map(x=>x.month_key), ...Object.keys(d.rollup||{}).filter(k=>(d.rollup[k].active_days||0)>=3)])].sort();
      if(!months.length){ $("ad-pane").innerHTML=\`<div class="c-card"><h3 style="margin-top:0">경영 판단 — \${d.branch}</h3><div class="c-muted">아직 월별 자료가 없습니다. 일일결산을 쌓거나, 업로드 페이지 「월말」에 프로그램 월결산 파일(조회기간 1일~말일로 내보내기)을 올리면 월별·연간 비교가 만들어집니다.</div></div>\`; return; }
      const mk = (SC_MONTH && months.includes(SC_MONTH)) ? SC_MONTH : months[months.length-1]; SC_MONTH=mk;
      const M=metrics(d,mk), RT=ratings(d,M,R); const m=M.m;
      const badge=k=>\`<span class="c-rate r-\${RT[k]}">\${RL[RT[k]]}</span>\`;
      const card=(k,val,sub)=>\`<div class="c-card c-scard \${RC[RT[k]]}" style="margin-bottom:0"><div class="c-top" style="align-items:flex-start"><div class="c-k">\${esc0(R[k].label)}</div>\${badge(k)}</div><div class="c-v">\${val}</div><div class="c-k">\${sub||""}</div><div class="c-k" style="margin-top:4px;color:#9ca3af">\${thr(R[k])}</div></div>\`;
      const overall=RT._overall; const cnt=RT._counts;
      // 연간 시리즈 (두 해)
      const Y=d.year, Y0=d.prev_year; const lab=["1월","2월","3월","4월","5월","6월","7월","8월","9월","10월","11월","12월"];
      const ser=(yr,f)=>lab.map((_,i)=>{ const k=\`\${yr}-\${String(i+1).padStart(2,"0")}\`; const mm=metrics(d,k); return mm? f(mm) : null; });
      const salesY=ser(Y,x=>x.sales), salesY0=ser(Y0,x=>x.sales); const hasPrev=salesY0.some(v=>v!==null);
      const c1=chartSvg(lab,[...(hasPrev?[{name:Y0+" 매출",values:salesY0,color:"#bfdbfe"}]:[]),{name:Y+" 매출",values:salesY,color:"#2563eb"},{name:"BEP A′",values:lab.map(()=>d.bep||null),color:"#dc2626",type:"line",dash:true},...(d.bep_b?[{name:"BEP B′",values:lab.map(()=>d.bep_b),color:"#f59e0b",type:"line",dash:true}]:[])],{min:0});
      const c2=chartSvg(lab,[...(hasPrev?[{name:Y0+" 입고",values:ser(Y0,x=>x.m.intake),color:"#bbf7d0"}]:[]),{name:Y+" 입고",values:ser(Y,x=>x.m.intake),color:"#16a34a"}],{min:0,w:480,h:200,fmtY:v=>fmt(Math.round(v))+"대"});
      const c3=chartSvg(lab,[{name:"당일 결제율",values:ser(Y,x=>x.same_day),color:"#2563eb",type:"line"},{name:"월내 수금률",values:ser(Y,x=>x.collect),color:"#16a34a",type:"line"},{name:"공임 비중",values:ser(Y,x=>x.labor),color:"#9333ea",type:"line"},{name:"기준 60%",values:lab.map(()=>0.6),color:"#9ca3af",type:"line",dash:true}],{min:0,max:1,w:480,h:200,fmtY:v=>Math.round(v*100)+"%"});
      const c4=chartSvg(lab,[{name:"대당 매출",values:ser(Y,x=>x.per_car),color:"#0f766e",type:"line"},{name:"기준 60만",values:lab.map(()=>600000),color:"#9ca3af",type:"line",dash:true}],{min:0,w:480,h:200});
      const c5b=chartSvg(lab,[{name:"급여 비중(공급가 대비)",values:ser(Y,x=>x.payroll_share),color:"#7c2d12",type:"line"},{name:"기준 22%",values:lab.map(()=>0.22),color:"#9ca3af",type:"line",dash:true}],{min:0,max:0.5,w:480,h:200,fmtY:v=>Math.round(v*100)+"%"});
      const bal=(d.balances||[]).filter(x=>x[0].startsWith(mk)); const c6= bal.length? chartSvg(bal.map(x=>x[0].slice(8)),[{name:"지출계좌 잔액",values:bal.map(x=>x[1]),color:"#dc2626",type:"line"},{name:"한도 −2,500만",values:bal.map(()=>-25000000),color:"#9ca3af",type:"line",dash:true}],{max:0,w:480,h:200}) : '<div class="c-muted">이 달 지출계좌 잔액 입력 없음 (일일결산 ④)</div>';
      const arS=(d.ar||[]); const c7= arS.length? chartSvg(arS.map(a=>a.as_of.slice(5)),[{name:"미수 합계",values:arS.map(a=>a.total),color:"#2563eb"},{name:"30일 초과",values:arS.map(a=>a.over30),color:"#dc2626"}],{min:0,w:480,h:200}) : '<div class="c-muted">미수금 현황 파일 없음 — 업로드 페이지 「매주」</div>';
      // 연간 비교표
      const rows=lab.map((lb,i)=>{ const k1=\`\${Y}-\${String(i+1).padStart(2,"0")}\`, k0=\`\${Y0}-\${String(i+1).padStart(2,"0")}\`; const a=metrics(d,k1), b=metrics(d,k0); if(!a&&!b) return ""; const yoy=(a&&b&&b.sales)? a.sales/b.sales-1 : null;
        return \`<tr><td>\${lb}</td><td class="c-n">\${b?man(b.sales):"-"}</td><td class="c-n"><b>\${a?man(a.sales):"-"}</b>\${a&&a.m.source==="rollup"?\`<div class="c-muted">일일 \${a.m.rollup_days||a.m.active_days}일</div>\`:""}</td><td class="c-n \${yoy!==null?(yoy>=0?'c-green':'c-red'):''}">\${yoy===null?"-":(yoy>=0?"+":"")+(yoy*100).toFixed(1)+"%"}</td><td class="c-n">\${b?fmt(b.m.intake):"-"}</td><td class="c-n">\${a?fmt(a.m.intake):"-"}</td><td class="c-n">\${a?man(a.per_car):"-"}</td><td class="c-n">\${a?pct(a.labor):"-"}</td><td class="c-n">\${a?pct(a.same_day):"-"}</td><td class="c-n">\${a?pct(a.payroll_share):"-"}</td><td class="c-n">\${a&&a.bep_ratio!==null?Math.round(a.bep_ratio*100)+"%":"-"}</td></tr>\`; }).join("");
      const tot=(yr)=>{ const ms=lab.map((_,i)=>metrics(d,\`\${yr}-\${String(i+1).padStart(2,"0")}\`)).filter(Boolean); return { n:ms.length, sales:ms.reduce((s,x)=>s+(x.sales||0),0), intake:ms.reduce((s,x)=>s+(x.m.intake||0),0) }; }; const t1=tot(Y), t0=tot(Y0);
      // 합계 증감은 두 해 모두 자료가 있는 달끼리만 비교 (1개월 vs 12개월을 비교하면 −90% 같은 엉뚱한 숫자가 나옴)
      const pairs=lab.map((_,i)=>[metrics(d,\`\${Y}-\${String(i+1).padStart(2,"0")}\`),metrics(d,\`\${Y0}-\${String(i+1).padStart(2,"0")}\`)]).filter(([a,b])=>a&&b&&b.sales); const pS1=pairs.reduce((s,[a])=>s+(a.sales||0),0), pS0=pairs.reduce((s,[,b])=>s+(b.sales||0),0); const yoyTot= pairs.length&&pS0? pS1/pS0-1 : null;
      const yearOpts=[Y0,Y,String(+Y+1)].filter((v,i,a)=>a.indexOf(v)===i);
      $("ad-pane").innerHTML=\`
      <div class="c-card" style="padding:10px 16px"><div class="c-top"><div><b>경영 판단</b> · \${esc0(d.branch)} <select id="sc-month" style="width:auto;margin-left:6px">\${months.map(k=>\`<option value="\${k}" \${k===mk?"selected":""}>\${k}</option>\`).join("")}</select> <select id="sc-year" style="width:auto;margin-left:4px">\${yearOpts.map(y=>\`<option value="\${y}" \${y===Y?"selected":""}>\${y}년 비교</option>\`).join("")}</select></div><span class="c-muted">월결산 파일 또는 일일결산 합산 · 금액 VAT 포함(공급가 표기 제외)</span></div></div>
      <div class="c-card"><div class="c-top"><h3 style="margin:0">\${mk} 종합 판정 <span class="c-rate r-\${overall}" style="font-size:15px;padding:4px 14px">\${RL[overall]}</span></h3><span class="c-muted">핵심 9개 지표 — 양호 \${cnt.good} · 관리 \${cnt.watch} · 개선요망 \${cnt.bad}\${cnt.n<9?\` · 자료 없음 \${9-cnt.n}\`:""}</span></div>
        <div class="c-muted" style="margin-top:6px">판정 규칙: 개선요망 2개 이상 → <b>개선요망</b> · 개선요망 1개 또는 관리 3개 이상 → <b>관리</b> · 그 외 → <b>양호</b>. 지표별 기준은 아래 「판단 기준」, 설정 탭에서 조정 가능.</div>
        <div class="c-grid3" style="margin-top:10px">
          \${card("bep", M.bep_ratio!==null?Math.round(M.bep_ratio*100)+"%":"-", \`매출 \${man(M.sales)} / BEP A′ \${man(d.bep)}\${d.bep_b?\` · B′ 기준 \${Math.round(M.sales/d.bep_b*100)}%\`:""}\`)}
          \${card("trend", M.trend!==null?(M.trend>=0?"+":"")+(M.trend*100).toFixed(1)+"%":"-", M.trend_ref?\`\${M.trend_ref} 대비 · 입고 \${M.intake_trend!==null?(M.intake_trend>=0?"+":"")+(M.intake_trend*100).toFixed(1)+"%":"-"}\`:"비교할 이전 자료 없음")}
          \${card("same_day", pct(M.same_day), \`당일결제 \${man(m.paid_same_day)} · 외상수금 \${man(m.ar_collected)}\`)}
          \${card("collect", pct(M.collect), \`수금 합계 \${man(m.receipts_total)} / 매출 \${man(M.sales)}\`)}
          \${card("labor", pct(M.labor), M.labor!==null?\`부품 \${man(m.parts_amt)} · 공임 \${man(m.labor_amt)} (공급가)\`:"월결산 파일이 있어야 계산")}
          \${card("per_car", man(M.per_car), \`출고 \${fmt(m.released)}대 · 입고 \${fmt(m.intake)}대 · 영업일 \${fmt(m.active_days)}일 · 일평균 \${man(M.avg_daily)}\`)}
          \${card("discount", pct(M.discount), \`할인 \${man(m.discount)}\`)}
          \${card("ar", M.ar?pct(M.ar_ratio):"-", M.ar?\`\${M.ar.as_of} 기준 미수 \${man(M.ar.total)} · 30일 초과 \${man(M.ar.over30)}\`:"미수금 현황 파일 없음")}
          \${card("room", M.room!==null?man(M.room):"-", M.room!==null?\`월 최저 잔액 \${man(m.min_balance)} · 말 \${man(m.last_balance)}(\${m.last_balance_d||""})\`:"일일결산 ④ 잔액 입력 없음")}
          \${card("payroll", pct(M.payroll_share), M.pay?\`급여 \${man(M.pay.gross)} · \${M.pay.headcount}명 · 회사부담 추정 \${man(M.pay.employer_est)}\`:"급여대장 없음")}
          \${card("deposit", man(M.deposit_net), \`수령 \${man(m.deposit_in)} · 환불 \${man(m.deposit_refund)}\`)}
          \${card("opm", M.opm!==null?pct(M.opm):"-", M.mt?\`영업이익 A′ \${man(M.mt.op_profit_a)} / B′ \${man(M.mt.op_profit_b)} · 고정비 \${man(M.mt.fixed_cost)}\`:"CFO 월간 리뷰 없음")}
        </div></div>
      <div class="c-card"><h3 style="margin-top:0">월별 매출 vs 손익분기 (\${hasPrev?Y0+"·":""}\${Y})</h3>\${c1}<div class="c-muted">막대가 빨간 점선(BEP A′) 위에 있어야 본전. 주황 점선(B′)은 대표 마진 규칙 기준의 보수적 BEP.</div></div>
      <div class="c-row"><div class="c-card"><h3 style="margin-top:0">입고 대수</h3>\${c2}</div><div class="c-card"><h3 style="margin-top:0">대당 매출</h3>\${c4}</div></div>
      <div class="c-row"><div class="c-card"><h3 style="margin-top:0">수금·공임 비율 (\${Y})</h3>\${c3}</div><div class="c-card"><h3 style="margin-top:0">급여 비중 (\${Y})</h3>\${c5b}</div></div>
      <div class="c-row"><div class="c-card"><h3 style="margin-top:0">지출계좌 잔액 — \${mk}</h3>\${c6}</div><div class="c-card"><h3 style="margin-top:0">미수금 추이 (주간 현황)</h3>\${c7}</div></div>
      <div class="c-card"><h3 style="margin-top:0">연간 비교 — \${Y0} vs \${Y}</h3>\${hasPrev?"":\`<div class="c-warn">\${Y0}년 자료가 없습니다. 업로드 페이지 「월말」에 \${Y0}년 1~12월 프로그램 월결산 파일(조회기간 1일~말일)을 한꺼번에 올리면 이 표와 위 그래프에 전년이 채워집니다.</div>\`}
        <div style="overflow-x:auto"><table><tr><th>월</th><th class="c-n">\${Y0} 매출</th><th class="c-n">\${Y} 매출</th><th class="c-n">증감</th><th class="c-n">\${Y0} 입고</th><th class="c-n">\${Y} 입고</th><th class="c-n">대당</th><th class="c-n">공임비중</th><th class="c-n">당일결제</th><th class="c-n">급여비중</th><th class="c-n">BEP</th></tr>\${rows||'<tr><td colspan="11" class="c-muted">자료 없음</td></tr>'}
        <tr><th>합계</th><th class="c-n">\${t0.n?man(t0.sales):"-"}</th><th class="c-n">\${t1.n?man(t1.sales):"-"}</th><th class="c-n \${yoyTot!==null?(yoyTot>=0?'c-green':'c-red'):''}">\${yoyTot===null?"-":(yoyTot>=0?"+":"")+(yoyTot*100).toFixed(1)+"%"}</th><th class="c-n">\${t0.n?fmt(t0.intake):"-"}</th><th class="c-n">\${t1.n?fmt(t1.intake):"-"}</th><th colspan="5" class="c-muted">\${Y} \${t1.n}개월 · \${Y0} \${t0.n}개월 자료\${yoyTot!==null?\` · 증감은 두 해 모두 있는 \${pairs.length}개월 기준\`:""}</th></tr></table></div></div>
      <div class="c-card"><details><summary><b>판단 기준</b> — 양호 / 관리 / 개선요망 (12개 지표)</summary><div style="overflow-x:auto"><table style="margin-top:8px"><tr><th style="min-width:150px">지표 · 기준</th><th>왜 이 기준인가</th></tr>\${Object.entries(R).map(([k,r])=>\`<tr><td><b>\${esc0(r.label)}</b>\${CORE.includes(k)?' <span class="c-muted">(핵심)</span>':''}<div class="c-muted" style="margin-top:3px">\${thr(r)}</div></td><td class="c-muted">\${esc0(r.why)}</td></tr>\`).join("")}</table></div><div class="c-muted" style="margin-top:6px">기준값 변경: 설정 탭 「경영 판단 기준」. 금액은 VAT 포함, 비율은 표기된 기준(공급가 등)을 따름. BEP A′ \${man(d.bep)} / B′ \${man(d.bep_b)} (설정 탭).</div></details></div>\`;
      $("sc-month").onchange=()=>{ SC_MONTH=$("sc-month").value; show("score"); }; $("sc-year").onchange=()=>{ SC_YEAR=$("sc-year").value; SC_MONTH=null; show("score"); };
    }
    async function status(){
      const d=await dash(); const today=new Date(); const thisMon=mondayOf(today);
      let bdays=0; for(let x=new Date(+d.ym.slice(0,4), +d.ym.slice(5,7)-1, 1); x<=today; x.setDate(x.getDate()+1)) if(x.getDay()!==0) bdays++;
      const brs = BR() ? [BR()] : (d.branches||[]).filter(b=>b.active).map(b=>b.name);
      const ms = await Promise.all(brs.map(b=>api({action:"month_status", branch:b, month:d.prev}).catch(()=>({items:[],package_files:[]}))));
      const cls=ok=>ok?"c-green":"c-red";
      const rows = brs.map((b,i)=>{
        const daily=(d.daily||[]).filter(r=>r.branch===b), lastD=daily.slice(-1)[0];
        const wk=(d.weekly||[]).find(w=>w.branch===b); const arB=(d.ar||[]).find(a=>a.branch===b); const prevMon=(()=>{ const x=new Date(thisMon+"T00:00:00"); x.setDate(x.getDate()-7); return ymdL(x); })(); const wkFiles=(d.latest||[]).filter(u=>u.branch===b&&((["ar","bank","card"].includes(u.report_code)&&u.period_key===thisMon)||(u.report_code==="wclose"&&(u.period_key===thisMon||u.period_key===prevMon)))); const weeklyOk=(wk&&wk.week_start===thisMon)||wkFiles.length>0;
        const done=(ms[i].items||[]).filter(x=>(x.submitted||"").startsWith("✓")).length;
        const lastBy=code=>{ const u=(d.latest||[]).find(x=>x.branch===b&&x.report_code===code); return u?\`\${u.actor_name||""} \${dt(u.uploaded_at)}\`:"-"; };
        return \`<tr><td><b>\${b}</b></td>
          <td class="\${cls(daily.length>=bdays-1)}">\${daily.length} / \${bdays}일<div class="c-muted">마지막 \${lastD?lastD.d.slice(5):"-"} · \${lastBy("daily")}</div></td>
          <td class="\${cls(weeklyOk)}">\${weeklyOk?\`이번 주 \${wkFiles.length}개 파일\`:"미제출"}<div class="c-muted">미수금 \${arB?arB.as_of+" "+man(arB.total):"-"} · \${lastBy("ar")}</div></td>
          <td class="\${cls(done>=15)}">\${done} / 15<div class="c-muted">원본 파일 \${(ms[i].package_files||[]).length}개 · \${lastBy("monthly")}</div></td>
          <td class="\${lastD&&lastD.expense_acct_balance<-20000000?'c-red':''}">\${lastD?man(lastD.expense_acct_balance):"-"}<div class="c-muted">\${wk?\`2주 여유 <span class="\${wk.headroom_2w<0?'c-red':'c-green'}">\${man(wk.headroom_2w)}</span>\`:""}</div></td></tr>\`; }).join("");
      // 경영 상태 (이달 누계) — 일간 입력 합산, BEP 진행률, 예상 월매출, 확인 대기
      const D=d.daily||[]; const sum=k=>D.reduce((s,r)=>s+(r[k]||0),0); const salesMtd=sum("sales"), recMtd=sum("receipt_total");
      const recDays=new Set(D.filter(r=>(r.sales||0)>0||(r.intake||0)>0).map(r=>r.d)).size;
      const Y=+d.ym.slice(0,4), M=+d.ym.slice(5,7); const dim=new Date(Y,M,0).getDate(); const tdy=d.today||ymdL(today); const lastDay=tdy.slice(0,7)===d.ym?+tdy.slice(8,10):dim;
      let bdAll=0, bdPast=0; for(let i=1;i<=dim;i++){ const w=new Date(Y,M-1,i).getDay(); if(w!==0){ bdAll++; if(i<=lastDay) bdPast++; } }
      const avg=recDays?salesMtd/recDays:0; const proj=Math.round(avg*bdAll); const bep=d.bep||0; const prog=bep?salesMtd/bep:null; const pace=bdAll?bdPast/bdAll:0;
      const ents=d.entries||[]; const fixes=ents.filter(e=>e.status==="fix"); const waiting=ents.filter(e=>e.status==="submitted").length;
      const lastBal=[...D].reverse().find(r=>r.expense_acct_balance!==null&&r.expense_acct_balance!==undefined);
      const wkChk=(d.checks||[]).find(c=>c.period_type==="week"&&c.period_key===thisMon); const moChk=(d.checks||[]).find(c=>c.period_type==="month"&&c.period_key===d.prev);
      const arL=(d.ar||[])[0]||null, payL=(d.payroll||[])[0]||null, wcL=(d.wclose||[])[0]||null;
      $("ad-pane").innerHTML=\`
      <div class="c-card"><h3 style="margin-top:0">경영 상태 — \${d.ym} 누계 (일일결산 합산\${BR()?" · "+BR():" · 전체 지점"})</h3><div class="c-kpi">
        <div>매출 누계 (VAT 포함)<b>\${man(salesMtd)}</b><span class="c-sub">\${recDays}일 기록 · 일평균 \${man(avg)}</span></div>
        <div>BEP 진행률<b class="\${prog===null?'':(prog>=pace?'c-green':'c-red')}">\${prog===null?"-":Math.round(prog*100)+"%"}</b><span class="c-sub">BEP \${man(bep)} · 영업일 경과 \${Math.round(pace*100)}% (\${bdPast}/\${bdAll}일)</span></div>
        <div>이 추세의 월매출<b class="\${bep&&proj<bep?'c-red':'c-green'}">\${man(proj)}</b><span class="c-sub">일평균 × 영업일 \${bdAll}일 (일요일 제외)</span></div>
        <div>입금 누계<b>\${man(recMtd)}</b><span class="c-sub">당일결제+외상수금+선입금−환불</span></div>
        <div>지출계좌 잔액<b class="\${lastBal&&lastBal.expense_acct_balance<-20000000?'c-red':''}">\${lastBal?man(lastBal.expense_acct_balance):"-"}</b><span class="c-sub">\${lastBal?lastBal.d:"입력 없음"} · 한도 −2,500만</span></div>
        <div>확인 대기 / 수정 요청<b class="\${fixes.length?'c-red':''}">\${waiting} / \${fixes.length}</b><span class="c-sub">일일결산 항목 (이달) · 「일일 확인」 탭</span></div>
        <div>이번 주 확인<b class="\${wkChk?(wkChk.status==='ok'?'c-green':'c-red'):''}">\${wkChk?(wkChk.status==="ok"?"완료":"보완 요청"):"미확인"}</b><span class="c-sub">주 시작 \${thisMon}</span></div>
        <div>월말 확인 (\${d.prev})<b class="\${moChk?(moChk.status==='ok'?'c-green':'c-red'):''}">\${moChk?(moChk.status==="ok"?"완료":"보완 요청"):"미확인"}</b><span class="c-sub">체크리스트·리뷰 후 「일일 확인」 탭에서</span></div>
        <div>미수금 (주간 현황)<b class="\${arL&&(arL.over30||0)>0?'c-red':''}">\${arL?man(arL.total):"-"}</b><span class="c-sub">\${arL?\`\${arL.as_of} · 7일 초과 \${man(arL.over7)} · 30일 초과 \${man(arL.over30)}\`:"미수금 현황 파일 없음"}</span></div>
        <div>인건비 (\${payL?payL.month_key:"-"})<b>\${payL?man(payL.gross):"-"}</b><span class="c-sub">\${payL?\`\${payL.headcount}명 · 실지급 \${man(payL.net)} · 회사부담 추정 \${man(payL.employer_est)}\`:"급여대장 없음"}</span></div>
        <div>주간 대사 (최근)<b class="\${wcL?(((wcL.sales||0)-((wcL.recon||{}).sales_daily||0))?'c-red':'c-green'):''}">\${wcL?(((wcL.sales||0)-((wcL.recon||{}).sales_daily||0))?"매출 차이 "+man((wcL.sales||0)-((wcL.recon||{}).sales_daily||0)):"매출 일치"):"-"}</b><span class="c-sub">\${wcL?\`\${(wcL.period_from||"").slice(5)}~\${(wcL.period_to||"").slice(5)} · 매입 보정 \${(wcL.recon||{}).adjusted_days||0}일\${((wcL.recon||{}).missing_days||[]).length?\` · 미입력 \${(wcL.recon||{}).missing_days.length}일\`:""}\`:"주간 결산 파일 없음 — 「매주」에 업로드"}</span></div></div>
        \${fixes.length?\`<div class="c-warn"><b>수정 요청 중 \${fixes.length}건</b> — \${fixes.slice(0,6).map(f=>\`\${f.d.slice(5)} \${f.group_code}\${f.review_note?"("+esc0(f.review_note).slice(0,30)+")":""}\`).join(" · ")}\${fixes.length>6?" …":""}</div>\`:""}</div>
      <div class="c-card"><h3 style="margin-top:0">제출 현황 — 이번 달 \${d.ym} · 월간은 \${d.prev}분</h3>
        <table><tr><th>지점</th><th>\${PILL.daily}일간 마감</th><th>\${PILL.weekly}주간 자료(미수·통장·카드)</th><th>\${PILL.monthly}월간 결산(체크리스트 15)</th><th>지출계좌 잔액 / 2주 여유</th></tr>\${rows||'<tr><td colspan="5" class="c-muted">지점 없음</td></tr>'}</table>
        <div class="c-muted" style="margin-top:6px">일간 기준 \${bdays}일 = 이달 1일~오늘 중 일요일 제외. 주간은 매주 월요일 12시, 월간은 다음 달 1~5일.</div></div>
      <div class="c-card"><h3 style="margin-top:0">최근 업로드</h3><table><tr><th>일시</th><th>지점</th><th>구분</th><th>기간</th><th>작성자</th><th>파일</th><th>상태</th></tr>
      \${(d.latest||[]).map(u=>\`<tr><td>\${dt(u.uploaded_at)}</td><td>\${u.branch||""}</td><td>\${lab2(u.report_code)}</td><td>\${u.period_key}</td><td>\${u.actor_name||""}</td><td>\${u.file_name}</td><td><span class="c-badge b-\${u.status}">\${ST[u.status]||u.status}</span></td></tr>\`).join("")||'<tr><td colspan="7" class="c-muted">없음</td></tr>'}</table></div>\`;
    }
    async function review(){
      const {uploads}=await api({action:"list_uploads"}); const ups=uploads.filter(u=>["uploaded","parsed","error"].includes(u.status));
      $("ad-pane").innerHTML=\`<div class="c-card"><h3 style="margin-top:0">검토 대기 \${ups.length}건 \${BR()?\`· \${BR()}\`:"· 전체 지점"}</h3><table id="rv-t"><tr><th>일시</th><th>지점</th><th>구분</th><th>기간</th><th>작성자</th><th>파일</th><th>상태</th><th>경고</th></tr>
        \${ups.map(u=>\`<tr class="c-click" data-id="\${u.id}"><td>\${dt(u.uploaded_at)}</td><td>\${u.branch||""}</td><td>\${lab2(u.report_code)}</td><td>\${u.period_key}</td><td>\${u.actor_name||""}</td><td>\${u.file_name}</td><td><span class="c-badge b-\${u.status}">\${ST[u.status]}</span></td><td>\${(u.parse_summary?.warnings||[]).length||(u.parse_error?"오류":"")}</td></tr>\`).join("")||'<tr><td colspan="8" class="c-muted">대기 건 없음</td></tr>'}</table></div><div id="rv-detail"></div>\`;
      $("rv-t").addEventListener("click", e=>{ const tr=e.target.closest("tr[data-id]"); if(!tr) return; [...$("rv-t").querySelectorAll("tr")].forEach(x=>x.classList.remove("c-sel")); tr.classList.add("c-sel"); detail(ups.find(u=>u.id==tr.dataset.id)); });
    }
    function summaryTable(u){ const s=u.parse_summary||{}; const skip=new Set(["warnings","errors","type"]);
      const rows=Object.entries(s).filter(([k])=>!skip.has(k)).map(([k,v])=>\`<tr><th>\${k}</th><td class="c-n">\${typeof v==="number"?((k.includes("rate")||k.includes("share"))?pct(v):fmt(v)):(v??"-")}</td></tr>\`).join(""); return rows?\`<table>\${rows}</table>\`:'<span class="c-muted">요약 없음</span>'; }
    function detail(u){
      const w=(u.parse_summary?.warnings||[]), e=(u.parse_summary?.errors||[]);
      $("rv-detail").innerHTML=\`<div class="c-card"><div class="c-top"><h3 style="margin:0">\${u.branch||""} · \${lab(u.report_code)} · \${u.period_key} · \${u.file_name}</h3><div><button class="btn-s" id="rv-dl">원본 다운로드</button> <button class="btn-s" id="rv-re">다시 검증</button> <button class="btn-s" id="rv-del" style="color:#b91c1c">삭제</button></div></div>
        <div class="c-muted">업로드 \${dt(u.uploaded_at)} · 작성자 \${u.actor_name||""} · 메모: \${u.memo||"-"}</div>
        <div class="c-row" style="margin-top:10px"><div>\${summaryTable(u)}</div><div>\${w.length?\`<div class="c-warn"><b>확인 필요 \${w.length}건</b><br>\${w.map(x=>"· "+x).join("<br>")}</div>\`:'<div class="c-ok">경고 없음</div>'}\${(e.length||u.parse_error)?\`<div class="c-err"><b>오류</b><br>\${(e.length?e:[u.parse_error]).map(x=>"· "+x).join("<br>")}</div>\`:""}</div></div>
        <label>검토 메모 (작성자에게 표시)</label><textarea id="rv-note" rows="2" style="width:100%">\${u.review_note||""}</textarea>
        <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn-g" id="rv-ok">승인</button><button class="btn-r" id="rv-no">반려 (재업로드 요청)</button><span id="rv-msg" class="c-muted"></span></div></div>\`;
      $("rv-dl").onclick=async()=>{ try{ const r=await api({action:"signed_url", path:u.file_path}); window.open(r.url,"_blank"); }catch(err){ $("rv-msg").textContent=err.message; } };
      $("rv-re").onclick=async()=>{ try{ $("rv-msg").textContent="검증 중…"; await api({action:"parse", upload_id:u.id}); $("rv-msg").textContent="다시 검증됨"; review(); }catch(err){ $("rv-msg").textContent=err.message; } };
      $("rv-del").onclick=async()=>{ if(!confirm(\`\${u.file_name} 업로드 기록과 파일을 삭제할까요? (파싱된 숫자는 유지)\`)) return; try{ await api({action:"delete_upload", upload_id:u.id}); $("rv-detail").innerHTML=""; review(); }catch(err){ $("rv-msg").textContent=err.message; } };
      const act=async status=>{ try{ await api({action:"review", upload_id:u.id, status, note:$("rv-note").value.trim()||null}); $("rv-msg").textContent="처리됨"; review(); }catch(err){ $("rv-msg").textContent=err.message; } };
      $("rv-ok").onclick=()=>act("approved"); $("rv-no").onclick=()=>act("rejected");
    }
    let KPI_MONTH = null;   // null = 이번 달 (서버 한국 시간 기준)
    async function kpi(){
      const d=await api({action:"dashboard", month:KPI_MONTH}); DASH=d; const wk=d.weekly||[], w=wk[0], D=d.daily||[]; const multi=!BR()&&BRANCHES.length>1;
      const sum=k=>D.reduce((s,r)=>s+(r[k]||0),0); const days=new Set(D.filter(r=>(r.sales||0)>0||(r.intake||0)>0).map(r=>r.d)).size;
      const sales=sum("sales"), rel=sum("released"), paid=sum("paid_same_day"), tot=sum("receipt_total"), card=sum("card"), disc=sum("discount");
      const bals=D.map(r=>r.expense_acct_balance).filter(v=>v!==null);
      // 일별 매출(지점 합산) 막대
      const byDay={}; D.forEach(r=>{ byDay[r.d]=(byDay[r.d]||0)+(r.sales||0); }); const days_=Object.keys(byDay).sort();
      const maxS=Math.max(1,...days_.map(k=>byDay[k])); const W=Math.max(300, days_.length*22);
      const bars=days_.map((k,i)=>{const h=Math.round(byDay[k]/maxS*90); return \`<rect x="\${i*22+2}" y="\${100-h}" width="16" height="\${h}" fill="\${byDay[k]>=4500000?'#2563eb':'#93c5fd'}"></rect><text x="\${i*22+10}" y="112" font-size="8" text-anchor="middle" fill="#6b7280">\${k.slice(8)}</text>\`;}).join("");
      $("ad-pane").innerHTML=\`
      <div class="c-card" style="padding:10px 16px"><div class="c-top"><div><b>보는 달</b> <input type="month" id="kpi-month" value="\${d.ym}" style="margin-left:6px"> <button class="btn-s" id="kpi-now" style="margin-left:4px">이번 달</button></div><span class="c-muted">일간·체크리스트는 선택한 달, 현금(주간현금)은 최근 26건</span></div></div>
      \${multi?'<div class="c-warn">전체 지점 보기: 일간 KPI는 지점 합산, 현금 KPI는 가장 최근 주간현금 1건만 표시합니다. 지점별로 보려면 위의 지점을 선택하세요.</div>':""}
      <div class="c-card"><h3 style="margin-top:0">현금 (최근 주간현금 \${w?w.week_start+" · "+(w.branch||""):"없음"})</h3>\${w?\`<div class="c-kpi">
        <div>가용 현금 합계<b>\${man(w.bal_total)}</b><span class="c-sub">하나입금 \${man(w.bal_hana_in)} · 국민 \${man(w.bal_kb)} · 지출 \${man(w.bal_hana_out)} · 카카오 \${man(w.bal_kakao)} · 우체국 \${man(w.bal_post)} · 세금준비 \${man(w.bal_tax_reserve)}</span></div>
        <div>2주 지급 예정<b>\${man(w.pay_total)}</b><span class="c-sub">급여 \${man(w.pay_salary)} · 카드 \${man((w.pay_card_hana||0)+(w.pay_card_lotte||0)+(w.pay_card_shinhan||0)+(w.pay_card_other||0))} · 거래처 \${man(w.pay_vendors)}</span></div>
        <div>2주 여유<b class="\${w.headroom_2w<0?'c-red':'c-green'}">\${man(w.headroom_2w)}</b><span class="c-sub">예상 수금 \${man(w.expected_receipts)} 포함</span></div>
        <div>한도 여분<b class="\${w.limit_room<5000000?'c-red':''}">\${man(w.limit_room)}</b><span class="c-sub">한도 −2,500만 기준</span></div>
        <div>미수금<b>\${man(w.ar_balance)}</b><span class="c-sub">7일 초과 <span class="\${(w.ar_over7||0)>=5000000?'c-red':''}">\${man(w.ar_over7)}</span></span></div>
        <div>선입금 / 미지급<b>\${man(w.deposit_balance)} / \${man(w.ap_unpaid)}</b><span class="c-sub">재고 추정 \${man(w.inventory_est)}</span></div></div>
        \${w.memo?\`<div class="c-muted" style="margin-top:8px">메모: \${w.memo}</div>\`:""}
        <h3>추이 (최근 26건)</h3><table><tr><th>기준주</th><th>지점</th><th class="c-n">가용 현금</th><th class="c-n">지급 예정</th><th class="c-n">예상 수금</th><th class="c-n">2주 여유</th><th class="c-n">한도 여분</th><th class="c-n">7일 초과 미수</th></tr>
        \${wk.map(x=>\`<tr><td>\${x.week_start}</td><td>\${x.branch||""}</td><td class="c-n">\${man(x.bal_total)}</td><td class="c-n">\${man(x.pay_total)}</td><td class="c-n">\${man(x.expected_receipts)}</td><td class="c-n \${x.headroom_2w<0?'c-red':''}">\${man(x.headroom_2w)}</td><td class="c-n">\${man(x.limit_room)}</td><td class="c-n">\${man(x.ar_over7)}</td></tr>\`).join("")}</table>\`:'<span class="c-muted">주간현금 데이터 없음</span>'}</div>
      <div class="c-card"><h3 style="margin-top:0">일간 (\${d.ym}, \${days}일 기록\${BR()?" · "+BR():" · 전체 지점 합산"})</h3><div class="c-kpi">
        <div>매출 누계<b>\${man(sales)}</b><span class="c-sub">일평균 \${man(days?sales/days:null)}</span></div><div>출고 / 대당<b>\${fmt(rel)} / \${man(rel?sales/rel:null)}</b></div>
        <div>당일결제율<b>\${pct(sales?paid/sales:null)}</b></div><div>카드 비중<b>\${pct(tot?card/tot:null)}</b></div><div>할인율<b>\${pct(sales?disc/sales:null)}</b></div>
        <div>지출계좌 최저<b class="\${bals.length&&Math.min(...bals)<-20000000?'c-red':''}">\${man(bals.length?Math.min(...bals):null)}</b></div>
        <div>선입금 순증<b>\${man(sum("deposit_in")-sum("deposit_refund"))}</b></div><div>A/S·재작업 / 외주<b>\${fmt(sum("as_rework"))} / \${fmt(sum("outsourcing"))}</b></div></div>
        \${days_.length?\`<svg viewBox="0 0 \${W} 116" width="100%" style="max-height:140px;margin-top:8px">\${bars}</svg>\`:""}
        <details><summary class="c-muted">일별 표</summary><div style="overflow-x:auto"><table><tr><th>일</th><th>지점</th><th class="c-n">입고</th><th class="c-n">출고</th><th class="c-n">매출</th><th class="c-n">당일결제</th><th class="c-n">외상수금</th><th class="c-n">선입금 환불</th><th class="c-n">할인</th><th class="c-n">입금합계</th><th class="c-n">현금</th><th class="c-n">카드</th><th class="c-n">이체</th><th class="c-n">지출계좌</th><th class="c-n">매입요청</th><th>특이</th></tr>
        \${D.map(r=>\`<tr><td>\${r.d.slice(5)}</td><td>\${r.branch||""}</td><td class="c-n">\${fmt(r.intake)}</td><td class="c-n">\${fmt(r.released)}</td><td class="c-n">\${fmt(r.sales)}</td><td class="c-n">\${fmt(r.paid_same_day)}</td><td class="c-n">\${fmt(r.ar_collected)}</td><td class="c-n">\${fmt(r.deposit_refund)}</td><td class="c-n">\${fmt(r.discount)}</td><td class="c-n">\${fmt(r.receipt_total)}</td><td class="c-n">\${fmt(r.cash)}</td><td class="c-n">\${fmt(r.card)}</td><td class="c-n">\${fmt(r.transfer)}</td><td class="c-n \${(r.expense_acct_balance??0)<-20000000?'c-red':''}">\${fmt(r.expense_acct_balance)}</td><td class="c-n">\${fmt(r.purchase_requests)}</td><td style="min-width:160px">\${r.note||""}</td></tr>\`).join("")}</table></div></details></div>
      <div class="c-card"><h3 style="margin-top:0">주간 대사 — 프로그램 주간 결산 파일 ↔ 일일결산\${BR()?" · "+BR():""}</h3>\${(d.wclose||[]).length?\`<div style="overflow-x:auto"><table><tr><th>주 (파일 기간)</th><th>지점</th><th class="c-n">매출 파일</th><th class="c-n">일일 합</th><th class="c-n">차이</th><th class="c-n">입고 파일/일일</th><th class="c-n">입금 파일/일일</th><th class="c-n">매입 파일</th><th class="c-n">매입 일일(보정 전)</th><th>보정</th><th>업로드</th></tr>\${d.wclose.map((w,i)=>{ const r=w.recon||{}; const sd=(w.sales||0)-(r.sales_daily||0); const pd=(w.purchase_amount||0)-(r.purchase_daily||0); return \`<tr><td style="white-space:nowrap">\${w.week_start}<div class="c-muted">\${(w.period_from||"").slice(5)}~\${(w.period_to||"").slice(5)} · 거래일 \${w.active_days??"-"}</div></td><td>\${w.branch||""}</td><td class="c-n">\${fmt(w.sales)}</td><td class="c-n">\${fmt(r.sales_daily)}</td><td class="c-n \${sd?'c-red':'c-green'}">\${sd?((sd>0?"+":"")+fmt(sd)):"일치"}</td><td class="c-n">\${w.intake??"-"} / \${r.intake_daily??"-"}</td><td class="c-n">\${fmt(w.receipts_total)} / \${fmt(r.receipts_daily)}</td><td class="c-n">\${fmt(w.purchase_amount)} <span class="c-muted">\${w.purchase_lines??"-"}건</span></td><td class="c-n \${pd?'c-red':''}">\${fmt(r.purchase_daily)} <span class="c-muted">\${r.purchase_lines_daily??"-"}건</span></td><td style="white-space:nowrap">\${r.adjusted_days||0}일 보정\${r.created_days?\` · \${r.created_days}일 생성\`:""}\${(r.missing_days||[]).length?\`<div class="c-red">미입력 \${r.missing_days.map(x=>x.slice(5)).join(", ")}</div>\`:""} <button class="btn-s" data-wk="\${i}">내역</button></td><td class="c-muted" style="white-space:nowrap">\${dt(w.updated_at)}</td></tr>\`; }).join("")}</table></div><div id="wk-detail"></div><div class="c-muted" style="margin-top:6px">주간 파일의 날짜별 매입·입금·출금이 일일결산 값을 덮어씁니다(보정 전 값은 보관). 매출·입고는 날짜별로 풀 수 없어 주 합계만 비교 — 차이가 있으면 미입력 날이거나 일일결산 뒤에 전표가 수정된 것.</div>\`:'<span class="c-muted">아직 없음 — 업로드 페이지 「매주」에 프로그램 주간 결산 파일(조회기간 월~일)을 올리면 표시됩니다.</span>'}</div>
      <div class="c-card"><h3 style="margin-top:0">미수금 추이 (주간 현황 파일\${BR()?" · "+BR():""})</h3>\${(d.ar||[]).length?\`<table><tr><th>기준일</th><th>지점</th><th class="c-n">미수 합계</th><th class="c-n">건수</th><th class="c-n">거래처</th><th class="c-n">7일 초과</th><th class="c-n">30일 초과</th><th class="c-n">60일 초과</th><th>상위 거래처</th><th></th></tr>\${d.ar.map(a=>\`<tr><td>\${a.as_of}</td><td>\${a.branch||""}</td><td class="c-n">\${fmt(a.total)}</td><td class="c-n">\${fmt(a.count)}</td><td class="c-n">\${fmt(a.debtors)}</td><td class="c-n">\${fmt(a.over7)}</td><td class="c-n \${(a.over30||0)>0?'c-red':''}">\${fmt(a.over30)}</td><td class="c-n \${(a.over60||0)>0?'c-red':''}">\${fmt(a.over60)}</td><td class="c-muted">\${(a.top||[]).slice(0,3).map(t=>\`\${esc0(t.debtor)} \${man(t.unpaid)}\`).join(" · ")}</td><td><button class="btn-s" data-ar="\${a.as_of}" data-br="\${esc0(a.branch||"")}">전표</button></td></tr>\`).join("")}</table><div id="ar-detail"></div>\`:'<span class="c-muted">아직 없음 — 업로드 페이지 「매주」에 미수금 현황 파일을 올리면 표시됩니다.</span>'}</div>
      <div class="c-card"><h3 style="margin-top:0">인건비 (급여대장 합계\${BR()?" · "+BR():""})</h3>\${(d.payroll||[]).length?\`<table><tr><th>월</th><th>지점</th><th class="c-n">인원</th><th class="c-n">지급총액</th><th class="c-n">기본급</th><th class="c-n">수당</th><th class="c-n">식대·차량</th><th class="c-n">공제</th><th class="c-n">실지급</th><th class="c-n">회사부담 4대보험(추정)</th><th class="c-n">인건비 총액(추정)</th></tr>\${d.payroll.map(p=>\`<tr><td>\${p.month_key}</td><td>\${p.branch||""}</td><td class="c-n">\${fmt(p.headcount)}</td><td class="c-n">\${fmt(p.gross)}</td><td class="c-n">\${fmt(p.base)}</td><td class="c-n">\${fmt(p.overtime)}</td><td class="c-n">\${fmt((p.meal||0)+(p.car||0))}</td><td class="c-n">\${fmt(p.deductions)}</td><td class="c-n">\${fmt(p.net)}</td><td class="c-n">\${fmt(p.employer_est)}</td><td class="c-n"><b>\${fmt((p.gross||0)+(p.employer_est||0))}</b></td></tr>\`).join("")}</table><div class="c-muted" style="margin-top:6px">개인별 급여·주민번호는 저장하지 않습니다(합계만). 회사부담 4대보험은 추정치(국민·건강·장기요양 = 직원 부담분, 고용 1.15%, 산재 1.0%).</div>\`:'<span class="c-muted">아직 없음 — 업로드 페이지 「월말」에 급여대장을 올리면 표시됩니다.</span>'}</div>
      <div class="c-card"><h3 style="margin-top:0">월간 체크리스트 (\${d.prev}\${BR()?" · "+BR():""})</h3>\${(d.items||[]).length?\`<table><tr><th>No</th>\${multi?"<th>지점</th>":""}<th>자료</th><th>제출</th><th>비고</th></tr>\${d.items.map(i=>\`<tr><td>\${i.item_no}</td>\${multi?\`<td>\${i.branch||""}</td>\`:""}<td>\${i.item_name||""}</td><td>\${(i.submitted||"").startsWith("✓")?'<span class="c-green">'+i.submitted+'</span>':(i.submitted==="해당없음"?'<span class="c-muted">해당없음</span>':'<span class="c-red">미제출</span>')}</td><td>\${i.note||""}</td></tr>\`).join("")}</table>\`:'<span class="c-muted">아직 없음</span>'}
        <h3>변경사항 (최근)</h3>\${(d.changes||[]).length?\`<table><tr><th>날짜</th><th>지점</th><th>구분</th><th>내용</th><th class="c-n">월 금액</th><th>시작월</th><th>손익 영향</th><th>기록</th></tr>\${d.changes.map(c=>\`<tr><td>\${c.d||""}</td><td>\${c.branch||""}</td><td>\${c.category||""}</td><td>\${c.content||""}</td><td class="c-n">\${fmt(c.amount)}</td><td>\${c.start_month||""}</td><td>\${c.pnl_effect||""}</td><td class="c-muted">\${c.recorded_by||""}</td></tr>\`).join("")}</table>\`:'<span class="c-muted">없음</span>'}</div>\`;
      $("ad-pane").querySelectorAll("button[data-ar]").forEach(b=>b.onclick=async()=>{ try{ const r=await api({action:"ar_items", branch:b.dataset.br||undefined, as_of:b.dataset.ar}); $("ar-detail").innerHTML=\`<h3 style="font-size:14px">\${r.as_of} 미결제 전표 \${r.items.length}건 <span class="c-muted">(개인명은 첫 글자, 차량번호는 뒤 2자리 가림)</span></h3><table><tr><th>거래처</th><th>차량</th><th>매출일</th><th class="c-n">경과일</th><th class="c-n">매출액</th><th class="c-n">미결제</th></tr>\${r.items.map(x=>\`<tr><td>\${esc0(x.debtor)}</td><td>\${esc0(x.plate)}</td><td>\${x.invoice_date||""}</td><td class="c-n \${(x.days||0)>30?'c-red':''}">\${fmt(x.days)}</td><td class="c-n">\${fmt(x.amount)}</td><td class="c-n">\${fmt(x.unpaid)}</td></tr>\`).join("")}</table>\`; }catch(e){ $("ar-detail").innerHTML=\`<div class="c-err">\${e.message}</div>\`; } });
      const FL={purchase_amount:"매입액",purchase_requests:"매입 건수",program_outflow:"프로그램 출금",paid_same_day:"당일결제",ar_collected:"외상수금",deposit_in:"선입금",deposit_refund:"선입금 환불",cash:"현금",card:"카드",transfer:"이체",receipt_total:"입금합계"};
      $("ad-pane").querySelectorAll("button[data-wk]").forEach(b=>b.onclick=()=>{ const w=d.wclose[+b.dataset.wk]; const r=w.recon||{}; const rows=(r.by_day||[]).map(x=>{ const ks=Object.keys(x.diffs||{}); return ks.length?\`<tr><td style="white-space:nowrap">\${x.d.slice(5)}\${x.created?' <span class="c-badge b-submitted">생성</span>':""}</td><td>\${ks.map(k=>\`\${FL[k]||k}: \${fmt(x.diffs[k][0])} → <b>\${fmt(x.diffs[k][1])}</b>\`).join("<br>")}</td></tr>\`:""; }).join("");
        $("wk-detail").innerHTML=\`<h3 style="font-size:14px">\${w.week_start} 주 보정 내역 <span class="c-muted">(일일결산 값 → 주간 파일 값)</span></h3>\${rows?\`<table><tr><th>날짜</th><th>바뀐 항목</th></tr>\${rows}</table>\`:'<span class="c-muted">바뀐 값 없음 — 일일결산과 주간 파일이 일치</span>'}\${(w.notes||[]).length?\`<div class="c-warn" style="margin-top:8px">\${w.notes.map(n=>"· "+esc0(n)).join("<br>")}</div>\`:""}\`; });
      $("kpi-month").onchange=()=>{ KPI_MONTH=$("kpi-month").value||null; show("kpi"); };
      $("kpi-now").onclick=()=>{ KPI_MONTH=null; show("kpi"); };
    }
    // ---------- 월간 리뷰 (CFO 작성: 핵심 숫자·손익·고정비·현금·평가·과제)
    let MR_SEL = null;   // "지점|YYYY-MM"
    const esc = s => String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;");
    async function monthly(){
      const {reviews} = await api({action:"monthly_kpi_list"}); const list = reviews||[];
      if(!list.length){ $("ad-pane").innerHTML='<div class="c-card"><h3 style="margin-top:0">월간 리뷰</h3><div class="c-muted">아직 작성된 월간 리뷰가 없습니다. 월간 결산 자료가 올라오면 CFO가 작성해 여기에 표시됩니다.</div></div>'; return; }
      if(!MR_SEL || !list.some(r=>\`\${r.branch}|\${r.month_key}\`===MR_SEL)) MR_SEL=\`\${list[0].branch}|\${list[0].month_key}\`;
      const [br, mo] = MR_SEL.split("|");
      const {review} = await api({action:"monthly_kpi", branch:br, month:mo});
      const opts = list.map(r=>\`<option value="\${r.branch}|\${r.month_key}" \${\`\${r.branch}|\${r.month_key}\`===MR_SEL?"selected":""}>\${r.month_key} · \${r.branch}\${r.version?" · "+r.version:""}</option>\`).join("");
      const data = (review&&review.data)||{}; const tone = t => t==="good"?"c-green":t==="warn"?"c-red":"";
      const tiles = (data.headline||[]).map(h=>\`<div>\${esc(h.label)}<b class="\${tone(h.tone)}">\${esc(h.value)}</b><span class="c-sub">\${esc(h.sub||"")}</span></div>\`).join("");
      const sec = s => {
        let body="";
        if(s.type==="table"){ const cols=s.columns||[]; const textCol=new Set(["비고","근거","담당","상태","과제","역할","판정","내용","항목","영역","작업자","매입처","계좌","#"]);
          body=\`<div style="overflow-x:auto"><table><tr>\${cols.map(c=>\`<th>\${esc(c)}</th>\`).join("")}</tr>\${(s.rows||[]).map(r=>\`<tr>\${r.map((c,i)=>\`<td class="\${i>0&&!textCol.has(cols[i])&&/^[−\\-]?[\\d,\\.]+/.test(String(c))?'c-n':''}">\${esc(c)}</td>\`).join("")}</tr>\`).join("")}</table></div>\`; }
        else if(s.type==="list") body=\`<ul style="margin:0 0 0 18px;padding:0">\${(s.items||[]).map(i=>\`<li>\${esc(i)}</li>\`).join("")}</ul>\`;
        else body=\`<p style="margin:0">\${esc(s.text||"")}</p>\`;
        return \`<div class="c-card"><h3 style="margin-top:0">\${esc(s.title)}</h3>\${body}\${s.note?\`<div class="c-muted" style="margin-top:8px">\${esc(s.note)}</div>\`:""}</div>\`; };
      $("ad-pane").innerHTML=\`
      <div class="c-card" style="padding:10px 16px"><div class="c-top"><div><b>월간 리뷰</b> <select id="mr-sel" style="margin-left:6px">\${opts}</select></div><button class="btn-s" id="mr-print">인쇄</button></div></div>
      \${review?\`<div class="c-card"><h3 style="margin-top:0;font-size:17px">\${esc(review.title||(review.month_key+" 월간 리뷰"))}</h3>
        <div class="c-muted">\${esc(review.branch)} · \${esc(review.version||"")} · 작성 \${esc(review.author||"")} · 갱신 \${dt(review.updated_at)}</div>
        \${data.basis?\`<div class="c-muted" style="margin-top:6px">\${esc(data.basis)}</div>\`:""}
        \${tiles?\`<div class="c-kpi" style="margin-top:12px">\${tiles}</div>\`:""}</div>
      \${(data.sections||[]).map(sec).join("")}
      \${(data.changelog||[]).length?\`<div class="c-card"><h3 style="margin-top:0">변경이력</h3><ul style="margin:0 0 0 18px;padding:0" class="c-muted">\${data.changelog.map(c=>\`<li>\${esc(c)}</li>\`).join("")}</ul></div>\`:""}
      \${data.next?\`<div class="c-card"><h3 style="margin-top:0">다음 달</h3><div>\${esc(data.next)}</div></div>\`:""}\`:'<div class="c-err">리뷰를 불러오지 못했습니다.</div>'}\`;
      $("mr-sel").onchange=()=>{ MR_SEL=$("mr-sel").value; show("monthly"); };
      $("mr-print").onclick=()=>window.print();
    }
    // ---------- 일일 확인 (일별 × 그룹 매트릭스 → 확인 / 수정 요청, 주간·월말 확인)
    let DM_MONTH=null;
    async function daily(){
      const br = BR() || BRANCHES[0] || "본점";
      const month = DM_MONTH || ymdL(new Date()).slice(0,7);
      const m = await api({action:"daily_matrix", branch:br, month});
      const Y=+month.slice(0,4), M=+month.slice(5,7); const dim=new Date(Y,M,0).getDate(); const tdy=m.today||ymdL(new Date()); const last = tdy.slice(0,7)===month ? +tdy.slice(8,10) : (tdy.slice(0,7)<month ? 0 : dim);
      const ent=(d,g)=>(m.entries||[]).find(e=>e.d===d&&e.group_code===g);
      const chk=(t,k)=>(m.checks||[]).find(c=>c.period_type===t&&c.period_key===k);
      const rows=[]; for(let i=last;i>=1;i--){ const d=\`\${month}-\${pad(i)}\`; const w=new Date(Y,M-1,i).getDay(); const c=(m.closes||[]).find(x=>x.d===d)||{}; const dc=chk("day",d);
        rows.push(\`<tr class="\${w===0?'c-sun':''}"><td style="white-space:nowrap">\${i}일 (\${DOW[w]})</td>\${m.groups.map(g=>{ const e=ent(d,g.code); const st=e?e.status:"none"; const nw=e&&e.extra?(((e.extra.save_warnings||[]).length)+((e.extra.flows&&e.extra.flows.warnings||[]).length)):0; return \`<td><button class="c-cell b-\${st}" data-d="\${d}" data-g="\${g.code}">\${DST[st]}\${nw?\` <span title="경고 \${nw}건" style="color:#b45309">⚠\${nw}</span>\`:""}</button>\${e&&e.actor_name?\`<div class="c-muted">\${esc0(e.actor_name)}</div>\`:""}</td>\`; }).join("")}<td class="c-n">\${c.sales!==undefined&&c.sales!==null?man(c.sales):"-"}</td><td class="c-n">\${c.receipt_total!==undefined&&c.receipt_total!==null?man(c.receipt_total):"-"}\${c.weekly_adj?' <span class="c-muted" title="주간 결산 파일로 매입·입금·출금 보정됨">주</span>':""}</td><td class="c-n \${(c.expense_acct_balance??0)<-20000000?'c-red':''}">\${c.expense_acct_balance!==undefined&&c.expense_acct_balance!==null?man(c.expense_acct_balance):"-"}</td><td style="white-space:nowrap">\${dc?\`<span class="c-badge b-\${dc.status}">\${dc.status==="ok"?"확인":"보완"}</span> \`:""}<button class="btn-s" data-daychk="\${d}">\${dc?"변경":"일일 확인"}</button></td></tr>\`); }
      const mondays=[]; for(let i=1;i<=dim;i++){ const x=new Date(Y,M-1,i); if(x.getDay()===1) mondays.push(ymdL(x)); } const firstMon=mondayOf(new Date(Y,M-1,1)); if(!mondays.includes(firstMon)) mondays.unshift(firstMon);
      const moChk=chk("month",month);
      $("ad-pane").innerHTML=\`
      <div class="c-card" style="padding:10px 16px"><div class="c-top"><div><b>일일 확인</b> <input type="month" id="dm-month" value="\${month}" style="margin-left:6px"> <span class="c-muted">· \${esc0(br)}\${BR()?"":" (전체 선택 시 첫 지점 — 상단 지점에서 바꾸세요)"}</span></div><div class="c-muted">칸을 누르면 내용 확인 → 확인 / 수정 요청 · 입력 없는 칸은 입력 요청</div></div></div>
      <div class="c-card"><div style="overflow-x:auto"><table id="dm-t"><tr><th>날짜</th>\${m.groups.map(g=>{ const r=(m.roles||[]).find(x=>x.group_code===g.code); return \`<th>\${esc0(g.label)}<div class="c-muted" style="font-weight:400">\${esc0((r&&r.assignees||[]).join(", ")||"담당 미지정")}</div></th>\`; }).join("")}<th class="c-n">매출</th><th class="c-n">입금합계</th><th class="c-n">지출계좌</th><th>일일 확인</th></tr>\${rows.join("")||'<tr><td colspan="9" class="c-muted">아직 날짜가 없습니다</td></tr>'}</table></div></div>
      <div id="dm-detail"></div>
      <div class="c-card"><h3 style="margin-top:0">주간 확인 (월요일 기준)</h3><table><tr><th>주 시작</th><th>상태</th><th>메모</th><th></th></tr>\${mondays.map(k=>{ const c=chk("week",k); return \`<tr><td>\${k}</td><td>\${c?\`<span class="c-badge b-\${c.status}">\${c.status==="ok"?"확인 완료":"보완 요청"}</span> <span class="c-muted">\${esc0(c.checked_by||"")} \${dt(c.checked_at)}</span>\`:'<span class="c-muted">미확인</span>'}</td><td>\${esc0(c&&c.note||"")}</td><td style="white-space:nowrap"><button class="btn-s" data-pchk="week" data-k="\${k}">확인 / 보완</button></td></tr>\`; }).join("")}</table>
        <h3>월말 확인 (\${month})</h3><div>\${moChk?\`<span class="c-badge b-\${moChk.status}">\${moChk.status==="ok"?"확인 완료":"보완 요청"}</span> <span class="c-muted">\${esc0(moChk.checked_by||"")} \${dt(moChk.checked_at)} \${esc0(moChk.note||"")}</span>\`:'<span class="c-muted">미확인</span>'} <button class="btn-s" data-pchk="month" data-k="\${month}">확인 / 보완</button></div>
        <div class="c-muted" style="margin-top:6px">주간: 주간현금 시트와 그 주 일일결산을 보고 확인. 월말: 체크리스트 15종·월간 리뷰 후 확인. 보완 요청 메모는 일일결산 페이지(이번 달 현황)에 표시됩니다.</div></div>\`;
      $("dm-month").onchange=()=>{ DM_MONTH=$("dm-month").value||null; show("daily"); };
      $("dm-t").addEventListener("click", e=>{ const b=e.target.closest("button"); if(!b) return; if(b.dataset.daychk) return dayCheck(br, b.dataset.daychk, chk("day", b.dataset.daychk)); if(b.dataset.g) cellDetail(br, b.dataset.d, b.dataset.g, m); });
      $("ad-pane").querySelectorAll("[data-pchk]").forEach(b=>b.onclick=()=>periodCheck(br, b.dataset.pchk, b.dataset.k, chk(b.dataset.pchk, b.dataset.k)));
    }
    async function cellDetail(br, d, g, m){
      const grp=m.groups.find(x=>x.code===g); const e=(m.entries||[]).find(x=>x.d===d&&x.group_code===g);
      let full=null; if(e){ try{ const r=await api({action:"daily_get", branch:br, d}); full=(r.entries||[]).find(x=>x.group_code===g)||e; }catch(_){ full=e; } }
      const data=(full&&full.data)||{}; const hasData=Object.values(data).some(v=>v!==null&&v!==undefined&&v!=="");
      const fields=grp.fields.map(f=>\`<tr><th>\${esc0(f.label)}</th><td class="\${f.type==="text"?"":"c-n"}">\${f.type==="text"?esc0(data[f.key]??""):fmt(data[f.key])}</td></tr>\`).join("");
      const atts=(full&&full.attachments||[]).map(a=>\`<a href="#" data-open="\${esc0(a.path)}">📎 \${esc0(a.name)}</a>\`).join(" ");
      // 부가 분석 (입출금 내역 요약 · 저장 시 경고)
      const ex=(full&&full.extra)||null; const fl=ex&&ex.flows; const sw=(ex&&ex.save_warnings)||[];
      const extraHtml = ex ? \`<div style="margin-top:10px">\${sw.length?\`<div class="c-warn"><b>저장 시 경고</b><br>\${sw.map(x=>"· "+esc0(x)).join("<br>")}</div>\`:""}
        \${fl?\`<details open style="margin-top:8px"><summary><b>입출금 내역 분석</b> — 입금 \${fmt(fl.in_total)} / 출금 \${fmt(fl.out_total)} · 카드 \${fmt(fl.card_in)} · 은행 \${fmt(fl.bank_in)} · 현금 \${fmt(fl.cash_in)}</summary>
          \${(fl.warnings||[]).length?\`<div class="c-warn"><b>분류 확인</b><br>\${fl.warnings.map(x=>"· "+esc0(x)).join("<br>")}</div>\`:""}
          <div class="c-row" style="margin-top:6px"><div><b style="font-size:13px">입금 (결제종류별)</b><table>\${Object.entries(fl.in_by_kind||{}).map(([k,a])=>\`<tr><td>\${esc0(k.replace(":"," · "))}</td><td class="c-n">\${fmt(a)}</td></tr>\`).join("")}</table></div>
          <div><b style="font-size:13px">출금 (계정별)</b><table>\${Object.entries(fl.out_by_account||{}).map(([k,a])=>\`<tr><td>\${esc0(k)} <span class="c-muted">\${a.count}건</span></td><td class="c-n">\${fmt(a.amount)}</td></tr>\`).join("")}</table></div></div>
          \${(fl.out_items||[]).length?\`<table style="margin-top:6px"><tr><th>계정</th><th>업체·내용</th><th class="c-n">금액</th><th>결제</th></tr>\${fl.out_items.map(x=>\`<tr><td>\${esc0(x.account)}</td><td>\${esc0(x.vendor)}</td><td class="c-n">\${fmt(x.amount)}</td><td>\${esc0(x.kind)}\${x.brand?" · "+esc0(x.brand):""}</td></tr>\`).join("")}</table>\`:""}
          \${fl.ar_aging&&fl.ar_aging.count?\`<div class="c-muted" style="margin-top:6px">외상 수금 \${fl.ar_aging.count}건 \${fmt(fl.ar_aging.amount)} · 최대 \${fl.ar_aging.max_days}일 경과\${fl.ar_aging.over7_count?\` · <span class="c-red">7일 초과 \${fl.ar_aging.over7_count}건 \${fmt(fl.ar_aging.over7_amount)}</span>\`:""}</div>\`:""}
          \${(fl.banks||[]).length?\`<div class="c-muted">사용 은행: \${fl.banks.map(esc0).join(", ")} · 카드: \${(fl.card_brands||[]).map(esc0).join(", ")}</div>\`:""}</details>\`:""}
        \${ex.card_by_brand?\`<details style="margin-top:8px"><summary><b>카드사별 매출</b> — \${ex.card_by_brand.total?ex.card_by_brand.total.sales_count:0}건 \${fmt(ex.card_by_brand.total&&ex.card_by_brand.total.sales_amount)}\${ex.card_by_brand.total&&ex.card_by_brand.total.unsettled_amount?\` · 미정산 \${fmt(ex.card_by_brand.total.unsettled_amount)}\`:""}\${data.terminal_card_total!=null?\` · 단말기 \${fmt(data.terminal_card_total)}\`:""}</summary>
          <table style="margin-top:6px"><tr><th>카드사</th><th class="c-n">건수</th><th class="c-n">매출액</th><th class="c-n">정산 입금</th><th class="c-n">수수료</th><th class="c-n">미정산</th></tr>\${(ex.card_by_brand.brands||[]).map(x=>\`<tr><td>\${esc0(x.brand)}</td><td class="c-n">\${x.sales_count}</td><td class="c-n">\${fmt(x.sales_amount)}</td><td class="c-n">\${fmt(x.settled_amount)}</td><td class="c-n">\${x.settled_amount&&x.sales_amount?fmt(x.sales_amount-x.settled_amount):"-"}</td><td class="c-n">\${fmt(x.unsettled_amount)}</td></tr>\`).join("")}</table></details>\`:""}
        \${ex.by_worker?\`<details style="margin-top:8px"><summary><b>작업자별 매출</b> — \${ex.by_worker.length}명 · 공임 \${fmt(ex.by_worker.reduce((s,x)=>s+(x.labor||0),0))} / 부품 \${fmt(ex.by_worker.reduce((s,x)=>s+(x.parts||0),0))}</summary>
          <table style="margin-top:6px"><tr><th>작업자</th><th class="c-n">작업</th><th class="c-n">부품</th><th class="c-n">공임</th><th class="c-n">합계</th><th class="c-n">비중</th></tr>\${ex.by_worker.map(x=>\`<tr><td>\${esc0(x.name)}</td><td class="c-n">\${x.jobs}</td><td class="c-n">\${fmt(x.parts)}</td><td class="c-n">\${fmt(x.labor)}</td><td class="c-n">\${fmt(x.total)}</td><td class="c-n">\${x.share==null?"-":x.share+"%"}</td></tr>\`).join("")}</table></details>\`:""}
        \${(ex.vendor_payments||[]).length?\`<div class="c-muted" style="margin-top:6px">매입처 결제(출금사항): \${ex.vendor_payments.map(x=>esc0(x.vendor)+" "+fmt(x.amount)+" ("+esc0(x.method||"")+")").join(" · ")}</div>\`:""}
        \${(ex.discounts||[]).length?\`<div class="c-muted">할인: \${ex.discounts.map(x=>esc0(x.name)+" "+x.count+"건 "+fmt(x.amount)).join(" · ")}</div>\`:""}</div>\` : "";
      $("dm-detail").innerHTML=\`<div class="c-card"><div class="c-top"><h3 style="margin:0">\${d} · \${esc0(grp.label)} <span class="c-badge b-\${full?full.status:"none"}">\${DST[full?full.status:"none"]}</span></h3><button class="btn-s" id="dm-close">닫기</button></div>
        \${full&&hasData?\`<div class="c-muted">작성 \${esc0(full.actor_name||"-")} · \${dt(full.updated_at)} · 입력 방식 \${esc0(full.source||"")}\${full.note?" · 메모: "+esc0(full.note):""}</div><div class="c-row" style="margin-top:8px"><div><table>\${fields}</table></div><div>\${atts?\`<div class="c-att">\${atts}</div>\`:'<span class="c-muted">첨부 없음</span>'}\${full.review_note?\`<div class="c-warn" style="margin-top:8px">현재 메모: \${esc0(full.review_note)}</div>\`:""}</div></div>\${extraHtml}\`:\`<div class="c-muted">아직 입력이 없습니다.\${full&&full.review_note?" 요청 메모: "+esc0(full.review_note):""} 담당자에게 입력 요청을 남길 수 있습니다.</div>\`}
        <label>메모 (담당자에게 표시 — 수정·입력 요청 시 무엇을 고칠지)</label><textarea id="dm-note" rows="2" style="width:100%">\${esc0(full&&full.status==="fix"?(full.review_note||""):"")}</textarea>
        <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">\${hasData?\`<button class="btn-g" id="dm-ok">확인</button>\`:""}<button class="btn-r" id="dm-fix">\${hasData?"수정 요청":"입력 요청"}</button>\${full&&full.status!=="submitted"&&hasData?\`<button class="btn-s" id="dm-reset">제출 상태로</button>\`:""}<span id="dm-msg" class="c-muted"></span></div></div>\`;
      $("dm-close").onclick=()=>{ $("dm-detail").innerHTML=""; };
      $("dm-detail").querySelectorAll("[data-open]").forEach(a=>a.onclick=async ev=>{ ev.preventDefault(); try{ const r=await api({action:"signed_url", path:a.dataset.open}); window.open(r.url,"_blank"); }catch(err){ $("dm-msg").textContent=err.message; } });
      const act=async status=>{ try{ const note=$("dm-note").value.trim()||null; if(status==="fix"&&!note){ $("dm-msg").textContent="수정·입력 요청에는 메모를 적어 주세요."; return; } await api({action:"daily_review", entry_id: full?full.id:undefined, branch:br, d, group_code:g, status, review_note:note}); $("dm-msg").textContent="처리됨"; show("daily"); }catch(err){ $("dm-msg").textContent=err.message; } };
      const ok=$("dm-ok"); if(ok) ok.onclick=()=>act("ok"); $("dm-fix").onclick=()=>act("fix"); const rs=$("dm-reset"); if(rs) rs.onclick=()=>act("submitted");
      $("dm-detail").scrollIntoView({behavior:"smooth", block:"start"});
    }
    async function dayCheck(br, d, cur){ const note=prompt(\`\${d} 일일 확인 — 보완이 필요하면 내용을 적고, 확인 완료면 비워 두세요\`, cur&&cur.note||""); if(note===null) return; const status = note.trim()?"fix":"ok"; try{ await api({action:"period_check", branch:br, period_type:"day", period_key:d, status, note:note.trim()||null}); show("daily"); }catch(e){ alert(e.message); } }
    async function periodCheck(br, pt, k, cur){ const note=prompt(\`\${pt==="week"?"주간":"월말"} 확인 (\${k}) — 보완이 필요하면 내용을 적고, 확인 완료면 비워 두세요\`, cur&&cur.note||""); if(note===null) return; const status = note.trim()?"fix":"ok"; try{ await api({action:"period_check", branch:br, period_type:pt, period_key:k, status, note:note.trim()||null}); show("daily"); }catch(e){ alert(e.message); } }
    async function list(){
      const {uploads}=await api({action:"list_uploads"});
      const render=()=>{ const t=$("ls-type").value, s=$("ls-status").value; const rows=uploads.filter(u=>(!t||u.report_code===t)&&(!s||u.status===s));
        $("ls-t").innerHTML=\`<tr><th>일시</th><th>지점</th><th>구분</th><th>기간</th><th>작성자</th><th>파일</th><th>상태</th><th>검토</th><th></th></tr>\`+rows.map(u=>\`<tr><td>\${dt(u.uploaded_at)}</td><td>\${u.branch||""}</td><td>\${lab2(u.report_code)}</td><td>\${u.period_key}</td><td>\${u.actor_name||""}</td><td>\${u.file_name}</td><td><span class="c-badge b-\${u.status}">\${ST[u.status]}</span></td><td>\${u.review_note||""}</td><td style="white-space:nowrap"><button class="btn-s" data-p="\${u.file_path}">다운</button> <button class="btn-s" data-del="\${u.id}" data-fn="\${u.file_name}" style="color:#b91c1c">삭제</button></td></tr>\`).join(""); };
      $("ad-pane").innerHTML=\`<div class="c-card"><div class="c-top"><h3 style="margin:0">업로드 목록 (최근 400\${BR()?" · "+BR():""})</h3><div><select id="ls-type"><option value="">전체 구분</option>\${TYPES.map(t=>\`<option value="\${t.code}">\${t.label}</option>\`).join("")}</select> <select id="ls-status"><option value="">전체 상태</option>\${Object.entries(ST).map(([k,v])=>\`<option value="\${k}">\${v}</option>\`).join("")}</select></div></div><table id="ls-t"></table><div id="ls-msg" class="c-muted"></div></div>\`;
      $("ls-type").onchange=render; $("ls-status").onchange=render; render();
      $("ls-t").addEventListener("click", async e=>{ const b=e.target.closest("button"); if(!b) return;
        try{ if(b.dataset.p){ const r=await api({action:"signed_url", path:b.dataset.p}); window.open(r.url,"_blank"); }
          else if(b.dataset.del){ if(!confirm(\`\${b.dataset.fn} 업로드 기록과 파일을 삭제할까요?\`)) return; await api({action:"delete_upload", upload_id:Number(b.dataset.del)}); list(); } }
        catch(err){ $("ls-msg").textContent=err.message; } });
    }
    async function setting(){
      if(!DASH){ try{ await dash(); }catch(_){} }
      const d=await api({action:"branches", branch:null}); const all=d.branches||[];
      const rb = BR() || BRANCHES[0] || "본점"; let dm={groups:[],roles:[]}; try{ dm=await api({action:"daily_meta", branch:rb}); }catch(_){}
      $("ad-pane").innerHTML=\`<div class="c-card"><h3 style="margin-top:0">일일결산 담당 지정 — \${esc0(rb)}\${BR()?"":" (다른 지점은 상단 지점 선택 후)"}</h3>
        <div class="c-muted">그룹별 담당자 이름을 쉼표로 적습니다. 담당자는 일일결산 페이지에서 자기 항목이 펼쳐져 보이고, 비어 있으면 누구나 입력할 수 있습니다.</div>
        <table id="dr-t"><tr><th>항목 그룹</th><th>담당자 (쉼표 구분)</th><th>필수</th><th></th></tr>\${(dm.groups||[]).map(g=>{ const r=(dm.roles||[]).find(x=>x.group_code===g.code)||{}; return \`<tr data-g="\${g.code}"><td><b>\${esc0(g.label)}</b><div class="c-muted">\${esc0((g.fields||[]).filter(f=>f.type!=="text").map(f=>f.label).join(" · "))}</div></td><td><input data-f="assignees" value="\${esc0((r.assignees||[]).join(", "))}" style="width:100%" placeholder="예: 김상아, 배선구"></td><td><input type="checkbox" data-f="required" \${r.required===false?"":"checked"}></td><td><button class="btn-p" data-save>저장</button></td></tr>\`; }).join("")}</table><div id="dr-msg" class="c-muted"></div></div>
      <div class="c-card"><h3 style="margin-top:0">경영 기준값·AI</h3><div class="c-row"><div><label>월 BEP (VAT 포함, 원) — 「제출 현황」 BEP 진행률 기준</label><input id="cf-bep" value="\${esc0(DASH&&DASH.bep?DASH.bep:"")}" placeholder="63470000"></div><div><label>&nbsp;</label><button class="btn-s" id="cf-bep-btn">저장</button> <span id="cf-msg" class="c-muted"></span></div></div>
        <div class="c-row" style="margin-top:8px"><div><label>월 BEP B′ (보수적, VAT 포함, 원) — 경영 판단 그래프 주황 점선</label><input id="cf-bepb" value="\${esc0(DASH&&DASH.bep_b?DASH.bep_b:"")}" placeholder="81470000"></div><div><label>&nbsp;</label><button class="btn-s" id="cf-bepb-btn">저장</button></div></div>
        <label style="margin-top:10px">경영 판단 기준 (JSON — 지표별 good/watch 임계값만 바꾸면 됨. 비우면 기본값)</label><textarea id="cf-rules" rows="4" style="width:100%;font-family:monospace;font-size:12px" placeholder='{"same_day":{"good":[">=",0.6],"watch":[">=",0.4]},"per_car":{"good":[">=",600000],"watch":[">=",450000]}}'>\${esc0(DASH&&DASH.kpi_rules?DASH.kpi_rules:"")}</textarea><div style="margin-top:6px"><button class="btn-s" id="cf-rules-btn">기준 저장</button> <span id="cf-rules-msg" class="c-muted"></span></div>
        <div class="c-muted" style="margin-top:8px">사진 AI 판독: <b>\${AI?"사용 중":"미설정"}</b> — Supabase 프로젝트 비밀값(Edge Function Secrets)에 <code>ANTHROPIC_API_KEY</code>를 넣으면 일일결산 페이지에 「AI 판독」 버튼이 생깁니다. 없으면 브라우저 OCR과 붙여넣기만 동작합니다. 모델은 <code>cfo_config.ai_model</code>(기본 claude-sonnet-5-5).</div></div>
      <div class="c-card"><h3 style="margin-top:0">지점 목록</h3>
        <div class="c-muted">업로드 페이지에서 새 지점 이름을 적어 올리면 자동 등록됩니다. 비활성 지점은 업로드 페이지 지점 목록에서 숨겨지고(자료는 유지) 전체 현황에서 제외됩니다.</div>
        <table id="br-t"><tr><th>지점</th><th>활성</th><th>순서</th><th></th></tr>
        \${all.map(b=>\`<tr data-name="\${b.name}"><td><b>\${b.name}</b></td><td><input type="checkbox" data-f="active" \${b.active?"checked":""}></td><td><input data-f="sort" value="\${b.sort_order}" style="width:60px"></td><td><button class="btn-p" data-save>저장</button></td></tr>\`).join("")}</table><div id="br-msg" class="c-muted"></div>
        <h3>지점 추가</h3><div class="c-row"><div><label>지점명</label><input id="nb-name" maxlength="20" style="width:100%" placeholder="예: 2호점"></div><div><label>&nbsp;</label><button class="btn-p" id="nb-btn">추가</button> <span id="nb-msg" class="c-muted"></span></div></div></div>
        <div class="c-card"><h3 style="margin-top:0">접근 통제 안내</h3>
        <ul class="c-muted" style="margin:0 0 0 18px;padding:0;font-size:13px;line-height:1.7">
          <li>로그인·접속 코드 없음. <b>아임웹 페이지 공개 범위(회원 등급)</b>가 접근 통제입니다 — 업로드 페이지는 지점 담당자 등급 이상, 이 관리자 페이지는 관리자 등급만.</li>
          <li>두 페이지에는 서로 다른 <b>페이지 키</b>가 숨겨져 있어 업로드 페이지에서는 관리자 기능이 동작하지 않습니다. 키를 바꾸려면 Supabase <code>cfo_config</code>의 해시와 페이지 HTML 상수를 함께 교체합니다.</li>
          <li>작성자 이름은 자유 입력이므로 <b>이력의 작성자는 자기 신고</b>입니다. 책임 추적이 필요해지면 로그인 모드(auth)로 전환합니다.</li>
          <li>파일 다운로드 링크는 10분 후 만료됩니다. 급여대장은 주민번호 열을 가린 사본만 받습니다.</li>
        </ul></div>\`;
      $("dr-t").addEventListener("click", async e=>{ const b=e.target.closest("button[data-save]"); if(!b) return; const tr=b.closest("tr");
        try{ await api({action:"set_daily_roles", branch:rb, group_code:tr.dataset.g, assignees:tr.querySelector('[data-f=assignees]').value, required:tr.querySelector('[data-f=required]').checked}); $("dr-msg").textContent="저장됨"; }catch(err){ $("dr-msg").textContent=err.message; } });
      $("cf-bepb-btn").onclick=async()=>{ const v=$("cf-bepb").value.replace(/[,\\s원]/g,""); if(!/^\\d+$/.test(v)){ $("cf-msg").textContent="숫자만"; return; } try{ await api({action:"set_config", k:"bep_b_vat_incl", v}); $("cf-msg").textContent="BEP B′ 저장됨"; }catch(e){ $("cf-msg").textContent=e.message; } };
      $("cf-rules-btn").onclick=async()=>{ const v=$("cf-rules").value.trim(); if(v){ try{ JSON.parse(v); }catch(e){ $("cf-rules-msg").textContent="JSON 형식 오류: "+e.message; return; } } try{ await api({action:"set_config", k:"kpi_rules", v}); $("cf-rules-msg").textContent="저장됨 — 경영 판단 탭에 바로 반영"; }catch(e){ $("cf-rules-msg").textContent=e.message; } };
      $("cf-bep-btn").onclick=async()=>{ const v=$("cf-bep").value.replace(/[,\\s원]/g,""); if(!/^\\d+$/.test(v)){ $("cf-msg").textContent="숫자만"; return; } try{ await api({action:"set_config", k:"bep_vat_incl", v}); $("cf-msg").textContent="저장됨"; if(DASH) DASH.bep=Number(v); }catch(err){ $("cf-msg").textContent=err.message; } };
      $("br-t").addEventListener("click", async e=>{ const b=e.target.closest("button[data-save]"); if(!b) return; const tr=b.closest("tr"); const name=tr.dataset.name;
        try{ await api({action:"set_branch", name, active:tr.querySelector('[data-f=active]').checked, sort_order:Number(tr.querySelector('[data-f=sort]').value)||9}); $("br-msg").textContent=\`\${name} 저장됨\`; await refreshBranches(); }catch(err){ $("br-msg").textContent=err.message; } });
      $("nb-btn").onclick=async()=>{ const name=$("nb-name").value.trim(); if(name.length<2){ $("nb-msg").textContent="지점명 2자 이상"; return; } try{ await api({action:"set_branch", name, active:true, sort_order:all.length+1}); $("nb-msg").textContent="추가됨"; await refreshBranches(); setting(); }catch(err){ $("nb-msg").textContent=err.message; } };
    }
    async function refreshBranches(){ try{ const d=await api({action:"me", branch:null}); BRANCHES=d.branches||[]; fillBranches($("ad-branch").value); }catch(_){} }
    init();
  })();
  
`;
  function readDiv() {
    var r = document.getElementById('s9-' + NAME), v = r && r.getAttribute('data-cfg');
    if (!v) return;
    try { window.S9_CFG = Object.assign(window.S9_CFG || {}, JSON.parse(v)); } catch (e) {}
  }
  function missing() { readDiv(); var c = window.S9_CFG || {}; return NEED.filter(function (k) { return !c[k[0]]; }); }
  function banner(miss) {
    var w = document.createElement('div');
    w.setAttribute('style', 'max-width:860px;margin:12px auto;padding:12px 16px;border:1px solid #fca5a5;border-radius:8px;background:#fef2f2;color:#991b1b;font-size:14px;line-height:1.5');
    w.textContent = '이 페이지의 설정이 없어 서버에 연결할 수 없습니다 (' + miss.map(function (k) { return k[1]; }).join(', ') + '). 아임웹 코드 위젯의 설정 줄(window.S9_CFG)을 확인해 주세요.';
    var host = root || (anchor && anchor.parentNode);
    if (host) host.insertBefore(w, root ? root.firstChild : anchor); else document.body.insertBefore(w, document.body.firstChild);
  }
  var done = false, t0 = Date.now();
  function run() {
    if (done) return; done = true;
    var m = missing(); if (m.length) banner(m);
    var s = document.createElement('script'); s.setAttribute('data-s9a-code', NAME);
    s.text = CODE + '\n//# sourceURL=' + BASE + NAME + '.code.js';
    document.head.appendChild(s);
  }
  (function wait() {
    if (done) return;
    if (!missing().length || Date.now() - t0 > 6000) return run();
    setTimeout(wait, 50);
  })();
})();

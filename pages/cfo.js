/* S9 CFO 보고 업로드 (지점 담당자용) — jsDelivr 로더용 (원본 cfo.html · 옮김 2026-12-15)
   아임웹 /s9_cfo 페이지 코드 위젯에는 아래 줄만 둡니다 (첫 줄 = 화면을 그릴 자리. 키는 자리 div와 설정 줄 두 곳에 같이 넣어, 아임웹이 한쪽을 지워도 동작).
     <div id="s9-cfo" data-cfg='{"cfoUploadKey":"(값)"}'></div>
     <script>window.S9_CFG=Object.assign(window.S9_CFG||{},{cfoUploadKey:"(값)"});</script>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/cfo.js"></script>
   · 키·비밀번호는 이 저장소에 없습니다. 아임웹 설정 줄(window.S9_CFG, 또는 자리 div의 data-cfg)에서만 읽습니다. 설정이 늦게 실행돼도 최대 6초 기다립니다: cfoUploadKey(CFO 업로드 페이지 키)
   · 화면(CSS·HTML)과 동작(아래 원본 스크립트)은 원본 그대로입니다. 접근 제한은 아임웹 회원 등급으로 합니다.
   수정 후: git push → https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/cfo.js */
(function () {
  'use strict';
  var NAME = "cfo";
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
  var CSS = `    .cfo{font-family:"맑은 고딕","Malgun Gothic",Apple SD Gothic Neo,sans-serif;max-width:720px;margin:0 auto;padding:16px;color:#1f2937;font-size:15px;line-height:1.5;word-break:keep-all}
    .cfo h2{font-size:21px;margin:0 0 10px}.cfo h3{font-size:16px;margin:0 0 6px}
    .cfo .c-card{background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:16px;margin-bottom:14px;box-shadow:0 1px 2px rgba(0,0,0,.04)}
    .cfo .c-sec{border-left:6px solid #9ca3af}.cfo .c-sec.c-d{border-left-color:#2563eb}.cfo .c-sec.c-w{border-left-color:#16a34a}.cfo .c-sec.c-m{border-left-color:#ea580c}
    .cfo .c-pill{display:inline-block;padding:2px 10px;border-radius:999px;font-size:12px;font-weight:700;color:#fff;margin-right:6px;vertical-align:middle}
    .cfo .c-pill.c-d{background:#2563eb}.cfo .c-pill.c-w{background:#16a34a}.cfo .c-pill.c-m{background:#ea580c}
    .cfo .c-when{font-size:13px;color:#6b7280}
    .cfo label{display:block;font-size:12px;color:#6b7280;margin:8px 0 4px}
    .cfo input,.cfo select,.cfo textarea{width:100%;box-sizing:border-box;border:1px solid #d1d5db;border-radius:8px;padding:10px;font-size:15px;font-family:inherit;background:#fff}
    .cfo input[type=file]{padding:8px;background:#f9fafb}
    .cfo button{border:0;border-radius:8px;padding:11px 16px;font-size:15px;font-weight:700;cursor:pointer;font-family:inherit}
    .cfo .btn-p{background:#111827;color:#fff;width:100%}.cfo .btn-s{background:#f3f4f6;color:#111827;font-size:13px;padding:8px 12px}.cfo button:disabled{opacity:.5;cursor:default}
    .cfo .c-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}@media(max-width:520px){.cfo .c-row{grid-template-columns:1fr}}
    .cfo .c-badge{display:inline-block;padding:2px 8px;border-radius:999px;font-size:12px;font-weight:600}
    .cfo .b-uploaded{background:#e5e7eb}.cfo .b-parsed{background:#dbeafe;color:#1e40af}.cfo .b-error{background:#fee2e2;color:#991b1b}.cfo .b-approved{background:#dcfce7;color:#166534}.cfo .b-rejected{background:#fef3c7;color:#92400e}
    .cfo table{width:100%;border-collapse:collapse;font-size:13px}.cfo th,.cfo td{border-bottom:1px solid #eee;padding:6px 5px;text-align:left;vertical-align:top}.cfo th{color:#6b7280;font-weight:600;font-size:12px}
    .cfo .c-muted{color:#6b7280;font-size:13px}.cfo .c-warn{background:#fffbeb;border:1px solid #fcd34d;border-radius:8px;padding:10px;margin-top:8px;font-size:13px}
    .cfo .c-err{background:#fef2f2;border:1px solid #fca5a5;border-radius:8px;padding:10px;margin-top:8px;font-size:13px}
    .cfo .c-ok{background:#f0fdf4;border:1px solid #86efac;border-radius:8px;padding:10px;margin-top:8px;font-size:13px}
    .cfo .c-kpi{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;margin-top:8px}.cfo .c-kpi div{background:#f9fafb;border-radius:8px;padding:8px;font-size:12px;color:#6b7280}.cfo .c-kpi b{display:block;font-size:15px;color:#111827}
    .cfo .c-last{font-size:13px;color:#374151;background:#f9fafb;border-radius:8px;padding:8px 10px;margin-top:10px}
    .cfo .c-top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
    .cfo .c-steps{margin:6px 0 0 18px;padding:0;font-size:14px;color:#374151}.cfo .c-steps li{margin:2px 0}
    .cfo code{background:#f3f4f6;padding:1px 5px;border-radius:4px;font-size:13px}
    .cfo .c-chk .c-ok-i{color:#166534;font-weight:700}.cfo .c-chk .c-no-i{color:#b91c1c}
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
  var HTML = `<!-- S9모터스 CFO 보고 업로드 (지점 담당자용) — v4.2 2026-11-09 (매주: 프로그램 주간 결산 파일 → 일일결산 매입·입금 보정 · v4.1: 월말 월결산 파일 → 월별 집계·연간 비교 · v4: 매주 = 미수금 현황·통장·카드 파일 자동 식별, 월말 = 급여대장 주민번호 가림 · 아임웹 CSS 충돌 수정: 클래스 c- 접두). 접속 코드 없음: 아임웹 페이지 권한으로 접근 통제, 작성자 이름·지점만 입력.
     Imweb 코드 위젯에 그대로 붙여넣기. 페이지 키(UPLOAD_KEY)는 서버 호출 보호용이며 사용자에게 보이지 않음. -->
<div id="cfo-up" class="cfo">

  <div class="c-top"><h2>S9 CFO 보고 업로드</h2>
    <div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn-s" id="cfo-help-btn" type="button">사용 설명</button>
      <a class="btn-s" style="text-decoration:none;display:inline-block;background:#111827;color:#fff" href="https://s9a.co.kr/s9_cfo_admin">관리자 메뉴 →</a></div></div>

  <div class="c-card" id="cfo-help" style="display:none">
    <div class="c-top"><h3>사용 설명</h3><button class="btn-s" id="cfo-help-close" type="button">닫기</button></div>
    <ol class="c-steps">
      <li><b>작성자 이름</b>과 <b>지점</b>을 적습니다. 이 브라우저에 기억되므로 다음부터는 바로 올릴 수 있습니다. (접속 코드·로그인 없음 — 페이지 접근은 아임웹 회원 등급으로 관리)</li>
      <li>아래 세 구역은 올리는 때가 다릅니다. <span class="c-pill c-d">매일</span>마감 후 · <span class="c-pill c-w">매주</span>월요일 12시 · <span class="c-pill c-m">월말</span>다음 달 1~5일.</li>
      <li><b>매일</b>은 일일결산 페이지에서 하이웨이 결산 파일을 올립니다. <b>매주 월요일</b>은 하이웨이 「미수금 현황」 내보내기 + 지난주 통장·카드 내역 파일을 한 번에(파일 이름에 미수/통장/카드). <b>월말</b>은 급여대장(그대로 — 서버가 주민번호를 가림)·프로그램 월결산 파일(조회기간 1일~말일로 내보내기 — 지난해 12개월을 한꺼번에 올리면 연간 비교)·카드 명세·재고. 템플릿 시트는 보조입니다.</li>
      <li>「올리기」를 누르면 서버가 즉시 검증합니다. <b>초록</b> = 저장됨 · <b>노랑</b> = 저장됐지만 확인할 항목 있음 · <b>빨강</b> = 저장 안 됨(시트 이름·기준월·입력 행 확인). 같은 기간을 다시 올리면 덮어씁니다.</li>
      <li>파일 이름에 <code>미수 / 하나지출 / 하나입금 / 국민 / 카카오 / 우체국 / 카드 / 급여 / 재고 / 미불 / 선입금 / 외주</code> 중 하나를 넣으면(예: <code>202611_하나지출_거래내역.xlsx</code>) 체크리스트에 자동 ✓ 됩니다. 급여대장은 엑셀 그대로 올려도 됩니다 — 서버가 주민번호·계좌번호를 가린 사본만 저장하고 합계만 집계합니다.</li>
      <li>「내 업로드 이력」에서 상태(검토 대기 → 승인/반려)와 관리자 메모를 확인합니다. <b>반려</b>면 메모대로 고쳐 다시 올립니다.</li>
      <li>오류 메시지는 그대로 관리자에게 전달해 주세요. 템플릿 파일은 관리자에게 받습니다.</li>
    </ol>
  </div>

  <div class="c-card">
    <div class="c-row">
      <div><label>작성자 이름</label><input id="cfo-name" placeholder="예: 김상아" maxlength="20"></div>
      <div><label>지점</label><input id="cfo-branch" list="cfo-branches" placeholder="예: 광명점" maxlength="20"><datalist id="cfo-branches"></datalist></div>
    </div>
    <div class="c-muted" style="margin-top:6px" id="cfo-msg">이름과 지점은 이 브라우저에 자동 저장됩니다.</div>
  </div>

  <!-- 매일 -->
  <div class="c-card c-sec c-d">
    <h3><span class="c-pill c-d">매일</span>일일결산 <span class="c-when">— 매일 마감 후</span></h3>
    <div class="c-muted">매일 입력은 <b>일일결산 페이지</b>에서 합니다 — 담당 항목별로 직접 입력·붙여넣기·사진(OCR/AI)으로 등록하고, 관리자 확인·수정 요청도 거기서 봅니다.</div>
    <div style="margin-top:10px"><a class="btn-p" style="text-decoration:none;display:block;text-align:center;box-sizing:border-box" href="https://s9a.co.kr/s9_cfo_daily">일일결산 페이지로 이동 →</a></div>
    <details style="margin-top:10px"><summary class="c-muted">엑셀 템플릿(일간마감 시트)으로 올리기 (보조)</summary>
      <div class="c-row"><div><label>기준월 (파일 B2와 같은 달)</label><input id="d-period" type="month"></div><div><label>파일 (.xlsx)</label><input id="d-file" type="file" accept=".xlsx,.xlsm"></div></div>
      <label>메모 (특이사항)</label><input id="d-memo" placeholder="예: 선입금 환불 1건, 결원 1명">
      <div style="margin-top:10px"><button class="btn-p" id="d-btn">일간 마감 올리기</button></div>
      <div id="d-result"></div><div class="c-last" id="d-last">최근 제출: -</div></details>
  </div>

  <!-- 매주 -->
  <div class="c-card c-sec c-w">
    <h3><span class="c-pill c-w">매주</span>주간 자료 <span class="c-when">— 매주 월요일 12시까지</span></h3>
    <div class="c-muted">지난주 자료 네 가지를 한 번에 올립니다(여러 개 선택): ① 하이웨이 <b>「일일결산」 엑셀 내보내기를 조회기간 지난주 월~일로</b> 맞춘 <b>주간 결산 파일</b> — 날짜별 매입·입금·출금을 그 주 일일결산 위에 덮어써 보정하고(매입 전표가 늦게 입력된 날 자동 반영), 매출·입고는 주 합계로 대사 ② <b>「미수금 현황」</b> 내보내기 ③ 하나 사업자 통장·국민은행 <b>거래내역</b> ④ <b>카드 이용내역</b>. 파일 이름에 <b>미수 / 통장(또는 은행 이름) / 카드</b>가 들어 있으면 자동 구분되고, 결산 파일은 이름과 상관없이 날짜 범위로 알아봅니다(하루치는 받지 않음). 기준일은 그 주 월요일로 저장됩니다.</div>
    <div class="c-row"><div><label>기준일 (월요일)</label><input id="w-period" type="date"></div><div><label>파일 (여러 개 선택 가능)</label><input id="w-files" type="file" multiple accept=".xlsx,.xls,.xlsm,.csv,.pdf"></div></div>
    <label>메모</label><input id="w-memo" placeholder="예: 카드 내역은 롯데·하나 2개, 국민 통장은 거래 없음">
    <div style="margin-top:10px"><button class="btn-p" id="w-btn">주간 자료 올리기</button></div>
    <div id="w-result"></div><div class="c-last" id="w-last">최근 제출: -</div>
    <details style="margin-top:10px"><summary class="c-muted">주간현금 시트(템플릿)로 직접 올리기 (보조)</summary>
      <div class="c-row"><div><label>기준일 (월요일)</label><input id="wt-period" type="date"></div><div><label>파일 (.xlsx)</label><input id="w-file" type="file" accept=".xlsx,.xlsm"></div></div>
      <div style="margin-top:10px"><button class="btn-p" id="wt-btn">주간 현금 시트 올리기</button></div>
      <div id="wt-result"></div></details>
  </div>

  <!-- 월말 -->
  <div class="c-card c-sec c-m">
    <h3><span class="c-pill c-m">월말</span>월간 자료 <span class="c-when">— 다음 달 1~5일 (전월분)</span></h3>
    <div class="c-muted"><b>급여대장</b>(엑셀 그대로 — 서버가 주민번호·계좌번호를 가린 사본만 저장합니다)·<b>프로그램 월결산 파일</b>·<b>카드 명세</b>·<b>재고 실사</b> 등 원본 파일을 올립니다. 파일 이름에 <code>급여 / 카드 / 재고 / 미불 / 선입금 / 외주</code>를 넣으면 체크리스트에 자동 ✓.</div>
    <div class="c-muted" style="margin-top:6px"><b>월결산 파일</b> = 하이웨이 일일결산 화면에서 조회기간을 <b>그 달 1일~말일</b>로 맞춘 「엑셀 내보내기」(일일결산에 올리는 파일과 같은 양식, 기간만 한 달). 올리면 그 달의 매출·입고·수금·매입이 월별로 집계되어 관리자 페이지 「경영 판단」의 그래프·연간 비교에 들어갑니다. <b>지난해 1~12월을 한 달에 한 파일씩 만들어 한꺼번에 올리면 전년 비교가 만들어집니다</b> — 달은 파일 안의 거래 날짜로 자동 판별되므로 대상월은 아무 달이어도 됩니다. 하루치 파일은 여기서는 받지 않습니다(일일결산 페이지).</div>
    <label>대상월 (전월)</label><input id="m-period" type="month">
    <div class="c-row" style="margin-top:6px"><div><input id="p-file" type="file" multiple accept=".xlsx,.xls,.xlsm,.csv,.pdf"></div><div><button class="btn-p" id="p-btn">월간 파일 올리기</button></div></div>
    <div id="p-result"></div>
    <h3 style="margin-top:14px;font-size:14px">이 달 제출 현황</h3>
    <div id="m-status" class="c-chk c-muted">대상월과 지점을 선택하면 표시됩니다.</div>
    <details style="margin-top:10px"><summary class="c-muted">체크리스트·변경사항 시트(템플릿)로 올리기 (보조)</summary>
      <div class="c-row" style="margin-top:6px"><div><input id="m-file" type="file" accept=".xlsx,.xlsm"></div><div><button class="btn-p" id="m-btn">체크리스트 올리기</button></div></div>
      <div id="m-result"></div></details>
  </div>

  <div class="c-card"><h3>내 업로드 이력</h3><div id="cfo-history" class="c-muted">작성자 이름을 입력하면 표시됩니다.</div></div>

</div>
`;
  var tpl = document.createElement('template');
  tpl.innerHTML = HTML.split('{{S9A_BASE}}').join(BASE);
  put(tpl.content);
  var NEED = [["cfoUploadKey", "CFO 업로드 페이지 키"]];
  /* 원본 스크립트는 아래 CODE 문자열 그대로. 키 설정이 늦게 와도(아임웹 실행 순서) 최대 6초 기다렸다가 실행 */
  var CODE = `
  (function(){
    const FN = "https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/cfo-api";
    const APIKEY = "sb_publishable_LyJzLPc51UEWHtPtLJqqIg_ugA1D_78";
    const UPLOAD_KEY = (window.S9_CFG && window.S9_CFG.cfoUploadKey) || "";   // 페이지 키 (서버 호출 보호용, 사용자 입력 없음)
    const $ = id => document.getElementById(id);
    const fmt = n => (n===null||n===undefined) ? "-" : Number(n).toLocaleString("ko-KR");
    const pct = n => (n===null||n===undefined) ? "-" : (Number(n)*100).toFixed(1)+"%";
    const ST = {uploaded:"업로드",parsed:"검토 대기",error:"오류",approved:"승인",rejected:"반려"};
    const LAB = {daily:"일간 마감",weekly:"주간 현금",monthly:"월간 체크리스트",package:"월간 원본",ar:"미수금 현황",bank:"통장 내역",card:"카드 내역",payroll:"급여대장",mclose:"월결산 파일",wclose:"주간 결산 파일"};
    const dt = s => new Date(s).toLocaleString("ko-KR",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"});
    const pad = n => String(n).padStart(2,"0");
    const ymdL = d => \`\${d.getFullYear()}-\${pad(d.getMonth()+1)}-\${pad(d.getDate())}\`;   // 현지(한국) 날짜 — toISOString 은 UTC 라서 하루 밀릴 수 있음
    const mondayOf = s => { const d=new Date(s+"T00:00:00"); const k=(d.getDay()+6)%7; d.setDate(d.getDate()-k); return ymdL(d); };
    let BRANCHES=[];
    async function api(body, file){
      const headers = { "apikey": APIKEY, "x-cfo-key": UPLOAD_KEY }; let opts;
      body = { ...body, actor_name: name(), branch: branch() };
      if(file){ const fd=new FormData(); Object.entries(body).forEach(([k,v])=>fd.append(k, v==null?"":v)); fd.append("file", file, file.name); opts={method:"POST", headers, body:fd}; }
      else { headers["Content-Type"]="application/json"; opts={method:"POST", headers, body:JSON.stringify(body)}; }
      const res = await fetch(FN, opts); let j={}; try{ j=await res.json(); }catch(_){ j={error:"서버 응답 오류 "+res.status}; }
      if(!res.ok || j.error) throw new Error(j.error || ("HTTP "+res.status)); return j;
    }
    const name = () => $("cfo-name").value.trim();
    const branch = () => $("cfo-branch").value.trim() || (BRANCHES[0]||"본점");
    // 기억
    $("cfo-name").value = localStorage.getItem("s9cfo-name")||""; $("cfo-branch").value = localStorage.getItem("s9cfo-branch")||"";
    ["cfo-name","cfo-branch"].forEach(id=>$(id).addEventListener("change", ()=>{ localStorage.setItem("s9cfo-name", name()); localStorage.setItem("s9cfo-branch", $("cfo-branch").value.trim()); refresh(); }));
    $("cfo-help-btn").onclick=()=>{ const h=$("cfo-help"); h.style.display=h.style.display==="none"?"":"none"; }; $("cfo-help-close").onclick=()=>{ $("cfo-help").style.display="none"; };
    // 기간 기본값
    const now=new Date(); $("d-period").value=ymdL(now).slice(0,7); $("w-period").value=mondayOf(ymdL(now)); $("wt-period").value=mondayOf(ymdL(now));
    const prev=new Date(now.getFullYear(), now.getMonth()-1, 15); $("m-period").value=ymdL(prev).slice(0,7);
    $("m-period").addEventListener("change", loadMonth);

    async function init(){
      try{ const d = await api({action:"me"}); BRANCHES=d.branches||[]; $("cfo-branches").innerHTML=BRANCHES.map(b=>\`<option value="\${b}">\`).join(""); if(!$("cfo-branch").value && BRANCHES[0]) $("cfo-branch").value=BRANCHES[0]; }
      catch(e){ $("cfo-msg").innerHTML=\`<span style="color:#b91c1c">\${e.message}</span>\`; }
      refresh();
    }
    function requireName(){ if(name().length<2){ $("cfo-msg").innerHTML='<span style="color:#b91c1c">작성자 이름을 먼저 입력하세요(2자 이상).</span>'; $("cfo-name").focus(); return false; } return true; }
    function renderResult(el, r, code){
      const s=r.summary||{}; let kpi="";
      if(code==="daily") kpi=\`<div class="c-kpi"><div>기록 일수<b>\${fmt(s.days)}</b></div><div>매출 합계<b>\${fmt(s.sales)}</b></div><div>일평균<b>\${fmt(s.avg_daily_sales)}</b></div><div>대당<b>\${fmt(s.sales_per_car)}</b></div><div>당일결제율<b>\${pct(s.same_day_rate)}</b></div><div>지출계좌 최저<b>\${fmt(s.min_balance)}</b></div></div>\`;
      if(code==="weekly") kpi=\`<div class="c-kpi"><div>기준주<b>\${s.week_start||"-"}</b></div><div>가용 현금<b>\${fmt(s.bal_total)}</b></div><div>2주 지급 예정<b>\${fmt(s.pay_total)}</b></div><div>2주 여유<b style="color:\${(s.headroom_2w||0)<0?'#b91c1c':'#166534'}">\${fmt(s.headroom_2w)}</b></div><div>한도 여분<b>\${fmt(s.limit_room)}</b></div></div>\`;
      if(code==="monthly") kpi=\`<div class="c-kpi"><div>제출 ✓<b>\${fmt(s.submitted)} / \${fmt(s.items)}</b></div><div>미제출<b>\${fmt(s.missing)}</b></div><div>변경사항<b>\${fmt(s.changes)}</b></div></div>\`;
      const w=(r.warnings||[]).length?\`<div class="c-warn"><b>확인 필요 \${r.warnings.length}건</b><br>\${r.warnings.map(x=>"· "+x).join("<br>")}</div>\`:"";
      const e=(r.errors||[]).length?\`<div class="c-err"><b>저장되지 않았습니다</b><br>\${r.errors.map(x=>"· "+x).join("<br>")}</div>\`:"";
      el.innerHTML=(r.status==="error"?"":\`<div class="c-ok">저장되었습니다. 관리자가 검토합니다.</div>\`)+kpi+w+e;
    }
    async function upload(code, periodId, fileId, memoId, btnId, resId){
      if(!requireName()) return; let period=$(periodId).value; const f=$(fileId).files[0]; if(!period||!f){ $(resId).innerHTML='<div class="c-err">기간과 파일을 선택하세요.</div>'; return; }
      if(code==="weekly") period=mondayOf(period);
      const btn=$(btnId); btn.disabled=true; $(resId).innerHTML='<div class="c-muted">업로드·검증 중…</div>';
      try{ const r=await api({action:"upload", report_code:code, period_key:period, memo: memoId?$(memoId).value.trim():""}, f); renderResult($(resId), r, code); $(fileId).value=""; if(memoId) $(memoId).value=""; refresh(); }
      catch(err){ $(resId).innerHTML=\`<div class="c-err">\${err.message}</div>\`; } finally{ btn.disabled=false; }
    }
    $("d-btn").onclick=()=>upload("daily","d-period","d-file","d-memo","d-btn","d-result");
    $("wt-btn").onclick=()=>upload("weekly","wt-period","w-file",null,"wt-btn","wt-result");
    // 주간 자료: 여러 파일을 report_code=auto 로 — 서버가 미수/통장/카드/급여를 식별하고 기준일을 월요일로 맞춤
    const WSUM = {wclose:["기간","매출 (파일 / 일일결산 합)","매입 (파일 / 일일 합, 보정 전)","보정한 날","새로 만든 날","일일결산 없는 날"], ar:["미수 합계","전표 건수","7일 초과","30일 초과","상위 거래처"], bank:["기간","입금 합계","출금 합계","마지막 잔액","최저 잔액"], card:["파일","비고"], payroll:["대상월","인원","지급총액","실지급액","가린 셀"]};
    $("w-btn").onclick=async()=>{
      if(!requireName()) return; const files=[...$("w-files").files]; const period=$("w-period").value; if(!files.length||!period){ $("w-result").innerHTML='<div class="c-err">기준일과 파일을 선택하세요.</div>'; return; }
      const btn=$("w-btn"); btn.disabled=true; const lines=[]; $("w-result").innerHTML='<div class="c-muted">업로드·검증 중…</div>';
      for(const f of files){ try{ const r=await api({action:"upload", report_code:"auto", period_key:mondayOf(period), memo:$("w-memo").value.trim()}, f); const s=r.summary||{}; const keys=WSUM[r.report_code]||Object.keys(s).filter(k=>!["warnings","errors"].includes(k)).slice(0,5);
          const kv=keys.filter(k=>s[k]!==undefined&&s[k]!==null).map(k=>\`\${k} <b>\${typeof s[k]==="number"?fmt(s[k]):s[k]}</b>\`).join(" · ");
          lines.push(\`<div class="\${r.status==="error"?"c-err":"c-ok"}"><b>\${f.name}</b> → \${LAB[r.report_code]||r.report_code} (\${r.period_key})\${kv?\`<br><span style="font-weight:400">\${kv}</span>\`:""}\${(r.warnings||[]).length?\`<br><span class="c-muted">확인: \${r.warnings.join(" / ")}</span>\`:""}\${(r.errors||[]).length?\`<br><span class="c-red">\${r.errors.join(" / ")}</span>\`:""}</div>\`); }
        catch(err){ lines.push(\`<div class="c-err"><b>\${f.name}</b> → \${err.message}</div>\`); } $("w-result").innerHTML=lines.join(""); }
      $("w-files").value=""; $("w-memo").value=""; btn.disabled=false; refresh();
    };
    $("m-btn").onclick=()=>upload("monthly","m-period","m-file",null,"m-btn","m-result");
    $("p-btn").onclick=async()=>{
      if(!requireName()) return; const files=[...$("p-file").files]; const period=$("m-period").value; if(!files.length||!period){ $("p-result").innerHTML='<div class="c-err">대상월과 파일을 선택하세요.</div>'; return; }
      const btn=$("p-btn"); btn.disabled=true; const lines=[]; $("p-result").innerHTML="";
      for(const f of files){ try{ const r=await api({action:"upload", report_code:"package", period_key:period}, f); const s=r.summary||{}; lines.push(\`<div class="\${r.status==="error"?"c-err":"c-ok"}">\${f.name} → \${r.report_code==="payroll"?\`급여대장 \${r.period_key} · 인원 \${fmt(s["인원"])} · 지급총액 \${fmt(s["지급총액"])} · 실지급 \${fmt(s["실지급액"])} · 주민번호 가림 \${fmt(s["가린 셀"])}셀\${s["적재한 달"]?\` · 적재 \${s["적재한 달"]}\`:""}\`:r.report_code==="mclose"?\`월결산 \${r.period_key} · 거래일 \${fmt(s["영업일(거래일)"])}일 · 매출 \${fmt(s["매출(VAT 포함)"])} · 입고/출고 \${s["입고 / 출고"]||"-"} · 공임 \${s["공임 비중"]||"-"} · 매입 \${fmt(s["매입"])} → 경영 판단 월별 집계에 반영\`:(s.checklist_item?\`체크리스트 \${s.checklist_item}. \${s.checklist_name}\`:"저장(항목 미식별)")}\${(r.warnings||[]).length?\`<br><span class="c-muted">\${r.warnings.join(" / ")}</span>\`:""}\${(r.errors||[]).length?\`<br><span class="c-red">\${r.errors.join(" / ")}</span>\`:""}</div>\`); }
        catch(err){ lines.push(\`<div class="c-err">\${f.name} → \${err.message}</div>\`); } $("p-result").innerHTML=lines.join(""); }
      $("p-file").value=""; btn.disabled=false; refresh();
    }
    async function loadMonth(){
      if(name().length<2) return;
      try{ const d=await api({action:"month_status", month:$("m-period").value});
        const items=d.items.map(i=>\`<tr><td>\${i.item_no}</td><td>\${i.item_name}</td><td>\${(i.submitted||"").startsWith("✓")?'<span class="c-ok-i">✓</span>':(i.submitted==="해당없음"?'<span class="c-muted">해당없음</span>':'<span class="c-no-i">미제출</span>')}</td><td class="c-muted">\${i.note||""}</td></tr>\`).join("");
        const done=d.items.filter(i=>(i.submitted||"").startsWith("✓")).length;
        $("m-status").innerHTML=\`<div style="margin-bottom:6px;color:#111827"><b>\${d.branch} · \${d.month}</b> — 제출 \${done} / 15 · 원본 파일 \${d.package_files.length}개\${d.checklist_upload?\` · 체크리스트 파일 \${dt(d.checklist_upload.uploaded_at)} (\${ST[d.checklist_upload.status]})\`:" · 체크리스트 파일 미제출"}</div><table><tr><th>No</th><th>자료</th><th>제출</th><th>파일</th></tr>\${items}</table>\`;
      }catch(e){ $("m-status").innerHTML=\`<span style="color:#b91c1c">\${e.message}</span>\`; }
    }
    async function loadHistory(){
      if(name().length<2){ $("cfo-history").textContent="작성자 이름을 입력하면 표시됩니다."; return; }
      try{ const d=await api({action:"history"}); const ups=d.uploads||[];
        const last=(code)=>{ const u=ups.find(x=>x.report_code===code); return u?\`최근 제출: \${dt(u.uploaded_at)} · \${u.period_key} · <span class="c-badge b-\${u.status}">\${ST[u.status]}</span>\${u.review_note?\` · 관리자: \${u.review_note}\`:""}\`:"최근 제출: 없음"; };
        $("d-last").innerHTML=last("daily"); const lw=(()=>{ const u=ups.find(x=>["wclose","ar","bank","card","weekly"].includes(x.report_code)); return u?\`최근 제출: \${dt(u.uploaded_at)} · \${u.period_key} · \${LAB[u.report_code]||u.report_code} · <span class="c-badge b-\${u.status}">\${ST[u.status]}</span>\${u.review_note?\` · 관리자: \${u.review_note}\`:""}\`:"최근 제출: 없음"; })(); $("w-last").innerHTML=lw;
        $("cfo-history").innerHTML = ups.length ? \`<table><tr><th>일시</th><th>구분</th><th>기간</th><th>파일</th><th>상태</th><th>관리자 메모</th></tr>\`+ups.map(u=>\`<tr><td>\${dt(u.uploaded_at)}</td><td>\${LAB[u.report_code]||u.report_code}</td><td>\${u.period_key}</td><td>\${u.file_name}</td><td><span class="c-badge b-\${u.status}">\${ST[u.status]||u.status}</span></td><td>\${u.review_note||u.parse_error||""}</td></tr>\`).join("")+\`</table>\` : '<span class="c-muted">아직 업로드가 없습니다.</span>';
      }catch(e){ $("cfo-history").innerHTML=\`<span style="color:#b91c1c">\${e.message}</span>\`; }
    }
    function refresh(){ loadHistory(); loadMonth(); }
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

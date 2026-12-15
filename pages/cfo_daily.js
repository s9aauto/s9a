/* S9 일일결산 입력 (지점 직원용) — jsDelivr 로더용 (원본 cfo_daily.html · 옮김 2026-12-15)
   아임웹 /s9_cfo_daily 페이지 코드 위젯에는 아래 줄만 둡니다 (첫 줄 = 화면을 그릴 자리. 키는 자리 div와 설정 줄 두 곳에 같이 넣어, 아임웹이 한쪽을 지워도 동작).
     <div id="s9-cfo_daily" data-cfg='{"cfoUploadKey":"(값)"}'></div>
     <script>window.S9_CFG=Object.assign(window.S9_CFG||{},{cfoUploadKey:"(값)"});</script>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/cfo_daily.js"></script>
   · 키·비밀번호는 이 저장소에 없습니다. 아임웹 설정 줄(window.S9_CFG, 또는 자리 div의 data-cfg)에서만 읽습니다. 설정이 늦게 실행돼도 최대 6초 기다립니다: cfoUploadKey(CFO 업로드 페이지 키)
   · 화면(CSS·HTML)과 동작(아래 원본 스크립트)은 원본 그대로입니다. 접근 제한은 아임웹 회원 등급으로 합니다.
   수정 후: git push → https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/cfo_daily.js */
(function () {
  'use strict';
  var NAME = "cfo_daily";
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
  var CSS = `    .cfo{font-family:"맑은 고딕","Malgun Gothic",Apple SD Gothic Neo,sans-serif;max-width:760px;margin:0 auto;padding:16px;color:#1f2937;font-size:15px;line-height:1.5;word-break:keep-all}
    .cfo h2{font-size:21px;margin:0 0 10px}.cfo h3{font-size:16px;margin:0 0 6px}
    .cfo .c-card{background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:16px;margin-bottom:14px;box-shadow:0 1px 2px rgba(0,0,0,.04)}
    .cfo .c-grp{border-left:6px solid #9ca3af}.cfo .c-grp.ops{border-left-color:#2563eb}.cfo .c-grp.sales{border-left-color:#16a34a}.cfo .c-grp.purchase{border-left-color:#9333ea}.cfo .c-grp.cash{border-left-color:#ea580c}
    .cfo label{display:block;font-size:12px;color:#6b7280;margin:8px 0 4px}
    .cfo input,.cfo select,.cfo textarea{width:100%;box-sizing:border-box;border:1px solid #d1d5db;border-radius:8px;padding:10px;font-size:15px;font-family:inherit;background:#fff}
    .cfo input.c-num{text-align:right;font-variant-numeric:tabular-nums}.cfo input.c-filled{background:#fefce8;border-color:#facc15}
    .cfo input[type=file]{padding:8px;background:#f9fafb}
    .cfo button{border:0;border-radius:8px;padding:10px 14px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit}
    .cfo .btn-p{background:#111827;color:#fff;width:100%;padding:12px}.cfo .btn-s{background:#f3f4f6;color:#111827;font-size:13px;padding:8px 12px}.cfo .btn-g{background:#16a34a;color:#fff;font-size:13px;padding:8px 12px}.cfo button:disabled{opacity:.5;cursor:default}
    .cfo .c-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}.cfo .c-row3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px}@media(max-width:520px){.cfo .c-row,.cfo .c-row3{grid-template-columns:1fr 1fr}}
    .cfo .c-badge{display:inline-block;padding:2px 8px;border-radius:999px;font-size:12px;font-weight:600;white-space:nowrap}
    .cfo .b-none{background:#e5e7eb;color:#374151}.cfo .b-submitted{background:#dbeafe;color:#1e40af}.cfo .b-ok{background:#dcfce7;color:#166534}.cfo .b-fix{background:#fee2e2;color:#991b1b}
    .cfo .c-muted{color:#6b7280;font-size:13px}.cfo .c-warn{background:#fffbeb;border:1px solid #fcd34d;border-radius:8px;padding:10px;margin-top:8px;font-size:13px}
    .cfo .c-err{background:#fef2f2;border:1px solid #fca5a5;border-radius:8px;padding:10px;margin-top:8px;font-size:13px}.cfo .c-ok{background:#f0fdf4;border:1px solid #86efac;border-radius:8px;padding:10px;margin-top:8px;font-size:13px}
    .cfo .c-fixbox{background:#fef2f2;border:2px solid #ef4444;border-radius:8px;padding:10px;margin:8px 0;font-size:14px}
    .cfo .c-top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
    .cfo .c-tools{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}.cfo .c-tools button{background:#eef2ff;color:#3730a3;font-size:13px;padding:8px 10px}.cfo .c-tools button.c-on{background:#3730a3;color:#fff}
    .cfo .c-helper{background:#f8fafc;border:1px dashed #cbd5e1;border-radius:8px;padding:10px;margin-bottom:8px}
    .cfo .c-thumb{max-width:100%;max-height:220px;border-radius:8px;border:1px solid #e5e7eb;margin-top:6px}
    .cfo .c-strip{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}.cfo .c-strip div{background:#f9fafb;border-radius:8px;padding:8px 10px;font-size:13px}.cfo .c-strip b{display:block;font-size:14px;color:#111827}
    .cfo table{width:100%;border-collapse:collapse;font-size:13px}.cfo th,.cfo td{border-bottom:1px solid #eee;padding:6px 5px;text-align:left;vertical-align:top}.cfo th{color:#6b7280;font-weight:600;font-size:12px}.cfo td.c-n,.cfo th.c-n{text-align:right;white-space:nowrap}
    .cfo .c-att{display:flex;gap:6px;align-items:center;flex-wrap:wrap;font-size:13px;margin-top:6px}.cfo .c-att a{color:#1d4ed8}
    .cfo .c-kpi{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px}.cfo .c-kpi div{background:#f9fafb;border-radius:8px;padding:8px;font-size:12px;color:#6b7280}.cfo .c-kpi b{display:block;font-size:15px;color:#111827}
    .cfo details summary{cursor:pointer;color:#374151;font-size:13px}
    .cfo .c-steps{margin:6px 0 0 18px;padding:0;font-size:14px;color:#374151}.cfo .c-steps li{margin:2px 0}
    .cfo .c-datebar{display:flex;gap:6px;align-items:center}.cfo .c-datebar input{width:auto;flex:1}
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
  var HTML = `<!-- S9모터스 일일결산 페이지 (지점 직원용) — v1.3 2026-11-02 (실제 하이웨이 내보내기 파일 검증: 카드사별·작업자별 집계 표시, 아임웹 CSS 충돌 수정(클래스 c- 접두·입력 글자색 고정)). 직원별 담당 그룹(입출고·작업 / 매출·수금 / 매입·재고 / 자금·잔액)을 직접 입력·붙여넣기·사진(OCR/AI)·파일 첨부로 등록.
     Imweb 코드 위젯에 그대로 붙여넣기. 접속 통제는 아임웹 페이지 권한. 페이지 키(UPLOAD_KEY)는 서버 호출 보호용. -->
<div id="cfo-daily" class="cfo">

  <div class="c-top"><h2>S9 일일결산</h2>
    <div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn-s" id="dy-help-btn" type="button">사용 설명</button>
      <a class="btn-s" style="text-decoration:none;display:inline-block" href="https://s9a.co.kr/s9_cfo">주간·월말 업로드</a>
      <a class="btn-s" style="text-decoration:none;display:inline-block;background:#111827;color:#fff" href="https://s9a.co.kr/s9_cfo_admin">관리자 →</a></div></div>

  <div class="c-card" id="dy-help" style="display:none">
    <div class="c-top"><h3>사용 설명</h3><button class="btn-s" id="dy-help-close" type="button">닫기</button></div>
    <ol class="c-steps">
      <li><b>이름·지점</b>을 적고 <b>날짜</b>를 고릅니다(기본 오늘). 내 담당 항목이 펼쳐지고, 다른 항목은 접혀 있습니다(필요하면 열어서 대신 입력 가능).</li>
      <li><b>가장 쉬운 방법</b>: 하이웨이 「일일결산」에서 조회일자를 그 날 하루로 맞추고 「엑셀 내보내기」 → 「하이웨이 결산 파일로 한 번에 채우기」에 올리면 ①②③이 채워집니다. 확인 후 「한 번에 저장」. 그 다음 ④ 지출계좌 잔액만 적으면 끝.</li>
      <li>그 밖의 방법 — <b>직접 입력</b> / <b>붙여넣기</b>(화면 글자를 복사해 붙이고 「추출」) / <b>사진·캡처</b>(「AI 판독」 또는 「OCR」). 읽힌 값은 노란 칸으로 표시되니 <b>확인 후 저장</b>하세요. 사진·파일은 증빙으로 같이 저장됩니다. 고객 이름이 보이는 매출 세부·입출금 내역 화면은 올리지 마세요(합계만 필요).</li>
      <li>금액은 <b>원 단위·VAT 포함</b>, 마이너스 통장 잔액은 음수(−). 매출·수금은 「입금합계 = 당일결제 + 외상수금 + 선입금 − 환불 = 현금 + 카드 + 이체」가 맞아야 합니다(다르면 노란 경고).</li>
      <li>같은 날 같은 항목을 다시 저장하면 덮어씁니다. 관리자가 <b>수정 요청</b>을 남기면 빨간 상자로 보이니 고쳐서 다시 저장하세요. 확인이 끝나면 초록 「확인」이 붙습니다.</li>
      <li>영수증·전표·캡처는 「파일 첨부」로 함께 올릴 수 있습니다(이미지·PDF·엑셀). 오류 메시지는 그대로 관리자에게 전달해 주세요.</li>
    </ol>
  </div>

  <div class="c-card">
    <div class="c-row"><div><label>작성자 이름</label><input id="dy-name" placeholder="예: 김상아" maxlength="20"></div>
      <div><label>지점</label><input id="dy-branch" list="dy-branches" placeholder="예: 광명점" maxlength="20"><datalist id="dy-branches"></datalist></div></div>
    <label>날짜</label><div class="c-datebar"><button class="btn-s" id="dy-prev" type="button">◀</button><input id="dy-date" type="date"><button class="btn-s" id="dy-next" type="button">▶</button><button class="btn-s" id="dy-today" type="button">오늘</button></div>
    <div class="c-muted" id="dy-msg" style="margin-top:6px">이름·지점은 이 브라우저에 자동 저장됩니다.</div>
  </div>

  <div class="c-card" id="dy-strip-card"><h3 id="dy-strip-title">오늘 제출 현황</h3><div class="c-strip" id="dy-strip"><div class="c-muted">이름을 입력하면 표시됩니다.</div></div></div>

  <div class="c-card" id="dy-import" style="border-left:6px solid #0f766e">
    <h3>하이웨이 결산 파일로 한 번에 채우기 <span class="c-muted" style="font-weight:400">(권장)</span></h3>
    <div class="c-muted">하이웨이 「일일결산」 화면에서 조회일자를 <b>그 날 하루</b>로 맞추고 「엑셀 내보내기」 → 그 파일을 올리면 ① 입출고 ② 매출·수금 ③ 매입 칸이 자동으로 채워집니다. 노란 칸을 확인한 뒤 「한 번에 저장」을 누르세요. 파일은 증빙으로 함께 저장됩니다.</div>
    <div class="c-row" style="margin-top:8px"><div><input type="file" id="dy-hw" accept=".xlsx,.xlsm,.xls"></div><div><button class="btn-p" id="dy-hw-btn" type="button">읽어서 칸 채우기</button></div></div>
    <div id="dy-hw-result"></div>
    <div id="dy-hw-save" style="margin-top:8px;display:none"><button class="btn-g" id="dy-hw-save-btn" type="button" style="width:100%;padding:12px;font-size:15px">채워진 항목(①②③) 한 번에 저장</button><div class="c-muted" style="margin-top:4px">④ 자금·잔액(지출계좌 잔액)은 아래에서 따로 입력·저장하세요.</div></div>
  </div>
  <div id="dy-groups"></div>
  <div class="c-card"><h3>이 날 합계</h3><div id="dy-close" class="c-muted">저장된 항목이 없습니다.</div></div>
  <div class="c-card"><h3>이번 달 내 제출 현황</h3><div id="dy-recent" class="c-muted">-</div></div>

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
    const UPLOAD_KEY = (window.S9_CFG && window.S9_CFG.cfoUploadKey) || "";   // 페이지 키 (서버 호출 보호용)
    const TESS_URL = "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js";
    const $ = id => document.getElementById(id);
    const fmt = n => (n===null||n===undefined||n==="") ? "-" : Number(n).toLocaleString("ko-KR");
    const pad = n => String(n).padStart(2,"0");
    const ymdL = d => \`\${d.getFullYear()}-\${pad(d.getMonth()+1)}-\${pad(d.getDate())}\`;
    const dt = s => s ? new Date(s).toLocaleString("ko-KR",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}) : "-";
    const esc = s => String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
    const ST = {none:"미입력",submitted:"제출",ok:"확인",fix:"수정 요청"};
    const DOW = ["일","월","화","수","목","금","토"];
    let META=null, DAY=null, BRANCHES=[];
    const name = () => $("dy-name").value.trim();
    const branch = () => $("dy-branch").value.trim() || (BRANCHES[0]||"본점");
    const date = () => $("dy-date").value;
    // 숫자: "1,234" "−1,234" "12만" → 정수
    function toNum(s, unit){ if(s===null||s===undefined) return null; let t=String(s).trim().replace(/[−–]/g,"-").replace(/[,\\s원]/g,""); if(t===""||t==="-") return null; let m=1; if(/만$/.test(t)||unit==="만"||unit==="만원"){ m=10000; t=t.replace(/만$/,""); } const n=Number(t); return Number.isFinite(n)?Math.round(n*m):null; }
    async function api(body, files){
      const headers = { "apikey": APIKEY, "x-cfo-key": UPLOAD_KEY }; let opts;
      body = { ...body, actor_name: name(), branch: body.branch===undefined ? branch() : body.branch };
      if(files && files.length){ const fd=new FormData(); Object.entries(body).forEach(([k,v])=>fd.append(k, v==null?"":(typeof v==="object"?JSON.stringify(v):v))); files.forEach(f=>fd.append("file", f, f.name)); opts={method:"POST", headers, body:fd}; }
      else { headers["Content-Type"]="application/json"; opts={method:"POST", headers, body:JSON.stringify(body)}; }
      const res = await fetch(FN, opts); let j={}; try{ j=await res.json(); }catch(_){ j={error:"서버 응답 오류 "+res.status}; }
      if(!res.ok || j.error) throw new Error(j.error || ("HTTP "+res.status)); return j;
    }
    // ---------- 텍스트에서 항목 값 추출 (붙여넣기·OCR 공용)
    function extractFields(text, fields){
      const lines = String(text||"").replace(/\\r/g,"\\n").split("\\n").map(l=>l.trim()).filter(Boolean);
      const out = {}, hits = {};
      for(const f of fields.filter(f=>f.type!=="text")){
        let best=null;
        const aliases=[...(f.aliases||[])].sort((a,b)=>b.length-a.length);
        for(const alias of aliases){
          const a = alias.replace(/[.*+?^\${}()|[\\]\\\\\\/]/g,"\\\\$&").replace(/\\s+/g,"\\\\s*");
          // 라벨 바로 뒤에 붙은 접미(액·대수·합계 등 2자 이내)만 허용, 그 다음 구분자(: = 원) 후 숫자
          const re = new RegExp("(^|[^가-힣A-Za-z])"+a+"(?:[가-힣]{0,2})?\\\\s*[:：=]?\\\\s*([−\\\\-]?[\\\\d,]+(?:\\\\.\\\\d+)?)\\\\s*(만원|만|원)?", "i");
          for(let i=0;i<lines.length;i++){ const m=lines[i].match(re); if(m){ const v=toNum(m[2], m[3]); if(v===null) continue; const score=alias.length*10 + (m.index===0?5:0) - i*0.01; if(!best||score>best.score) best={v,score,alias,line:lines[i],pos:m.index+m[0].lastIndexOf(m[2])}; } }
        }
        if(best){ out[f.key]=best.v; hits[f.key]=best; }
      }
      // 같은 줄·같은 숫자를 두 항목이 잡으면(예: "카드 합계" → 카드 / 단말기 합계) 더 긴 라벨 쪽만 남김
      const byLine={}; for(const [k,h] of Object.entries(hits)){ const id=h.line+"|"+h.pos; (byLine[id]=byLine[id]||[]).push(k); }
      for(const keys of Object.values(byLine)){ if(keys.length<2) continue; const keep=keys.sort((a,b)=>hits[b].alias.length-hits[a].alias.length)[0]; for(const k of keys) if(k!==keep){ delete out[k]; delete hits[k]; } }
      return {values:out, hits};
    }
    // ---------- 화면
    $("dy-name").value = localStorage.getItem("s9cfo-name")||""; $("dy-branch").value = localStorage.getItem("s9cfo-branch")||"";
    $("dy-date").value = ymdL(new Date());
    ["dy-name","dy-branch"].forEach(id=>$(id).addEventListener("change", ()=>{ localStorage.setItem("s9cfo-name", name()); localStorage.setItem("s9cfo-branch", $("dy-branch").value.trim()); init(); }));
    $("dy-date").addEventListener("change", loadDay);
    $("dy-prev").onclick=()=>shift(-1); $("dy-next").onclick=()=>shift(1); $("dy-today").onclick=()=>{ $("dy-date").value=ymdL(new Date()); loadDay(); };
    function shift(n){ const d=new Date(date()+"T00:00:00"); d.setDate(d.getDate()+n); $("dy-date").value=ymdL(d); loadDay(); }
    $("dy-help-btn").onclick=()=>{ const h=$("dy-help"); h.style.display=h.style.display==="none"?"":"none"; }; $("dy-help-close").onclick=()=>{ $("dy-help").style.display="none"; };
    async function init(){
      try{ const me=await api({action:"me", branch:null}); BRANCHES=me.branches||[]; $("dy-branches").innerHTML=BRANCHES.map(b=>\`<option value="\${esc(b)}">\`).join(""); if(!$("dy-branch").value && BRANCHES[0]) $("dy-branch").value=BRANCHES[0]; }
      catch(e){ $("dy-msg").innerHTML=\`<span style="color:#b91c1c">\${esc(e.message)}</span>\`; return; }
      if(name().length<2){ $("dy-msg").innerHTML='<span style="color:#b91c1c">작성자 이름을 입력하세요(2자 이상).</span>'; return; }
      try{ META=await api({action:"daily_meta"}); $("dy-msg").textContent=\`\${branch()} · 내 담당: \${META.groups.filter(g=>META.my_groups.includes(g.code)).map(g=>g.label).join(", ")||"없음"}\${META.ai_ocr?" · AI 판독 사용 가능":" · 사진은 브라우저 OCR"}\`; }
      catch(e){ $("dy-msg").innerHTML=\`<span style="color:#b91c1c">\${esc(e.message)}</span>\`; return; }
      await loadDay(); loadRecent();
    }
    async function loadDay(){
      if(!META||name().length<2) return;
      try{ DAY=await api({action:"daily_get", d:date()}); }catch(e){ $("dy-groups").innerHTML=\`<div class="c-err">\${esc(e.message)}</div>\`; return; }
      const d=new Date(date()+"T00:00:00"); $("dy-strip-title").textContent=\`\${date()} (\${DOW[d.getDay()]}) 제출 현황\`;
      $("dy-strip").innerHTML = META.groups.map(g=>{ const e=(DAY.entries||[]).find(x=>x.group_code===g.code); const r=(META.roles||[]).find(x=>x.group_code===g.code); const st=e?e.status:"none";
        return \`<div>\${esc(g.label)}<b><span class="c-badge b-\${st}">\${ST[st]}</span></b><span class="c-muted">담당 \${esc((r&&r.assignees||[]).join(", ")||"미지정")}\${e&&e.actor_name?\` · \${esc(e.actor_name)} \${dt(e.updated_at)}\`:""}</span></div>\`; }).join("")
        + (DAY.check?\`<div>관리자 일일 확인<b><span class="c-badge b-\${DAY.check.status}">\${DAY.check.status==="ok"?"확인 완료":"보완 요청"}</span></b><span class="c-muted">\${esc(DAY.check.note||"")}</span></div>\`:"");
      renderGroups(); renderClose(DAY.close);
    }
    function renderGroups(){
      const html = META.groups.map(g=>{
        const e=(DAY.entries||[]).find(x=>x.group_code===g.code); const mine=META.my_groups.includes(g.code); const st=e?e.status:"none"; const data=(e&&e.data)||{};
        const fields = g.fields.map(f=>{ const v=data[f.key]; if(f.type==="text") return \`<div style="grid-column:1/-1"><label>\${esc(f.label)}</label><input data-k="\${f.key}" data-t="text" value="\${esc(v??"")}" maxlength="500"></div>\`;
          return \`<div><label>\${esc(f.label)}</label><input class="c-num" data-k="\${f.key}" data-t="\${f.type}" inputmode="numeric" value="\${v===null||v===undefined?"":Number(v).toLocaleString("ko-KR")}" placeholder="\${f.type==="int"?"건":"원"}"></div>\`; }).join("");
        const atts = (e&&e.attachments||[]).map(a=>\`<span>📎 <a href="#" data-open="\${esc(a.path)}">\${esc(a.name)}</a> <a href="#" data-del="\${esc(a.path)}" data-eid="\${e.id}" style="color:#b91c1c">✕</a></span>\`).join("");
        return \`<div class="c-card c-grp \${g.code}" data-g="\${g.code}"><details \${mine||st==="fix"?"open":""}><summary><b style="font-size:16px">\${esc(g.label)}</b> <span class="c-badge b-\${st}">\${ST[st]}</span> \${mine?'<span class="c-muted">· 내 담당</span>':'<span class="c-muted">· 다른 담당 (열어서 대신 입력 가능)</span>'}</summary>
          \${st==="fix"&&e&&e.review_note?\`<div class="c-fixbox"><b>관리자 수정 요청</b> — \${esc(e.review_note)}<div class="c-muted">\${esc(e.reviewer_name||"")} \${dt(e.reviewed_at)}</div></div>\`:""}
          \${st==="ok"?\`<div class="c-ok">관리자 확인 완료 \${esc(e.reviewer_name||"")} \${dt(e.reviewed_at)}\${e.review_note?" — "+esc(e.review_note):""}</div>\`:""}
          <div class="c-muted" style="margin:6px 0">\${esc(g.hint||"")}</div>
          <div class="c-tools"><button type="button" data-tool="paste">📋 붙여넣기로 채우기</button><button type="button" data-tool="photo">📷 사진·캡처로 채우기</button><button type="button" data-tool="file">📎 파일 첨부</button></div>
          <div class="c-helper" data-helper="paste" style="display:none"><label>정비 프로그램·은행 앱 화면의 글자를 복사해 붙여넣으세요 (라벨과 숫자가 같은 줄에 있으면 읽힙니다)</label><textarea rows="4" data-paste placeholder="예) 입고 7 출고 7&#10;정비매출 현금 1,500,000 카드 614,130 은행 0 합계 2,114,130"></textarea><div style="margin-top:6px"><button class="btn-s" type="button" data-act="extract">추출 → 칸 채우기</button> <span class="c-muted" data-paste-msg></span></div></div>
          <div class="c-helper" data-helper="photo" style="display:none"><label>화면 캡처·사진 (휴대폰은 카메라 바로 촬영 가능)</label><input type="file" accept="image/*" data-photo><img data-thumb class="c-thumb" style="display:none"><div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap">\${META.ai_ocr?'<button class="btn-g" type="button" data-act="ai">✨ AI 판독</button>':''}<button class="btn-s" type="button" data-act="ocr">OCR (브라우저)</button><label style="display:inline-flex;align-items:center;gap:4px;margin:0;font-size:13px;color:#374151"><input type="checkbox" data-attach-photo checked style="width:auto"> 사진을 증빙으로 첨부</label></div><div class="c-muted" data-photo-msg style="margin-top:4px"></div><details style="margin-top:6px"><summary>읽은 글자 보기</summary><pre data-ocr-text style="white-space:pre-wrap;font-size:12px;background:#f3f4f6;padding:8px;border-radius:6px;max-height:160px;overflow:auto"></pre></details></div>
          <div class="c-helper" data-helper="file" style="display:none"><label>증빙 파일 (이미지·PDF·엑셀, 여러 개 가능)</label><input type="file" multiple data-files accept="image/*,.pdf,.xlsx,.xls,.csv"></div>
          <div class="c-row">\${fields}</div>
          <label>메모</label><input data-note value="\${esc(e&&e.note||"")}" maxlength="500" placeholder="관리자에게 남길 말">
          \${atts?\`<div class="c-att">\${atts}</div>\`:""}
          <div style="margin-top:10px"><button class="btn-p" type="button" data-act="save">저장 (\${esc(g.label)})</button></div>
          <div data-result></div></details></div>\`; }).join("");
      $("dy-groups").innerHTML=html;
      // 이벤트
      $("dy-groups").querySelectorAll("input.c-num").forEach(inp=>{ inp.addEventListener("blur", ()=>{ const v=toNum(inp.value); inp.value=v===null?"":v.toLocaleString("ko-KR"); }); });
      $("dy-groups").querySelectorAll("[data-tool]").forEach(b=>b.addEventListener("click", ()=>{ const card=b.closest(".c-grp"); const key=b.dataset.tool; card.querySelectorAll("[data-helper]").forEach(h=>{ h.style.display = h.dataset.helper===key && h.style.display==="none" ? "" : "none"; }); card.querySelectorAll("[data-tool]").forEach(x=>x.classList.toggle("c-on", x===b && card.querySelector(\`[data-helper="\${key}"]\`).style.display!=="none")); }));
      $("dy-groups").querySelectorAll("[data-photo]").forEach(inp=>inp.addEventListener("change", ()=>{ const card=inp.closest(".c-grp"); const img=card.querySelector("[data-thumb]"); const f=inp.files[0]; if(!f){ img.style.display="none"; return; } img.src=URL.createObjectURL(f); img.style.display=""; card.querySelector("[data-photo-msg]").textContent="사진 선택됨 — 「AI 판독」 또는 「OCR」을 누르세요."; }));
      $("dy-groups").querySelectorAll("[data-act]").forEach(b=>b.addEventListener("click", ()=>act(b)));
      $("dy-groups").querySelectorAll("[data-open]").forEach(a=>a.addEventListener("click", async ev=>{ ev.preventDefault(); try{ const r=await api({action:"signed_url", path:a.dataset.open}); window.open(r.url,"_blank"); }catch(e){ alert(e.message); } }));
      $("dy-groups").querySelectorAll("[data-del]").forEach(a=>a.addEventListener("click", async ev=>{ ev.preventDefault(); if(!confirm("첨부를 삭제할까요?")) return; try{ await api({action:"daily_delete_attachment", entry_id:Number(a.dataset.eid), path:a.dataset.del}); loadDay(); }catch(e){ alert(e.message); } }));
    }
    function fill(card, values, hits){
      let n=0; card.querySelectorAll("input[data-k]").forEach(inp=>{ const k=inp.dataset.k; if(values[k]!==undefined && values[k]!==null){ inp.value=Number(values[k]).toLocaleString("ko-KR"); inp.classList.add("c-filled"); n++; } });
      return n;
    }
    function readForm(card){ const data={}; card.querySelectorAll("input[data-k]").forEach(inp=>{ data[inp.dataset.k] = inp.dataset.t==="text" ? (inp.value.trim()||null) : toNum(inp.value); }); return data; }
    async function act(b){
      const card=b.closest(".c-grp"); const code=card.dataset.g; const g=META.groups.find(x=>x.code===code); const res=card.querySelector("[data-result]"); const a=b.dataset.act;
      if(a==="extract"){ const t=card.querySelector("[data-paste]").value; const {values,hits}=extractFields(t, g.fields); const n=fill(card, values, hits); if(n) card.dataset.src="paste"; card.querySelector("[data-paste-msg]").textContent = n?\`\${n}개 칸을 채웠습니다 — 값을 확인하고 저장하세요.\`:"읽힌 항목이 없습니다. 라벨(예: 입고, 현금, 카드)과 숫자가 같은 줄에 오도록 붙여넣어 주세요."; return; }
      if(a==="ocr"||a==="ai"){ const f=card.querySelector("[data-photo]").files[0]; const msg=card.querySelector("[data-photo-msg]"); if(!f){ msg.textContent="먼저 사진을 선택하세요."; return; } b.disabled=true;
        try{ let text="", values=null;
          if(a==="ai"){ msg.textContent="AI가 읽는 중…"; const {b64,mime}=await shrink(f); const r=await api({action:"ocr_ai", group_code:code, image_b64:b64, mime}); values=r.values; text=r.text||""; }
          else { msg.textContent="OCR 준비 중(처음엔 언어 파일 내려받기로 30초 정도 걸립니다)…"; await loadTess(); const worker=await Tesseract.createWorker("kor+eng", 1, {logger:m=>{ if(m.status==="recognizing text") msg.textContent=\`글자 읽는 중 \${Math.round((m.progress||0)*100)}%\`; }}); const r=await worker.recognize(f); await worker.terminate(); text=r.data.text||""; values=extractFields(text, g.fields).values; }
          card.querySelector("[data-ocr-text]").textContent=text; const n=fill(card, values||{}, {}); if(n) card.dataset.src=a;
          msg.textContent = n?\`\${n}개 칸을 채웠습니다 — 노란 칸의 값을 확인하고 저장하세요.\`:"숫자를 찾지 못했습니다. 「읽은 글자 보기」를 확인하고 직접 입력하거나 더 선명한 캡처를 올려 주세요.";
        }catch(e){ msg.textContent="실패: "+e.message; } finally{ b.disabled=false; } return; }
      if(a==="save"){ if(name().length<2){ res.innerHTML='<div class="c-err">작성자 이름을 입력하세요.</div>'; return; }
        const data=readForm(card); const files=[]; const ph=card.querySelector("[data-photo]"); if(ph&&ph.files[0]&&card.querySelector("[data-attach-photo]").checked) files.push(ph.files[0]); const fl=card.querySelector("[data-files]"); if(fl) files.push(...fl.files);
        const src = card.dataset.src || "form";
        b.disabled=true; res.innerHTML='<div class="c-muted">저장 중…</div>';
        try{ const r=await api({action:"daily_save", d:date(), group_code:code, data, source:src, note:card.querySelector("[data-note]").value.trim()}, files);
          res.innerHTML=\`<div class="c-ok">저장되었습니다 (\${esc(g.label)} · \${date()}). 관리자가 확인합니다.</div>\`+((r.warnings||[]).length?\`<div class="c-warn"><b>확인 필요</b><br>\${r.warnings.map(w=>"· "+esc(w)).join("<br>")}</div>\`:"");
          renderClose(r.close); await loadDay(); loadRecent(); const nres=$("dy-groups").querySelector(\`.c-grp[data-g="\${code}"] [data-result]\`); if(nres) nres.innerHTML=res.innerHTML;
        }catch(e){ res.innerHTML=\`<div class="c-err">\${esc(e.message)}</div>\`; b.disabled=false; } }
    }
    function renderClose(c){ if(!c){ $("dy-close").innerHTML='<span class="c-muted">저장된 항목이 없습니다.</span>'; return; }
      const by=(c.cash||0)+(c.card||0)+(c.transfer||0); const mismatch = c.receipt_total!==null && c.receipt_total!==undefined && (c.cash!==null||c.card!==null||c.transfer!==null) && c.receipt_total!==by;
      $("dy-close").innerHTML=\`<div class="c-kpi"><div>입고 / 출고<b>\${fmt(c.intake)} / \${fmt(c.released)}</b></div><div>매출 청구<b>\${fmt(c.sales)}</b></div><div>입금합계<b class="\${mismatch?'':''}" style="\${mismatch?'color:#b91c1c':''}">\${fmt(c.receipt_total)}</b></div><div>현금+카드+이체<b>\${fmt(by)}</b></div><div>당일결제 / 외상수금<b>\${fmt(c.paid_same_day)} / \${fmt(c.ar_collected)}</b></div><div>지출계좌 잔액<b style="\${(c.expense_acct_balance??0)<-20000000?'color:#b91c1c':''}">\${fmt(c.expense_acct_balance)}</b></div><div>매입 요청 / 금액<b>\${fmt(c.purchase_requests)} / \${fmt(c.purchase_amount)}</b></div></div>\${mismatch?'<div class="c-warn">입금합계와 결제수단 합이 다릅니다 — 매출·수금 항목을 확인하세요.</div>':""}\${c.note?\`<div class="c-muted" style="margin-top:6px">\${esc(c.note)}</div>\`:""}\`; }
    async function loadRecent(){
      try{ const m=await api({action:"daily_matrix", month:date().slice(0,7)}); const days=[...new Set([...(m.entries||[]).map(e=>e.d)])].sort().reverse().slice(0,10);
        if(!days.length){ $("dy-recent").textContent="이번 달 제출 없음"; return; }
        $("dy-recent").innerHTML=\`<table><tr><th>날짜</th>\${m.groups.map(g=>\`<th>\${esc(g.label)}</th>\`).join("")}<th class="c-n">매출</th><th class="c-n">지출계좌</th></tr>\`+days.map(d=>{ const c=(m.closes||[]).find(x=>x.d===d)||{}; const chk=(m.checks||[]).find(x=>x.period_type==="day"&&x.period_key===d);
          return \`<tr><td>\${d.slice(5)}\${chk?\` <span class="c-badge b-\${chk.status}">\${chk.status==="ok"?"확인":"보완"}</span>\`:""}</td>\${m.groups.map(g=>{ const e=(m.entries||[]).find(x=>x.d===d&&x.group_code===g.code); return \`<td><span class="c-badge b-\${e?e.status:"none"}">\${ST[e?e.status:"none"]}</span>\${e&&e.status==="fix"&&e.review_note?\`<div class="c-muted">\${esc(e.review_note)}</div>\`:""}</td>\`; }).join("")}<td class="c-n">\${fmt(c.sales)}</td><td class="c-n">\${fmt(c.expense_acct_balance)}</td></tr>\`; }).join("")+\`</table>\`;
      }catch(e){ $("dy-recent").textContent=e.message; }
    }
    // ---------- 하이웨이 결산 엑셀 → ①②③ 자동 채움 → 일괄 저장
    let HW_FILE=null, HW_GROUPS=[], HW_EXTRA=null;
    $("dy-hw-btn").onclick=async()=>{
      const f=$("dy-hw").files[0]; const res=$("dy-hw-result");
      if(!META||name().length<2){ res.innerHTML='<div class="c-err">작성자 이름을 먼저 입력하세요.</div>'; return; }
      if(!f){ res.innerHTML='<div class="c-err">엑셀 파일을 선택하세요 (하이웨이 일일결산 → 엑셀 내보내기).</div>'; return; }
      $("dy-hw-btn").disabled=true; res.innerHTML='<div class="c-muted">파일을 읽는 중…</div>'; $("dy-hw-save").style.display="none";
      try{ const r=await api({action:"daily_import", d:date()}, [f]);
        if(r.errors&&r.errors.length){ res.innerHTML=\`<div class="c-err"><b>읽지 못했습니다</b><br>\${r.errors.map(x=>"· "+esc(x)).join("<br>")}</div>\`; return; }
        HW_FILE=f; HW_GROUPS=[]; HW_EXTRA=null; let total=0;
        for(const g of ["ops","sales","purchase"]){ const card=$("dy-groups").querySelector(\`.c-grp[data-g="\${g}"]\`); if(!card||!r.values[g]) continue; const n=fill(card, r.values[g], {}); if(n){ total+=n; HW_GROUPS.push(g); card.dataset.src="excel"; card.querySelector("details").open=true; } }
        const v=r.values, i=r.info||{}, fl=i.flows||null, cb=i.card_by_brand||null, bw=i.by_worker||null, vp=i.vendor_payments||null;
        if(fl||cb||bw||vp) HW_EXTRA={ flows: fl||undefined, card_by_brand: cb||undefined, by_worker: bw||undefined, vendor_payments: vp||undefined, discounts: i.discounts||undefined, import_warnings: r.warnings||[], file: f.name };
        const cardHtml = cb ? \`<details style="margin-top:8px"><summary>카드사별 매출 — \${cb.total?cb.total.sales_count:0}건 \${fmt(cb.total&&cb.total.sales_amount)}\${cb.total&&cb.total.unsettled_amount?\` · 미정산 \${fmt(cb.total.unsettled_amount)}\`:""}</summary>
            <table style="margin-top:6px"><tr><th>카드사</th><th class="c-n">건수</th><th class="c-n">매출액</th><th class="c-n">정산 입금</th><th class="c-n">미정산</th></tr>\${(cb.brands||[]).map(x=>\`<tr><td>\${esc(x.brand)}</td><td class="c-n">\${x.sales_count}</td><td class="c-n">\${fmt(x.sales_amount)}</td><td class="c-n">\${fmt(x.settled_amount)}</td><td class="c-n">\${fmt(x.unsettled_amount)}</td></tr>\`).join("")}</table>
            <div class="c-muted">단말기 일마감 영수증의 카드사별 합계와 비교할 때 쓰세요.</div></details>\` : "";
        const workerHtml = bw ? \`<details style="margin-top:8px"><summary>작업자별 매출 — \${bw.length}명</summary><table style="margin-top:6px"><tr><th>작업자</th><th class="c-n">작업</th><th class="c-n">부품</th><th class="c-n">공임</th><th class="c-n">합계</th><th class="c-n">비중</th></tr>\${bw.map(x=>\`<tr><td>\${esc(x.name)}</td><td class="c-n">\${x.jobs}</td><td class="c-n">\${fmt(x.parts)}</td><td class="c-n">\${fmt(x.labor)}</td><td class="c-n">\${fmt(x.total)}</td><td class="c-n">\${x.share==null?"-":x.share+"%"}</td></tr>\`).join("")}</table></details>\` : "";
        const flowsHtml = fl ? \`<details style="margin-top:8px"><summary>입출금 내역 요약 (결제종류·업체별) — 입금 \${fmt(fl.in_total)} / 출금 \${fmt(fl.out_total)}</summary>
            <div class="c-row" style="margin-top:6px"><div><b style="font-size:13px">입금 (결제종류별)</b><table>\${Object.entries(fl.in_by_kind||{}).map(([k,a])=>\`<tr><td>\${esc(k.replace(":"," · "))}</td><td class="c-n">\${fmt(a)}</td></tr>\`).join("")}</table></div>
            <div><b style="font-size:13px">출금 (계정별)</b><table>\${Object.entries(fl.out_by_account||{}).map(([k,a])=>\`<tr><td>\${esc(k)} <span class="c-muted">\${a.count}건</span></td><td class="c-n">\${fmt(a.amount)}</td></tr>\`).join("")}</table></div></div>
            \${(fl.out_items||[]).length?\`<div class="c-muted" style="margin-top:6px">업체별 출금: \${fl.out_items.map(x=>\`\${esc(x.account)}·\${esc(x.vendor)} \${fmt(x.amount)}\${x.brand?" ("+esc(x.brand)+")":""}\`).join(" / ")}</div>\`:""}
            \${fl.ar_aging&&fl.ar_aging.count?\`<div class="c-muted">외상 수금 \${fl.ar_aging.count}건 \${fmt(fl.ar_aging.amount)} · 최대 \${fl.ar_aging.max_days}일 경과\${fl.ar_aging.over7_count?\` · <span style="color:#b91c1c">7일 초과 \${fl.ar_aging.over7_count}건 \${fmt(fl.ar_aging.over7_amount)}</span>\`:""}</div>\`:""}</details>\` : "";
        res.innerHTML=\`<div class="c-ok"><b>\${esc(f.name)}</b> — \${total}개 칸을 채웠습니다. 아래 노란 칸을 확인하세요.</div>
          <div class="c-kpi" style="margin-top:8px"><div>입고 / 출고<b>\${fmt(v.ops&&v.ops.intake)} / \${fmt(v.ops&&v.ops.released)}</b></div><div>매출 청구<b>\${fmt(v.sales&&v.sales.sales)}</b></div><div>당일결제 / 외상수금<b>\${fmt(v.sales&&v.sales.paid_same_day)} / \${fmt(v.sales&&v.sales.ar_collected)}</b></div><div>선입금 수령<b>\${fmt(v.sales&&v.sales.deposit_in)}</b></div><div>현금 / 카드 / 은행<b style="font-size:13px">\${fmt(v.sales&&v.sales.cash)} / \${fmt(v.sales&&v.sales.card)} / \${fmt(v.sales&&v.sales.transfer)}</b></div><div>매입 금액 / 전표<b>\${fmt(v.purchase&&v.purchase.purchase_amount)} / \${fmt(v.purchase&&v.purchase.purchase_requests)}</b></div><div>프로그램 출금<b>\${fmt(v.purchase&&v.purchase.program_outflow)}</b></div></div>
          \${(i.vendors||[]).length?\`<div class="c-muted" style="margin-top:6px">매입처: \${i.vendors.map(x=>esc(x.name)+" "+fmt(x.amount)).join(" · ")}</div>\`:""}
          \${(i.dates||[]).length?\`<div class="c-muted">파일 날짜: \${i.dates.join(", ")}</div>\`:""}
          \${(vp||[]).length?\`<div class="c-muted">매입처 결제(출금사항): \${vp.map(x=>esc(x.vendor)+" "+fmt(x.amount)+" ("+esc(x.method||"")+")").join(" · ")}</div>\`:""}
          \${cardHtml}\${workerHtml}
          \${flowsHtml}
          \${(r.warnings||[]).length?\`<div class="c-warn"><b>확인 필요</b><br>\${r.warnings.map(x=>"· "+esc(x)).join("<br>")}</div>\`:""}
          <div class="c-muted" style="margin-top:6px">카드 단말기 일마감 영수증이 있으면 ② 매출·수금의 「카드 단말기 일마감 합계」에 적어 주세요 — 프로그램 카드 입금과 자동 대사됩니다.</div>\`;
        $("dy-hw-save").style.display = HW_GROUPS.length ? "" : "none";
      }catch(e){ res.innerHTML=\`<div class="c-err">\${esc(e.message)}</div>\`; } finally{ $("dy-hw-btn").disabled=false; }
    };
    $("dy-hw-save-btn").onclick=async()=>{
      const btn=$("dy-hw-save-btn"); btn.disabled=true; const lines=[]; const box=$("dy-hw-result");
      for(const g of HW_GROUPS){ const card=$("dy-groups").querySelector(\`.c-grp[data-g="\${g}"]\`); if(!card) continue; const grp=META.groups.find(x=>x.code===g);
        try{ const data=readForm(card); const files = (g==="sales"&&HW_FILE) ? [HW_FILE] : []; const body={action:"daily_save", d:date(), group_code:g, data, source:"excel", note:card.querySelector("[data-note]").value.trim()}; if(g==="sales"&&HW_EXTRA) body.extra=HW_EXTRA; const r=await api(body, files);
          lines.push(\`<div class="c-ok">\${esc(grp.label)} 저장됨\${(r.warnings||[]).length?\` — <span style="color:#92400e">\${r.warnings.map(esc).join(" / ")}</span>\`:""}</div>\`); }
        catch(e){ lines.push(\`<div class="c-err">\${esc(grp.label)} 실패: \${esc(e.message)}</div>\`); } }
      box.innerHTML=lines.join("")+'<div class="c-muted" style="margin-top:6px">④ 자금·잔액은 아래에서 입력·저장하세요.</div>'; $("dy-hw-save").style.display="none"; HW_FILE=null; HW_GROUPS=[]; HW_EXTRA=null; $("dy-hw").value="";
      await loadDay(); loadRecent(); btn.disabled=false;
    };
    // ---------- 이미지 축소 → base64 (AI 판독용), Tesseract 로딩
    function shrink(file){ return new Promise((resolve,reject)=>{ const img=new Image(); img.onload=()=>{ const max=1600; let w=img.width,h=img.height; const s=Math.min(1,max/Math.max(w,h)); w=Math.round(w*s); h=Math.round(h*s); const c=document.createElement("canvas"); c.width=w; c.height=h; c.getContext("2d").drawImage(img,0,0,w,h); const url=c.toDataURL("image/jpeg",0.85); resolve({b64:url.split(",")[1], mime:"image/jpeg"}); URL.revokeObjectURL(img.src); }; img.onerror=()=>reject(new Error("이미지를 열 수 없습니다")); img.src=URL.createObjectURL(file); }); }
    function loadTess(){ return new Promise((resolve,reject)=>{ if(window.Tesseract) return resolve(); const s=document.createElement("script"); s.src=TESS_URL; s.onload=resolve; s.onerror=()=>reject(new Error("OCR 라이브러리를 불러오지 못했습니다(네트워크)")); document.head.appendChild(s); }); }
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

/* S9 작업 매뉴얼 작성 v10.7 (아임웹 /work_manual · 구독자 전용) · 화면·스타일·동작 (원본 아임웹 코드 위젯 v10.7 2026-11-27 · 옮김 2026-12-19)
   이 파일은 로더 work_manual.js 가 10분마다 바뀌는 주소(?t=)로 불러옵니다. 페이지를 고칠 때는 이 파일을 고칩니다.
   · CSS  = 원본 <style> 그대로      · HTML = 원본 마크업 그대로
   · main = 원본 <script> 그대로 (바꾼 곳: 회원 토큰을 저장소에 두지 않고 아임웹 위젯 설정 memberToken 에서 읽음)
   · 자리 div(id="s9-work_manual")의 data-brand(특정 브랜드만) · data-admin-url(관리자 버튼 주소, 기본 /manual_admin)은 원본 #s9mw 의 것과 같은 뜻
   · 회원 토큰·관리자 키·비밀번호는 절대 이 파일에 넣지 마세요 (공개 저장소).
   서버: Edge Function manual-draft · manual-submit · catalog
   · [2027-01] S9 로그인 · 제원정보 업로드 기여: 소개 글 아래 한 줄(#mwAcct). S9 회원으로 로그인한 채 접수하면 서버(manual-submit v5.5)가 그 계정의
     「제원정보 업로드」로 적는다(회원 프로필·활동 등급). 「이름(표시용)」 칸은 예전 그대로 표시용이다. 서버가 이 기능을 모르거나 꺼 두었으면 그 줄은 나오지 않고 예전과 같다.
     바꾼 곳은 [2027-01] 로 표시했다: 스타일 몇 줄 · 자리 div 하나 · 접수 줄 두 군데 · 맨 아래 묶음 하나.
   반영: push 후 5분쯤 뒤 https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/work_manual.app.js 를 한 번 열기 */
(function () {
  var NAME = "work_manual";
  var root = document.getElementById("s9-" + NAME);
  if (!root) { root = document.createElement("div"); root.id = "s9-" + NAME; document.body.appendChild(root); }
  if (root.getAttribute("data-s9-done")) return;
  root.setAttribute("data-s9-done", "1");

  /* ───────────── 스타일 (원본 <style>) ───────────── */
  var CSS = `
  #s9mw{--green:#0b5d3b;--gold:#c7a54b;--line:#e5e7eb;--muted:#64748b;font-family:'Pretendard',-apple-system,'Apple SD Gothic Neo','Malgun Gothic',sans-serif;color:#111827;max-width:760px;margin:0 auto;padding:12px 12px 60px;box-sizing:border-box}
  #s9mw *{box-sizing:border-box}
  #s9mw h1{font-size:20px;margin:6px 0 4px;color:var(--green)} #s9mw .lead{font-size:13px;color:var(--muted);margin:0 0 14px;line-height:1.5}
  #s9mw .card{border:1px solid var(--line);border-radius:12px;padding:14px;margin-bottom:12px;background:#fff}
  #s9mw .card h2{font-size:15px;margin:0 0 10px;display:flex;align-items:center;gap:8px;flex-wrap:wrap} #s9mw .card h2 .n{display:inline-flex;width:22px;height:22px;border-radius:50%;background:var(--green);color:#fff;font-size:12px;align-items:center;justify-content:center;flex:none}
  #s9mw label{display:block;font-size:12px;color:var(--muted);margin:8px 0 4px} #s9mw input[type=text],#s9mw select,#s9mw textarea{width:100%;font:inherit;font-size:15px;padding:9px 10px;border:1px solid #cbd5e1;border-radius:8px;background:#fff}
  #s9mw textarea{min-height:64px;resize:vertical} #s9mw .row{display:flex;gap:8px} #s9mw .row>*{flex:1;min-width:0} #s9mw .row>.fx{flex:0 0 auto;align-self:flex-end}
  #s9mw .btn{font:inherit;font-size:14px;padding:10px 14px;border-radius:9px;border:1px solid var(--green);background:var(--green);color:#fff;cursor:pointer;white-space:nowrap} #s9mw .btn.sec{background:#fff;color:var(--green)} #s9mw .btn.sm{padding:6px 10px;font-size:12px} #s9mw .btn:disabled{opacity:.5;cursor:default}
  #s9mw .btn.gold{background:var(--gold);border-color:var(--gold);color:#1f2937}
  #s9mw .chips{display:flex;flex-wrap:wrap;gap:6px;min-height:28px;align-items:center}
  #s9mw .ac{display:inline-flex;align-items:center;gap:5px;font-size:12px;padding:4px 6px 4px 9px;border-radius:999px;background:#eef6f1;border:1px solid #cfe3d7;color:#111827;line-height:1.3}
  #s9mw .ac b{color:var(--green)} #s9mw .ac i{font-style:normal;color:var(--muted)} #s9mw .ac em{font-style:normal;font-size:10px;color:#fff;background:var(--green);border-radius:4px;padding:1px 4px;white-space:nowrap}
  #s9mw .ac em.ai{background:var(--gold);color:#1f2937} #s9mw .ac em.learn{background:#2563eb} #s9mw .ac em.pick{background:#475569} #s9mw .ac em.manual{background:#475569} #s9mw .ac em.unk{background:#9ca3af}
  #s9mw .ac button{border:0;background:transparent;color:var(--muted);cursor:pointer;font-size:15px;line-height:1;padding:0 2px}
  #s9mw .ac.sug{background:#fff;border-style:dashed;cursor:pointer} #s9mw .ac.sug:hover{background:#f0f7f3} #s9mw .ac.unk{border-style:dashed;background:#fff}
  #s9mw .learn{margin-top:8px;padding:8px 10px;border:1px solid #bfdbfe;background:#eff6ff;border-radius:10px} #s9mw .learn .lt{font-size:12px;color:#1e40af;margin-bottom:6px;line-height:1.5}
  #s9mw .picker{margin-top:10px;padding-top:8px;border-top:1px dashed var(--line)} #s9mw .picker .row{flex-wrap:wrap} #s9mw .picker .row>div{min-width:140px}
  #s9mw .paste{border:2px dashed #9ec7b3;border-radius:12px;padding:16px 12px;text-align:center;font-size:13px;color:var(--green);background:#f6fbf8;cursor:pointer;outline:none;margin-bottom:8px;line-height:1.6}
  #s9mw .paste:focus,#s9mw .paste.over{border-color:var(--green);background:#eaf5ee;box-shadow:0 0 0 3px rgba(11,93,59,.12)} #s9mw .paste.flash{animation:s9mwFlash .7s}
  @keyframes s9mwFlash{0%{background:#c9e8d6}100%{background:#f6fbf8}}
  #s9mw .ck{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted);margin:0 0 8px;cursor:pointer} #s9mw .ck input{width:auto;margin:0}
  #s9mw .rows{margin-top:10px} #s9mw .rw{display:flex;gap:10px;border:1px solid var(--line);border-radius:10px;padding:8px;margin-bottom:8px;background:#fafafa} #s9mw .rw.ref{background:#f8fafc;border-style:dashed}
  #s9mw .rw .th{flex:0 0 108px;width:108px} #s9mw .rw .th img{width:108px;height:82px;object-fit:cover;border-radius:8px;display:block;background:#eee;cursor:zoom-in} #s9mw .rw .th .noimg{width:108px;height:82px;border-radius:8px;background:#eef2f7;color:var(--muted);font-size:11px;display:flex;align-items:center;justify-content:center;text-align:center;line-height:1.4}
  #s9mw .rw .bd{flex:1;min-width:0} #s9mw .rw .hd{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted);margin-bottom:5px;flex-wrap:wrap} #s9mw .rw .hd b{color:var(--green);font-size:14px} #s9mw .rw .hd .sp{flex:1}
  #s9mw .rw input[type=text]{font-size:14px;padding:7px 9px} #s9mw .rw input+input{margin-top:5px}
  #s9mw .st{font-size:10px;padding:2px 6px;border-radius:4px;background:#e5e7eb;color:#374151;white-space:nowrap} #s9mw .st.ok{background:#d1fae5;color:#065f46} #s9mw .st.busy{background:#fef3c7;color:#92400e} #s9mw .st.ref{background:#dbeafe;color:#1e40af} #s9mw .st.fail{background:#fee2e2;color:#991b1b}
  #s9mw .aisug{margin-top:5px;font-size:12px;color:#1e40af;background:#eff6ff;border:1px solid #bfdbfe;border-radius:8px;padding:5px 8px;display:flex;gap:8px;align-items:center;line-height:1.5} #s9mw .aisug span{flex:1;min-width:0} #s9mw .aisug .btn{flex:none}
  #s9mw .aihint{margin-top:4px;font-size:11px;color:#6b7280} #s9mw .rw .btn.ic{padding:4px 7px;font-size:12px;line-height:1}
  @media (max-width:520px){#s9mw .rw{flex-wrap:wrap} #s9mw .rw .th{flex-basis:100%;width:100%} #s9mw .rw .th img,#s9mw .rw .th .noimg{width:100%;height:150px}}
  /* 연결 규칙 질문 카드 */
  #s9mw .q{border:1px solid #dbe4ee;border-radius:10px;padding:9px 10px;margin-bottom:8px;background:#fbfdff} #s9mw .q.off{opacity:.7;background:#fafafa} #s9mw .q .ql{display:flex;gap:8px;align-items:flex-start;flex-wrap:wrap}
  #s9mw .q .qt{font-size:11px;padding:2px 7px;border-radius:5px;background:#e0ecf5;color:#1e3a5f;white-space:nowrap;margin-top:2px} #s9mw .q .qt.tag{background:#f3e8d5;color:#6b4d0b}
  #s9mw .q .qq{flex:1;min-width:180px;font-size:14px;line-height:1.5} #s9mw .q .qq small{display:block;font-size:11px;color:var(--muted);margin-top:2px;word-break:break-all}
  #s9mw .q .yn{display:flex;gap:4px;flex:none} #s9mw .q .yn button{font:inherit;font-size:12px;padding:5px 10px;border-radius:7px;border:1px solid #cbd5e1;background:#fff;color:#374151;cursor:pointer} #s9mw .q .yn button.on{background:var(--green);border-color:var(--green);color:#fff} #s9mw .q .yn button.no.on{background:#64748b;border-color:#64748b}
  #s9mw .q .qx{border:0;background:transparent;color:var(--muted);cursor:pointer;font-size:15px;line-height:1;padding:0 2px;flex:none}
  #s9mw .range{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0} #s9mw .range button{font:inherit;font-size:13px;padding:8px 12px;border-radius:9px;border:1px solid #cbd5e1;background:#fff;color:#374151;cursor:pointer;flex:1;min-width:200px;text-align:left;line-height:1.4} #s9mw .range button.on{border-color:var(--green);background:#eef6f1;color:#0b5d3b}
  #s9mw .final{margin-top:8px;padding:8px 10px;border-radius:10px;background:#f6f8f6;border:1px solid var(--line);font-size:13px;line-height:1.6}
  #s9mw .match{margin-top:6px;padding:8px 10px;border-radius:10px;background:#eef2ff;border:1px solid #c7d2fe;font-size:12px;line-height:1.55} #s9mw .match .mg{margin:3px 0} #s9mw .match .mg b{color:#1e3a8a} #s9mw .match .mfx{color:#92400e} #s9mw .match .mno{color:#b91c1c}
  #s9mw .qa{margin-top:10px;border:1px solid #f5d38a;background:#fffbeb;border-radius:12px;padding:10px 12px} #s9mw .qa .qh{font-size:13px;font-weight:600;color:#92400e;margin-bottom:6px}
  #s9mw .qa .qi{padding:8px 0;border-top:1px dashed #fde68a} #s9mw .qa .qi:first-of-type{border-top:0} #s9mw .qa .qq{font-size:14px;line-height:1.5} #s9mw .qa .qw{font-size:11px;color:#a16207;margin-top:2px}
  #s9mw .qa .qo{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px} #s9mw .qa .qo button{font:inherit;font-size:13px;padding:6px 11px;border-radius:8px;border:1px solid #d9b25a;background:#fff;color:#1f2937;cursor:pointer} #s9mw .qa .qo button.skip{border-color:#e5e7eb;color:var(--muted)}
  #s9mw .qa .qo input{flex:1;min-width:140px;font-size:14px;padding:6px 9px} #s9mw .qa .qi.done .qq{color:var(--muted)} #s9mw .qa .qa-ans{font-size:12px;color:#065f46;margin-top:3px}
  #s9mw .mine{border:1px solid var(--line);border-radius:10px;overflow:hidden;margin-top:8px} #s9mw .mine .mi{display:flex;gap:8px;align-items:center;padding:8px 10px;border-bottom:1px solid var(--line);font-size:13px;flex-wrap:wrap} #s9mw .mine .mi:last-child{border-bottom:0} #s9mw .mine .mi .t{flex:1;min-width:160px}
  #s9mw .stt{font-size:11px;padding:2px 7px;border-radius:6px;background:#e5e7eb;color:#374151} #s9mw .stt.pending{background:#fef3c7;color:#92400e} #s9mw .stt.revision{background:#fee2e2;color:#991b1b} #s9mw .stt.approved{background:#d1fae5;color:#065f46} #s9mw .stt.rejected{background:#e5e7eb;color:#6b7280}
  #s9mw .editing{background:#fff7ed;border:1px solid #fed7aa;color:#9a3412;border-radius:8px;padding:8px 10px;font-size:13px;margin-bottom:10px;display:none}
  #s9mw table{width:100%;border-collapse:collapse;font-size:13px} #s9mw th,#s9mw td{border-bottom:1px solid var(--line);padding:5px 4px;text-align:left;vertical-align:top} #s9mw td input[type=text]{font-size:13px;padding:6px 8px}
  #s9mw .note{font-size:12px;color:var(--muted);line-height:1.5} #s9mw .warn{background:#fff7ed;border:1px solid #fed7aa;color:#9a3412;border-radius:8px;padding:8px 10px;font-size:12px;margin-top:8px;line-height:1.5}
  #s9mw .ok{background:#ecfdf5;border:1px solid #a7f3d0;color:#065f46;border-radius:8px;padding:10px;font-size:13px;margin-top:8px}
  #s9mw .adv{display:none;margin-top:8px;padding-top:8px;border-top:1px dashed var(--line)} #s9mw .adv.on{display:block}
  #s9mw .chip{display:inline-block;font-size:11px;padding:2px 7px;border-radius:6px;background:#eef6f1;color:var(--green);margin-right:4px}
  #s9mw details{margin-top:10px} #s9mw summary{cursor:pointer;font-size:13px;color:var(--green);font-weight:600} #s9mw .ocr{min-height:130px;font-size:12px;font-family:ui-monospace,Menlo,Consolas,'Malgun Gothic',monospace;line-height:1.5;margin-top:6px}
  #s9mw .pv{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.55);overflow:auto;padding:20px 10px} #s9mw .pv .in{max-width:720px;margin:0 auto;background:#fff;border-radius:14px;padding:18px 16px 24px;font-size:14px;line-height:1.6;color:#111827} #s9mw .pv h2{font-size:18px;color:var(--green);margin:0 0 8px} #s9mw .pv h3{font-size:14px;color:var(--green);margin:16px 0 6px;border-bottom:1px solid var(--line);padding-bottom:4px}
  #s9mw .pv .pst{display:flex;gap:12px;margin:0 0 14px} #s9mw .pv .pst .no{flex:none;width:26px;height:26px;border-radius:50%;background:var(--green);color:#fff;font-size:13px;display:flex;align-items:center;justify-content:center} #s9mw .pv .pst img{width:100%;max-height:320px;object-fit:contain;border-radius:10px;background:#f1f5f9;margin-top:6px} #s9mw .pv .pst .ca{color:#9a3412;font-size:13px;margin-top:4px}
  #s9mw .pv table{font-size:13px} #s9mw .pv .close{position:sticky;top:0;text-align:right;margin-bottom:6px}
  #s9mw .bar{position:sticky;bottom:0;background:#fff;border-top:1px solid var(--line);padding:10px 0;display:flex;gap:8px;margin-top:8px} #s9mw .bar .btn{flex:1}
  #s9mw .adminbar{text-align:right;margin-top:14px} #s9mw .adminbar button{font:inherit;font-size:11px;color:#9ca3af;background:transparent;border:1px solid #e5e7eb;border-radius:6px;padding:4px 9px;cursor:pointer} #s9mw .adminbar button:hover{color:var(--green);border-color:var(--green)}
  #s9mw .busy{opacity:.6;pointer-events:none}
  /* [2027-01] S9 로그인 · 제원정보 업로드 기여 줄 */
  #s9mw .acct{border:1px solid #cfe3d7;background:#f6fbf8;border-radius:10px;padding:9px 12px;margin:0 0 12px;font-size:13px;line-height:1.6;color:#111827;word-break:keep-all;overflow-wrap:anywhere}
  #s9mw .acct[hidden]{display:none} #s9mw .acct.warn2{border-color:#fed7aa;background:#fff7ed} #s9mw .acct b{color:var(--green);word-break:break-all}
  #s9mw .acct .arow{display:flex;gap:10px;align-items:center;flex-wrap:wrap} #s9mw .acct .arow .sp{flex:1;min-width:200px}
  #s9mw .acct form{display:flex;gap:8px;align-items:flex-end;flex-wrap:wrap;margin-top:8px} #s9mw .acct form label{margin:0;flex:1;min-width:150px}
  #s9mw .acct form input{display:block;width:100%;font:inherit;font-size:14px;padding:7px 9px;margin-top:3px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;color:#111827}
  #s9mw .acct .aerr{flex-basis:100%;font-size:12px;color:#b91c1c} #s9mw .acct .aerr:empty{display:none}
  #s9mw .acct .alink{border:0;background:none;padding:4px 2px;font:inherit;font-size:12px;color:var(--muted);text-decoration:underline;cursor:pointer;white-space:nowrap}
`;
  var st = document.createElement("style"); st.setAttribute("data-s9-work-manual", ""); st.textContent = CSS;
  document.head.appendChild(st);

  /* ───────────── 화면 (원본 마크업) ───────────── */
  var HTML = `
<div id="s9mw" data-brand="" data-admin-url="/manual_admin">


<h1>작업 매뉴얼 작성</h1>
<div class="editing" id="mwEditing"></div>
<p class="lead">캡처나 사진을 <b>붙여넣으면(Ctrl+V)</b> AI가 읽어서 적용 범위를 묻고, 작업 종류·규정값·단계를 채웁니다. 예/아니오로 답하고 숫자를 확인한 뒤 접수하면 관리자 승인 후 규칙에 맞는 모든 차종의 제원 페이지에 연결됩니다.</p>
<div class="acct" id="mwAcct" hidden></div><!-- [2027-01] S9 로그인 · 제원정보 업로드 기여 -->

<div class="card" id="c1"><h2><span class="n">1</span>사진·캡처 → 작업 단계 <span class="note">— 사진 순서 = 단계 순서</span></h2>
  <div class="paste" id="mwPaste" tabindex="0">📋 여기를 한 번 누른 뒤 <b>Ctrl+V</b> (맥 <b>⌘V</b>) — 지침서 화면 캡처나 사진을 바로 붙여넣으세요.<br><span class="note">이미지·<b>PPTX</b>·<b>PDF</b> 파일을 끌어다 놓아도 됩니다 (PPTX·PDF 는 슬라이드·쪽마다 사진 단계로 풀립니다) · 여러 장을 차례로 붙여넣어도 됩니다</span></div>
  <label class="ck"><input type="checkbox" id="mwAuto" checked> 붙여넣거나 올리면 바로 AI로 읽기 <span class="note">— 사진이 많아도 2장씩 자동으로 끝까지 읽습니다 (19장 ≈ 10회, 10~15분)</span></label>
  <div class="row"><label class="btn sec" style="text-align:center;margin:0">📷 사진·캡처·PPTX·PDF 추가<input type="file" id="mwFile" accept="image/*,.pptx,.pdf,application/vnd.openxmlformats-officedocument.presentationml.presentation,application/pdf" multiple hidden></label><button type="button" class="btn sec" id="mwAddTextStep">+ 사진 없는 단계</button></div>
  <div class="note" style="margin-top:6px">사진 아래에 <b>이 사진에서 하는 일</b>을 한 줄 적어 두면 AI가 그 뜻을 지키며 문장을 다듬고 값을 뽑습니다. 독자에게는 1. 사진 — 설명, 2. 사진 — 설명 순서로 실립니다.</div>
  <div class="rows" id="mwRows"></div>
  <div style="margin-top:6px;display:flex;gap:8px;align-items:center;flex-wrap:wrap"><button type="button" class="btn gold" id="mwReadBtn">AI로 읽기</button><button type="button" class="btn sec" id="mwDraftBtn">AI 초안 만들기 (전체 종합)</button><span class="note" id="mwDraftMsg"></span></div>
  <div class="warn" id="mwDraftWarn" style="display:none"></div>
  <div class="qa" id="mwQA" style="display:none"><div class="qh" id="mwQAHead">AI 확인 질문 — 답하면 바로 반영됩니다</div><div id="mwQAList"></div></div>
  <details id="mwOcrWrap"><summary>캡처 원문 (OCR) <span class="note" id="mwOcrCnt"></span></summary><textarea id="mwOcr" class="ocr" placeholder="AI가 사진·캡처에서 읽은 글이 여기에 쌓입니다. 틀린 글자는 고쳐도 됩니다. 지침서의 글을 복사해 붙여넣기 칸에 붙이면 여기로 들어옵니다."></textarea><div class="note">원문은 매뉴얼과 함께 저장되어 나중에 검색·대조에 쓰입니다. 이미지는 긴 변 2,000px 로 축소돼 저장됩니다.</div></details>
</div>

<div class="card" id="c2"><h2><span class="n">2</span>적용 범위</h2>
  <div id="mwRules"></div>
  <div class="note" id="mwC2Msg" style="min-height:16px;margin:2px 0 4px;color:#0b5d3b"></div>
  <div class="row" style="margin-top:6px"><div><label>규칙 직접 추가</label><div class="row"><select id="mwRuleType" style="flex:0 0 130px"><option value="engine">엔진</option><option value="trans">변속기</option><option value="model">모델 등급</option><option value="diff">디퍼런셜</option><option value="grade">오일·규격 등급</option><option value="part">품번</option><option value="partname">부품명</option></select><input type="text" id="mwRuleVal" placeholder="예: 725 · 9G-TRONIC · M113 · 55 AMG · MB 236.17 · A0009898900"><button type="button" class="btn sec fx" id="mwRuleAdd">+ 규칙</button></div></div></div>
  <label style="margin-top:12px">어디까지 연결할까요?</label>
  <div class="range"><button type="button" id="mwRangeAll" data-range="all">규칙에 맞는 <b>전 차종</b> (차대 무관)<br><span class="note">공통 부품 기준: 예) 9단 변속기 725가 들어간 벤츠 전 차종</span></button><button type="button" id="mwRangeListed" data-range="listed">아래 <b>적용 차량의 차대에만</b><br><span class="note">캡처의 적용 표·문서 범위에 차대가 명시된 경우</span></button></div>
  <div class="final" id="mwFinal"></div>
  <div style="margin-top:6px;display:flex;gap:8px;align-items:center;flex-wrap:wrap"><button type="button" class="btn sec sm" id="mwMatchBtn">연결되는 모델 확인 (접수 전 미리보기)</button><span class="note">지금 규칙으로 서버 카탈로그에서 실제로 붙는 차량을 세어 봅니다 — 접수·승인 때와 같은 자동 보정 포함</span></div>
  <div class="match" id="mwMatch" style="display:none"></div>
  <div class="warn" id="mwUnknown" style="display:none"></div>
  <label style="margin-top:12px">적용 차량 (차대·모델)</label>
  <div class="chips" id="mwApplies"></div>
  <div class="learn" id="mwLearn" style="display:none"><div class="lt" id="mwLearnTitle"></div><div class="chips" id="mwLearnChips"></div><div style="margin-top:6px;display:flex;gap:6px"><button type="button" class="btn sec sm" id="mwLearnAll">모두 추가</button><button type="button" class="btn sec sm" id="mwLearnHide">닫기</button></div></div>
  <div class="picker">
    <div class="row"><div id="mwBrandWrap"><label>브랜드</label><select id="mwBrand"><option value="">불러오는 중…</option></select></div><div><label>차종</label><select id="mwSeries"><option value="">브랜드 먼저</option></select></div><div><label>세대</label><select id="mwGen" disabled><option value="">차종 먼저</option></select></div><div><label>모델 (선택)</label><select id="mwVar" disabled><option value="">세대 전체</option></select></div><div class="fx"><button type="button" class="btn sec" id="mwPickAdd">+ 추가</button></div></div>
    <div class="row"><div><label>차대·모델 직접 입력 <span class="note">(엔진을 같이 적으면 규칙 질문에 들어감)</span></label><input type="text" id="mwQuick" placeholder="예: 463 G 55 AMG M113  ·  W205 C 63 AMG  ·  F10 528i N20"></div><div class="fx" style="display:flex;gap:6px"><button type="button" class="btn sec" id="mwQuickAdd">+ 추가</button><button type="button" class="btn sec" id="mwFindLearn" title="규칙(엔진·변속기 등)으로 함께 쓰이는 차종을 찾습니다">공통 차종 찾기</button></div></div>
  </div>
  <details style="margin-top:10px"><summary>고급 — 최종 규칙 정규식 직접 수정</summary>
    <div class="row"><div><label>엔진 규칙 (비우면 엔진 무관)</label><input type="text" id="mwEngineMatch" data-rule="engine" placeholder="예: ^M113|(^|[^0-9])113\\."></div><div><label>차대 (쉼표, 비우면 전 차종)</label><input type="text" id="mwChassis" data-rule="chassis" placeholder="예: 211,230,215,220,463,219"></div></div>
    <div class="row"><div><label>모델명 규칙</label><input type="text" id="mwModelMatch" data-rule="model" placeholder="예: 55\\s*AMG"></div><div><label>변속기 규칙</label><input type="text" id="mwTransMatch" data-rule="trans" placeholder="예: 9\\s*G|725\\."></div></div>
    <div style="margin-top:6px;display:flex;gap:8px;align-items:center;flex-wrap:wrap"><button type="button" class="btn sec sm" id="mwRuleReset">질문 답으로 다시 계산</button><span class="note" id="mwRuleNote"></span></div>
  </details>
</div>

<div class="card" id="c3"><h2><span class="n">3</span>작업 종류 <span class="note">— AI가 채운 것을 확인·수정</span></h2>
  <div class="row"><div><label>패턴 (그룹번호-유형)</label><input type="text" id="mwPattern" list="mwPatternList" placeholder="예: 27-교환"><datalist id="mwPatternList"></datalist></div>
    <div><label>유형</label><select id="mwKind"><option value="fluid">오일류·소모품 정비</option><option value="repair">고장수리(부품 교환)</option><option value="inspection">점검·조정 절차</option></select></div></div>
  <div class="row"><div><label>붙는 자리 (job_key)</label><input type="text" id="mwJobKey" list="mwJobList" placeholder="예: atf"><datalist id="mwJobList"></datalist></div>
    <div><label>검색어 <span class="note">— 이 매뉴얼이 검색에 걸릴 말 (은어·증상·품번·등급, 쉼표) · 규칙 태그는 자동으로 붙음</span></label><input type="text" id="mwKeywords" placeholder="예: 미션오일, ATF, 변속기 오일, 725, 9G, 236.17"></div></div>
  <div class="row"><div style="flex:2"><label>제목</label><input type="text" id="mwTitle" placeholder="예: 벤츠 9단 변속기 725 · 자동변속기 오일 교환"></div><div><label>원본 문서번호 (선택)</label><input type="text" id="mwDocNo" placeholder="예: AR27.00-P-0270EWN"></div></div>
  <div class="row"><div><label>작업시간 (시간, 0.1 단위)</label><input type="text" id="mwLaborTime" inputmode="decimal" placeholder="예: 2.5"></div><div><label>작업시간 비고 (선택)</label><input type="text" id="mwLaborNote" placeholder="예: 리프트 기준, 언더커버 포함"></div></div>
</div>

<div class="card" id="c4"><h2><span class="n">4</span>내용 확인·수정 <span class="note" id="mwC4Note"></span></h2>
  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><button type="button" class="btn sec sm" id="mwContentBtn">AI로 규정값·부품·공구·주의 다시 뽑기</button><span class="note">캡처에 값이 있는데 아래가 비었을 때 — 사진 전체와 원문을 다시 읽어 이 칸만 채웁니다 (단계는 건드리지 않음)</span></div>
  <label>쉬운 설명 (요약)</label><textarea id="mwSummary" placeholder="이 작업이 무엇이고 왜 하는지 2~3줄"></textarea>
  <label>규정값 <span class="note">— 값을 눈으로 확인한 뒤 확인란에 체크</span></label>
  <table><thead><tr><th style="width:38%">항목</th><th>값</th><th style="width:18%">단위</th><th style="width:46px">확인</th><th style="width:30px"></th></tr></thead><tbody id="mwSpecs"></tbody></table>
  <button type="button" class="btn sec sm" id="mwAddSpec" style="margin-top:6px">+ 규정값</button>
  <label>부품</label><table><thead><tr><th>부품명</th><th style="width:36%">품번</th><th style="width:14%">수량</th><th style="width:30px"></th></tr></thead><tbody id="mwParts"></tbody></table>
  <button type="button" class="btn sec sm" id="mwAddPart" style="margin-top:6px">+ 부품</button>
  <label>전용공구</label><table><thead><tr><th>공구명</th><th style="width:40%">번호</th><th style="width:30px"></th></tr></thead><tbody id="mwTools"></tbody></table>
  <button type="button" class="btn sec sm" id="mwAddTool" style="margin-top:6px">+ 공구</button>
  <label>주의사항</label><div id="mwWarns"></div><button type="button" class="btn sec sm" id="mwAddWarn" style="margin-top:6px">+ 주의사항</button>
</div>

<div class="card" id="c6"><h2><span class="n">5</span>작성자</h2>
  <div class="row"><div><label>이름(표시용)</label><input type="text" id="mwAuthor" placeholder="예: 홍길동"></div><div><label>관리자에게 메모 (선택)</label><input type="text" id="mwNote" placeholder="예: 토크 값은 지침서 2쪽 표 기준"></div></div>
  <div class="ok" id="mwDone" style="display:none"></div><div id="mwDoneNext" style="display:none;margin-top:8px"><button type="button" class="btn sec sm" id="mwNextBtn">다음 매뉴얼 작성 (새로 시작)</button></div>
</div>

<div class="card" id="c7"><h2><span class="n">✓</span>내 접수 확인·보완 <span class="note">— 관리자가 보완을 요청하면 여기서 불러와 고쳐 다시 접수</span></h2>
  <div class="row"><div><label>작성자 이름 (접수 때 적은 이름)</label><input type="text" id="mwMineName" placeholder="예: 홍길동"></div><div class="fx"><button type="button" class="btn sec" id="mwMineBtn">접수 현황 보기</button></div></div>
  <div class="mine" id="mwMineList" style="display:none"></div>
</div>

<div class="bar"><button type="button" class="btn sec" id="mwResetBtn" style="flex:0 0 auto;color:#b91c1c;border-color:#fca5a5">새로 시작</button><button type="button" class="btn sec" id="mwSaveBtn">임시 저장</button><button type="button" class="btn sec" id="mwPreviewBtn">미리보기</button><button type="button" class="btn" id="mwSubmitBtn">접수하기</button></div>
<div class="note" id="mwStatus" style="margin-top:6px"></div>
<div class="adminbar"><button type="button" id="mwAdminBtn" title="관리자 승인 페이지로 이동">관리자</button></div>
</div>
`;
  root.innerHTML = HTML;
  // 자리 div 에 적은 data-brand · data-admin-url 을 원본 위젯(#s9mw)으로 넘김
  var inner = root.querySelector("#s9mw");
  ["data-brand", "data-admin-url"].forEach(function (a) { if (inner && root.hasAttribute(a)) inner.setAttribute(a, root.getAttribute(a)); });

  /* ───────────── 동작 (원본 <script>) ───────────── */
  function main(S9MW_TOKEN) {
 try {
  var FN='https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/', TOKEN=S9MW_TOKEN   /* 회원 토큰은 이 저장소(공개)에 없음 — 아임웹 위젯 설정 memberToken 에서 읽어 main 에 넘김 */;
  var ROOTS=document.querySelectorAll('#s9mw'), ROOT=ROOTS[ROOTS.length-1];   // 같은 페이지에 위젯이 두 번 들어가 있어도 이 스크립트 바로 위의 것을 잡는다
  var META={brands:[],series:[],patterns:[],generations:[]}, FIXED_BRAND=(ROOT.getAttribute('data-brand')||'').trim(), ADMIN_URL=(ROOT.getAttribute('data-admin-url')||'').trim();
  var JOBS=['engine_oil','atf','transfer','front_diff','rear_diff','coolant','refrigerant','battery','brake_fluid','front_brake','rear_brake','cabin_filter','fuel_filter','air_filter','belt','supercharger_oil','engine_mount','timing','camshaft_position','oil_leak','diagnosis','electrical'];
  var $=function(id){ return ROOT.querySelector('[id="'+id+'"]'); }, esc=function(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); };
  var DATA=null, AI=null;
  // ROWS = 사진 목록이자 작업 단계 목록 · RULES = 연결 규칙 질문(scope) · APPLIES = 적용 차량(차대·모델·엔진) · RANGE = 'all'(전 차종) | 'listed'(차대 한정)
  var ROWS=[], RULES=[], APPLIES=[], LEARN=[], LEARN_FOR='', RANGE='listed', RANGE_SRC='', AI_RULES={model_match:'',trans_match:''}, DIRTY={engine:false,chassis:false,model:false,trans:false}, KIND_TOUCHED=false, PASTE_N=0, READ_TIMER=null, READING=false, READ_BATCH=2, READ_FAILS={};   // READ_BATCH: 한 번에 읽는 장수(실패하면 1장으로) · READ_FAILS: 사진별 실패 횟수
  var SPECS=[], PARTS=[], TOOLS=[], WARNS=[], QUESTIONS=[], EDIT_ID=null, EDIT_AUTHOR='';
  var msg=function(t){ $('mwDraftMsg').textContent=t||''; };
  function hasImg(r){ return !!(r&&(r.data||r.path)); }
  function uniq(a){ return a.filter(function(x,i){ return x&&a.indexOf(x)===i; }); }
  function newId(){ return 'r'+Date.now().toString(36)+Math.random().toString(36).slice(2,6); }

  // ── 표기 정규화 (서버 manual-draft·manual-submit 과 같은 규칙) ──
  function normChassis(v){ var s=String(v||'').toUpperCase().replace(/[^A-Z0-9.]/g,''); if(!s||/^(OM|M)\d{3}/.test(s)) return ''; var m=s.match(/^(\d{3})\./); if(m) return m[1]; m=s.match(/^[A-Z]{1,2}(\d{3})$/); if(m) return m[1]; if(/^\d{3}$/.test(s)) return s; s=s.replace(/\./g,''); return (s.length>=2&&s.length<=6)?s:''; }
  function engFamily(v){ var s=String(v||'').toUpperCase().replace(/\s+/g,' ').trim(); if(!s) return ''; var m=s.match(/\b(OM|M)\s?(\d{3})\b/); if(m) return m[1]+m[2]; m=s.match(/\b(\d{3})\.\d{3}\b/); if(m) return (m[1].charAt(0)==='6'?'OM':'M')+m[1]; m=s.match(/\b([BNS]\d{2})/); if(m) return m[1]; m=s.match(/\b([A-Z]{3,4})\b/); if(m&&!/^(AMG|TDI|TFSI|CDI|BLUE)$/.test(m[1])) return m[1]; return s.replace(/[^A-Z0-9.]/g,'').slice(0,12); }
  function engFull(v){ var m=String(v||'').match(/\b(\d{3}\.\d{3})\b/); return m?m[1]:''; }
  function modelKey(v){ return String(v||'').toUpperCase().replace(/[^A-Z0-9]/g,''); }
  function reEsc(s){ return String(s).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'); }
  function regexToWords(re){ var parts=[], cur='', depth=0, str=String(re||''); for(var i=0;i<str.length;i++){ var ch=str.charAt(i); if(ch==='(') depth++; else if(ch===')') depth=Math.max(0,depth-1); if(ch==='|'&&depth===0){ parts.push(cur); cur=''; } else cur+=ch; } parts.push(cur);
    return parts.map(function(t){ return t.replace(/\(([^)]*)\)/g,function(m,g){ return g.split('|')[0]; }).replace(/\\s\*/g,' ').replace(/\\s\+/g,' ').replace(/\\[.]/g,'.').replace(/[\^$\[\]?+*]/g,'').trim(); }).filter(Boolean).join(', '); }   // '변속기\s*오일|엔진\s*마운(트|팅)' → '변속기 오일, 엔진 마운트'
  function wordsToRegex(kw){ return uniq(String(kw||'').split(',').map(function(t){ return t.trim(); })).map(function(t){ return reEsc(t).replace(/\s+/g,'\\s*'); }).join('|'); }   // 접수 때 검색어 → 고장수리 검색 정규식
  function engineRule(code){ var s=String(code||'').toUpperCase(); if(!s) return ''; var m=s.match(/\b(\d{3})\.(\d{3})\b/); if(m) return m[1]+'\\.'; var f=s.match(/\b(OM|M)\s?(\d{3})\b/); if(f) return '^'+f[1]+f[2]+'|(^|[^0-9])'+f[2]+'\\.'; var g=s.match(/\b([BNS]\d{2})\b/); if(g) return '^'+g[1]; return '^'+s.replace(/[^A-Z0-9]/g,''); }
  function transRule(v){ var s=String(v||'').toUpperCase(); var out=[]; var m=s.match(/\b(\d{3})(?:\.(\d))?\b/); if(m) out.push(m[1]+'\\.'+(m[2]||'')); var g=s.match(/\b(\d)\s?G\b|\b(\d)\s?G[-\s]?TRONIC/); if(g) out.push((g[1]||g[2])+'\\s*G'); if(!out.length&&s) out.push(reEsc(s.trim()).replace(/\s+/g,'\\s*')); return uniq(out).join('|'); }
  function modelRule(v){ var s=String(v||'').trim(); if(!s) return ''; var m=s.match(/(\d{2})\s*AMG/i); if(m) return m[1]+'\\s*AMG'; return reEsc(s).replace(/\s+/g,'\\s*'); }
  function transCode(v){ var m=String(v||'').toUpperCase().match(/\b(\d{3})(?:\.\d)?\b/); if(m) return m[1]; var g=String(v||'').toUpperCase().match(/\b(\d)\s?G/); return g?(g[1]+'G'):String(v||'').trim().toUpperCase().slice(0,20); }

  // ── 목록 채우기 (서버 meta: 브랜드·차종·패턴·세대) ──
  $('mwJobList').innerHTML=JOBS.map(function(j){ return '<option value="'+j+'"></option>'; }).join('');
  function brandKr(b){ var x=META.brands.filter(function(r){ return r.brand===b; })[0]; return x?x.kr:b; }
  function patternsOf(b){ return META.patterns.filter(function(p){ return p.brand===b; }); }
  function patCode(p){ return (p.group_no?p.group_no+'-':'')+p.code; }
  function fillBrandLists(){ var b=$('mwBrand').value; var ss=META.series.filter(function(r){ return r.brand===b; });
    $('mwSeries').innerHTML='<option value="">선택</option>'+ss.map(function(r){ return '<option value="'+esc(r.series)+'">'+esc(r.kr)+'</option>'; }).join(''); $('mwSeries').disabled=!ss.length;
    $('mwPatternList').innerHTML=patternsOf(b).map(function(p){ return '<option value="'+esc(patCode(p))+'">'+esc(p.label)+'</option>'; }).join('');
    $('mwGen').innerHTML='<option value="">차종 먼저</option>'; $('mwGen').disabled=true; $('mwVar').innerHTML='<option value="">세대 전체</option>'; $('mwVar').disabled=true; DATA=null; renderApplies(); }
  fetch(FN+'manual-submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'meta',token:TOKEN})}).then(function(r){ return r.json(); }).then(function(m){ if(!m||!m.brands){ $('mwBrand').innerHTML='<option value="">목록을 불러오지 못했습니다</option>'; return; } META=m; META.generations=META.generations||[];
    $('mwBrand').innerHTML=m.brands.map(function(b){ return '<option value="'+esc(b.brand)+'">'+esc(b.kr)+'</option>'; }).join('');
    if(FIXED_BRAND&&m.brands.some(function(b){ return b.brand===FIXED_BRAND; })){ $('mwBrand').value=FIXED_BRAND; $('mwBrandWrap').style.display='none'; }
    fillBrandLists(); }).catch(function(){ $('mwBrand').innerHTML='<option value="">서버 연결 실패</option>'; });
  $('mwBrand').addEventListener('change',fillBrandLists);
  $('mwPattern').addEventListener('change',function(){ var v=$('mwPattern').value; var p=patternsOf($('mwBrand').value).filter(function(x){ return patCode(x)===v||x.code===v; })[0]; if(!p) return; $('mwKind').value=p.kind; if(p.job_key&&!$('mwJobKey').value) $('mwJobKey').value=p.job_key; if(p.job_match&&!$('mwKeywords').value) $('mwKeywords').value=regexToWords(p.job_match); });
  $('mwKind').addEventListener('change',function(){ KIND_TOUCHED=true; });
  function chassisKnown(ch){ if(!ch) return true; var b=$('mwBrand').value, gens=META.generations||[]; if(!gens.length) return true; return gens.some(function(g){ return (g.series||'').indexOf(b+'_')===0 && ((String(g.codes||'').match(/[A-Z]?\d{2,3}[A-Z]?/gi)||[]).map(normChassis)).indexOf(ch)>=0; }); }

  // ── 차종 → 세대·모델 (catalog 함수) ──
  $('mwSeries').addEventListener('change',function(){ var s=$('mwSeries').value; DATA=null; $('mwGen').innerHTML='<option value="">불러오는 중…</option>'; $('mwGen').disabled=true; $('mwVar').innerHTML='<option value="">세대 전체</option>'; $('mwVar').disabled=true; if(!s) return;
    fetch(FN+'catalog',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:TOKEN,series:s})}).then(function(r){ return r.json(); }).then(function(d){ DATA=(d&&d.data)||d; var gens=(DATA&&DATA.generations)||[];
      $('mwGen').innerHTML='<option value="">선택</option>'+gens.map(function(g){ return '<option value="'+esc(g.generation_key)+'">'+esc(g.codes)+' · '+esc(g.title)+'</option>'; }).join(''); $('mwGen').disabled=false; }).catch(function(){ $('mwGen').innerHTML='<option value="">목록을 불러오지 못했습니다</option>'; }); });
  $('mwGen').addEventListener('change',function(){ var g=$('mwGen').value, vs=[]; if(DATA&&DATA.variants){ Object.keys(DATA.variants).forEach(function(k){ var v=DATA.variants[k]; if(v.generation_key===g) vs.push(v); }); }
    $('mwVar').innerHTML='<option value="">(세대 전체)</option>'+vs.map(function(v){ return '<option value="'+esc(v.variant_key)+'">'+esc(v.model_type)+' · '+esc(v.engine_code)+'</option>'; }).join(''); $('mwVar').disabled=!vs.length; });
  function genOf(k){ return ((DATA&&DATA.generations)||[]).filter(function(g){ return g.generation_key===k; })[0]||null; }
  function curVar(){ return ($('mwVar').value&&DATA&&DATA.variants&&DATA.variants[$('mwVar').value])||null; }
  function genChassis(g){ return uniq((String(g&&g.codes||'').match(/[A-Z]?\d{2,3}[A-Z]?/gi)||[]).map(normChassis)); }

  // ── 연결 규칙(scope) — AI가 찾아서 묻고, 예/아니오로 답한다 ──
  var RT={engine:'엔진',trans:'변속기',model:'모델 등급',diff:'디퍼런셜',grade:'등급·규격',part:'품번',partname:'부품명',other:'기타'};
  var MATCHABLE={engine:1,trans:1,model:1};   // 제원 페이지가 오늘 실제로 거르는 규칙. 나머지는 태그(검색어·표시·학습)
  function normRuleVal(type, v){ v=String(v||'').trim().replace(/\s+/g,' '); if(type==='engine') return engFamily(v)||v; if(type==='trans') return transCode(v); if(type==='part') return v.toUpperCase().replace(/[^A-Z0-9]/g,''); return v.slice(0,60); }
  function ruleRegex(type, v){ return type==='engine'?engineRule(v):type==='trans'?transRule(v):type==='model'?modelRule(v):''; }
  function ruleQuestion(type, v, label){ var b=brandKr($('mwBrand').value)||'이 브랜드'; var n=label||v;
    if(type==='engine') return '엔진 '+n+'이(가) 들어간 차종에 연결할까요?'; if(type==='trans') return '변속기 '+n+'이(가) 들어간 '+b+' 전 차종에 연결할까요?'; if(type==='model') return '모델 등급이 '+n+'인 차종에만 연결할까요? (다른 등급은 제외)';
    if(type==='diff') return '디퍼런셜 '+n+' 기준 매뉴얼로 표시·검색되게 할까요?'; if(type==='grade') return '규격 '+n+'을(를) 쓰는 매뉴얼로 표시·검색되게 할까요?'; if(type==='part') return '품번 '+n+'을(를) 이 매뉴얼의 검색어·태그로 넣을까요?'; if(type==='partname') return '부품 "'+n+'"을(를) 이 매뉴얼의 검색어·태그로 넣을까요?'; return n+'을(를) 태그로 넣을까요?'; }
  function ruleKey(r){ return r.type+'|'+modelKey(r.value); }
  var ENGINE_JOBS=['engine_oil','coolant','belt','timing','camshaft_position','engine_mount','supercharger_oil','air_filter','fuel_filter','oil_leak','refrigerant','battery'], TRANS_JOBS=['atf','transfer'], DIFF_JOBS=['front_diff','rear_diff'];
  function jobCat(){ var j=$('mwJobKey').value.trim(); return ENGINE_JOBS.indexOf(j)>=0?'engine':TRANS_JOBS.indexOf(j)>=0?'trans':DIFF_JOBS.indexOf(j)>=0?'diff':''; }
  function transLooksValid(v){ return /GA\d|\d\s*HP\d|\b\d{3}(\.\d)?\b|\dG|DCT|CVT|MCT|TRONIC|8HP|6HP|9HP/i.test(String(v||'')); }   // BMW GA8HP51Z · 벤츠 725 · 9G 등 — "GAHP 851Z" 같은 오독은 걸러냄
  function addRule(x, src){ if(!x||!x.value) return false; var type=RT[x.type]?x.type:'other'; var value=normRuleVal(type, x.value); if(!value) return false;
    // 작업 종류와 맞지 않는 규칙은 기본 '아니오' (AI가 켜서 보내도) — 엔진오일 매뉴얼의 변속기 규칙, 변속기 매뉴얼의 엔진 규칙, 오독된 변속기 코드
    var cat=jobCat(), forceOff=false, reason='';
    if(src==='ai'||src==='auto'){ if(type==='trans'&&cat==='engine'){ forceOff=true; reason='엔진 작업 매뉴얼에는 변속기 규칙이 보통 필요 없습니다'; } if(type==='engine'&&(cat==='trans'||cat==='diff')){ forceOff=true; reason='변속기·디퍼런셜 매뉴얼은 보통 엔진으로 거르지 않습니다'; } if(type==='trans'&&!transLooksValid(value)){ forceOff=true; reason='변속기 코드가 올바르지 않아 보입니다 (OCR 오독 가능)'; } }
    if(forceOff&&x.on!==false){ x=Object.assign({}, x, {on:false}); addQuestion({q:RT[type]+' 규칙 "'+value+'"이(가) 읽혔습니다. '+reason+'. 켤까요?', why:'켜면 이 규칙에도 맞는 차종에만 붙습니다', kind:'choice', field:'scope', options:[{label:'필요 없음 (끔)', action:{type:'none'}},{label:'켜기', action:{type:'set_rule', rtype:type, value:value, on:true}}]}); }
    var r={type:type, value:value, label:String(x.label||'').trim().slice(0,80)||(RT[type]+' '+value), rule:MATCHABLE[type]?(String(x.rule||'').trim()||ruleRegex(type, value)):'', question:String(x.question||'').trim().slice(0,200)||ruleQuestion(type, value, x.label), evidence:String(x.evidence||'').trim().slice(0,200), on:(x.on===false)?false:true, src:src||x.src||'manual'};
    var k=ruleKey(r), p=RULES.filter(function(o){ return ruleKey(o)===k; })[0]; if(p){ if(!p.evidence&&r.evidence) p.evidence=r.evidence; if(!p.label&&r.label) p.label=r.label; return false; } if(RULES.length>=30) return false; RULES.push(r); return true; }
  function renderRules(){ $('mwRules').innerHTML=RULES.map(function(r,i){ return '<div class="q'+(r.on?'':' off')+'"><div class="ql"><span class="qt'+(MATCHABLE[r.type]?'':' tag')+'">'+esc(RT[r.type])+(MATCHABLE[r.type]?'':' · 태그')+'</span><div class="qq">'+esc(r.question)+'<small>'+esc(r.label)+(r.rule?' · 규칙 '+esc(r.rule):'')+(r.evidence?' · 근거: '+esc(r.evidence):'')+(r.src==='ai'?' · AI 제안':r.src==='auto'?' · 적용 차량에서':'')+'</small></div><div class="yn"><button type="button" class="yes'+(r.on?' on':'')+'" data-yes="'+i+'">예</button><button type="button" class="no'+(r.on?'':' on')+'" data-no="'+i+'">아니오</button></div><button type="button" class="qx" data-delrule="'+i+'" title="빼기">×</button></div></div>'; }).join('')
      ||'<div class="note" style="padding:4px 0 6px">캡처를 붙여넣으면 AI가 엔진·변속기·디퍼런셜·오일 등급·품번·모델 등급을 찾아 여기서 묻습니다. 아래에서 직접 추가할 수도 있습니다.</div>'; }
  function c2msg(t){ var el=$('mwC2Msg'); el.textContent=t||''; msg(t); }
  function flashEl(el){ if(!el) return; el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); }
  function finalText(){ var tmp=document.createElement('div'); tmp.innerHTML=$('mwFinal').innerHTML.replace(/<br\s*\/?>/gi,' · '); return tmp.textContent.split('제원 페이지는')[0].replace(/\s+/g,' ').replace(/\s*·\s*$/,'').trim(); }
  $('mwRules').addEventListener('click',function(e){ var t=e.target.closest('button'); if(!t) return; var d=t.dataset, r, what='';
    if(d.yes!=null){ r=RULES[+d.yes]; r.on=true; what=RT[r.type]+' '+r.value+' 규칙 켬'; } else if(d.no!=null){ r=RULES[+d.no]; r.on=false; what=RT[r.type]+' '+r.value+' 규칙 끔'; } else if(d.delrule!=null){ r=RULES[+d.delrule]; RULES.splice(+d.delrule,1); what=RT[r.type]+' '+r.value+' 규칙 뺌'; } else return;
    afterRules(); c2msg(what+' → '+finalText()); flashEl($('mwFinal')); var card=$('mwRules').children[d.yes!=null?+d.yes:(d.no!=null?+d.no:-1)]; if(card&&card.classList) flashEl(card);
    if(d.yes!=null&&(r.type==='engine'||r.type==='trans'||r.type==='diff'||r.type==='grade'||r.type==='part')) findLearnFromRules(true); });
  $('mwRuleAdd').onclick=function(){ var ok=addRule({type:$('mwRuleType').value, value:$('mwRuleVal').value},'manual'); if(ok) $('mwRuleVal').value=''; afterRules(); c2msg(ok?('규칙을 넣었습니다 → '+finalText()):'값이 없거나 이미 있습니다.'); flashEl($('mwFinal')); if(ok) findLearnFromRules(true); };
  $('mwRuleVal').addEventListener('keydown',function(e){ if(e.key==='Enter'){ e.preventDefault(); $('mwRuleAdd').onclick(); } });
  function afterRules(){ renderRules(); renderApplies(); deriveRules(); renderLearn(); }
  function activeRules(type){ return RULES.filter(function(r){ return r.on&&(!type||r.type===type); }); }
  // 범위 (전 차종 / 차대 한정)
  function setRange(v, src){ RANGE=v==='all'?'all':'listed'; if(src) RANGE_SRC=src; $('mwRangeAll').classList.toggle('on',RANGE==='all'); $('mwRangeListed').classList.toggle('on',RANGE==='listed'); deriveRules(); }   // src: 'user'(직접 선택) · 'ai'(AI 제안) · ''(자동)
  $('mwRangeAll').onclick=function(){ setRange('all','user'); c2msg('전 차종 → '+finalText()); flashEl($('mwFinal')); }; $('mwRangeListed').onclick=function(){ setRange('listed','user'); c2msg('차대 한정 → '+finalText()); flashEl($('mwFinal')); };
  function autoRange(){ if(RANGE_SRC) return; var comp=activeRules().some(function(r){ return r.type==='trans'||r.type==='diff'||r.type==='grade'||r.type==='part'; }); var aiCh=APPLIES.some(function(a){ return a.src==='ai'; }); setRange((comp&&!aiCh)?'all':'listed',false); }

  // ── 적용 차량 (차대·모델·엔진) 목록 ──
  var SRC={ai:'AI',learn:'학습',pick:'목록',manual:'직접'};
  function applyKey(a){ return a.chassis+'|'+modelKey(a.model); }
  function addApply(a, src){ if(!a) return false; var x={chassis:normChassis(a.chassis), model:String(a.model||'').trim().replace(/\s+/g,' ').slice(0,60), engine:engFamily(a.engine), engine_full:engFull(a.engine_full||a.engine), series:String(a.series||''), generation_key:String(a.generation_key||''), variant_key:String(a.variant_key||''), note:String(a.note||'').slice(0,120), src:src||a.src||'manual'}; if(!x.chassis) return false;
    var k=applyKey(x), p=APPLIES.filter(function(o){ return applyKey(o)===k; })[0]; if(p){ if(!p.engine&&x.engine) p.engine=x.engine; if(!p.engine_full&&x.engine_full) p.engine_full=x.engine_full; if(!p.note&&x.note) p.note=x.note; if(!p.series&&x.series) p.series=x.series; return false; }
    if(APPLIES.length>=40) return false; APPLIES.push(x); if(x.engine) addRule({type:'engine', value:x.engine, on:!activeRules().some(function(r){ return r.type==='trans'||r.type==='diff'||r.type==='grade'; })},'auto'); return true; }   // 변속기·디퍼런셜·등급 기준 매뉴얼이면 엔진 규칙은 기본 '아니오'로 묻기만
  function addAppliesRaw(list, src){ var n=0; (list||[]).forEach(function(a){ if(addApply(a,src)) n++; }); return n; }
  function afterApplies(){ autoRange(); afterRules(); }
  function renderApplies(){ $('mwApplies').innerHTML=APPLIES.map(function(a,i){ var unk=!chassisKnown(a.chassis); return '<span class="ac'+(unk?' unk':'')+'"><b>'+esc(a.chassis)+'</b>'+(a.model?' '+esc(a.model):' <i>전체</i>')+(a.engine?' <i>'+esc(a.engine)+(a.engine_full?' '+esc(a.engine_full):'')+'</i>':'')+(a.note?' <i title="'+esc(a.note)+'">※</i>':'')+'<em class="'+esc(a.src)+'">'+(SRC[a.src]||'')+'</em>'+(unk?'<em class="unk" title="서버 차종 목록에 없음">미등록</em>':'')+'<button type="button" data-delapply="'+i+'" title="빼기">×</button></span>'; }).join('')||'<span class="note">아직 없습니다 — 캡처에서 읽히거나, 아래에서 고르거나 적어 추가합니다. 전 차종 모드에서는 비워 두어도 됩니다.</span>'; renderUnknown(); }
  function renderUnknown(){ var el=$('mwUnknown'); var ks=uniq(APPLIES.map(function(a){ return chassisKnown(a.chassis)?'':a.chassis; })); el.style.display=ks.length?'':'none'; el.textContent=ks.length?('서버 차종 목록에 아직 없는 차대: '+ks.join(', ')+' — 제원 페이지가 없어 지금은 표시되지 않지만, 연결 규칙과 공통 차종 학습에는 들어갑니다. 차종을 등록하면 자동으로 붙습니다.'):''; }
  $('mwApplies').addEventListener('click',function(e){ var t=e.target.closest('[data-delapply]'); if(!t) return; APPLIES.splice(+t.dataset.delapply,1); afterApplies(); });

  // ── 최종 연결 규칙: 질문 답 + 적용 차량 + 범위에서 자동 계산 (직접 고친 칸은 유지) ──
  function deriveModelMatch(){ var mr=uniq(activeRules('model').map(function(r){ return r.rule; })); if(mr.length) return mr.join('|'); if(AI_RULES.model_match){ var ok=true; try{ var re=new RegExp(AI_RULES.model_match,'i'); APPLIES.forEach(function(a){ if(a.model&&!re.test(a.model)) ok=false; }); }catch(e){ ok=false; } if(ok) return AI_RULES.model_match; }
    if(!APPLIES.length||APPLIES.some(function(a){ return !a.model; })) return ''; var grade=null; for(var i=0;i<APPLIES.length;i++){ var m=APPLIES[i].model.match(/(\d{2})\s*AMG/i); if(!m||(grade&&grade!==m[1])) return ''; grade=m[1]; } return grade?(grade+'\\s*AMG'):''; }
  function deriveRules(){ var ch=uniq(APPLIES.map(function(a){ return a.chassis; })), en=uniq(activeRules('engine').map(function(r){ return r.rule; })), tr=uniq(activeRules('trans').map(function(r){ return r.rule; }));
    if(!DIRTY.chassis) $('mwChassis').value=RANGE==='all'?'':ch.join(','); if(!DIRTY.engine) $('mwEngineMatch').value=en.join('|'); if(!DIRTY.model) $('mwModelMatch').value=deriveModelMatch(); if(!DIRTY.trans) $('mwTransMatch').value=tr.join('|')||AI_RULES.trans_match||'';
    var f=[], em=$('mwEngineMatch').value, tm=$('mwTransMatch').value, mm=$('mwModelMatch').value, cm=$('mwChassis').value;
    f.push(tm?'변속기 <b>'+esc(activeRules('trans').map(function(r){ return r.label; }).join(', ')||tm)+'</b>':''); f.push(em?'엔진 <b>'+esc(activeRules('engine').map(function(r){ return r.value; }).join(', ')||em)+'</b>':''); f.push(mm?'모델 등급 <b>'+esc(mm)+'</b>':''); f.push(cm?'차대 <b>'+esc(cm)+'</b>':'');
    var tags=activeRules().filter(function(r){ return !MATCHABLE[r.type]; }).map(function(r){ return RT[r.type]+' '+r.value; });
    var head=f.filter(Boolean).length?('연결: '+f.filter(Boolean).join(' + ')+(cm?'':' → 규칙에 맞는 <b>전 차종</b>')):'연결 규칙이 아직 없습니다 — 이대로 접수하면 어떤 페이지에도 붙지 않습니다. 캡처를 읽히거나 규칙을 직접 추가하세요.';
    $('mwFinal').innerHTML=head+(tags.length?'<br><span class="note">태그(검색어·표시·학습): '+esc(tags.join(' · '))+'</span>':'')+(APPLIES.length?'<br><span class="note">적용 차량 '+APPLIES.length+'대 — '+(RANGE==='all'?'전 차종 모드에서는 참고·학습용(차대로 거르지 않음)':'이 차대에만 연결')+'</span>':'');
    var d=Object.keys(DIRTY).filter(function(k){ return DIRTY[k]; }); $('mwRuleNote').textContent=d.length?('직접 고친 칸('+d.map(function(k){ return {engine:'엔진',chassis:'차대',model:'모델명',trans:'변속기'}[k]; }).join(', ')+')은 자동 계산에서 제외됩니다.'):'질문 답·적용 차량·범위에서 자동 계산됩니다. 고치면 그 칸은 그대로 유지됩니다.'; }
  ROOT.addEventListener('input',function(e){ var r=e.target&&e.target.dataset?e.target.dataset.rule:''; if(r){ DIRTY[r]=true; deriveRules(); } });
  $('mwRuleReset').onclick=function(){ DIRTY={engine:false,chassis:false,model:false,trans:false}; deriveRules(); };

  // ── 연결 모델 미리보기 (manual-submit v5.3 preview · 회원 토큰) — 접수·승인 때와 같은 규칙·자동 보정으로 어떤 차량에 붙는지 접수 전에 본다 ──
  function seriesKr(s){ var x=META.series.filter(function(q){ return q.series===s; })[0]; return x?x.kr:String(s||'').replace(/^[a-z0-9]+_/,'').toUpperCase(); }
  function previewMatch(){ var c=collect(); var btn=$('mwMatchBtn'); var box=$('mwMatch'); btn.disabled=true; box.style.display=''; box.innerHTML='<span class="note">서버에서 연결 차량을 세는 중…</span>';
    var hasRule=!!(c.engine_match.trim()||c.trans_match.trim()||c.model_match.trim()||c.chassis.trim());
    if(!hasRule){ btn.disabled=false; box.innerHTML='<div class="mno">연결 규칙이 아직 없습니다 — 캡처를 읽히거나 "규칙 직접 추가"로 엔진·변속기·차대를 넣은 뒤 확인하세요. 이대로 접수하면 어떤 제원 페이지에도 붙지 않습니다.</div>'; return; }
    post('preview',{fix:true, doc:{brand:c.brand, job_key:c.job_key, engine_match:c.engine_match, trans_match:c.trans_match, model_match:c.model_match, chassis:c.chassis.split(',').map(function(s){ return s.trim(); }).filter(Boolean)}}).then(function(d){ btn.disabled=false;
      if(!d||d.count==null){ box.innerHTML='<div class="mno">'+esc((d&&d.error)||'확인하지 못했습니다')+'</div>'; return; }
      var r=d.rules||{}, h=[];
      h.push('<div><b>지금 규칙에 맞는 차량 '+d.count+'대</b>'+(d.count>300?' <span class="note">(목록은 300대까지)</span>':'')+(r.brand&&r.brand!==c.brand?' <span class="mfx">· 서버가 브랜드를 '+esc(brandKr(c.brand))+' → '+esc(brandKr(r.brand))+' 로 봅니다</span> <button type="button" class="btn sec sm" data-setbrand="'+esc(r.brand)+'">'+esc(brandKr(r.brand))+'로 바꾸기</button>':'')+'</div>');
      if((d.fixes||[]).length) h.push('<div class="mfx">접수 때 서버가 자동으로 고칠 내용: '+d.fixes.map(esc).join(' / ')+'</div>');
      if(!d.count) h.push('<div class="mno">연결되는 차량이 없습니다 — 2번 규칙(엔진·변속기·모델명·차대)과 브랜드를 확인하세요. 변속기 규칙은 카탈로그의 변속기 오일 규격 글(예: 725.0 · GA8HP)과 맞아야 합니다.</div>');
      (d.groups||[]).forEach(function(g){ h.push('<div class="mg"><b>'+esc(seriesKr(g.series))+'</b> '+esc(g.codes||'')+' · '+g.n+'대 <span class="note">'+esc((g.models||[]).join(', ')+((g.models||[]).length<g.n?' …':''))+((g.engines||[]).length?' · 엔진 '+esc(g.engines.join(', ')):'')+'</span></div>'); });
      if(d.count) h.push('<div class="note">이 차량들의 제원 페이지 "작업 방법"에 승인 후 표시됩니다. 빠진 차종이 있으면 규칙을 넓히고(예: 차대 비우기 → 전 차종), 엉뚱한 차종이 있으면 규칙을 좁히세요(모델 등급·차대).</div>');
      box.innerHTML=h.join(''); })
    .catch(function(){ btn.disabled=false; box.innerHTML='<div class="mno">서버에 연결하지 못했습니다</div>'; }); }
  $('mwMatchBtn').onclick=previewMatch;
  $('mwMatch').addEventListener('click',function(e){ var t=e.target.closest('[data-setbrand]'); if(!t) return; var b=t.dataset.setbrand; if(!META.brands.some(function(x){ return x.brand===b; })) return; $('mwBrand').value=b; fillBrandLists(); deriveRules(); c2msg('브랜드를 '+brandKr(b)+'로 바꿨습니다. 사진을 다시 읽히려면 각 사진의 "다시 읽기"를 누르세요.'); previewMatch(); });

  // ── 목록에서 고르기 → 추가 ──
  $('mwPickAdd').onclick=function(){ var g=genOf($('mwGen').value); if(!g){ c2msg('차종과 세대를 먼저 고른 뒤 + 추가를 누르세요.'); flashEl($('mwApplies')); return; } var v=curVar(); var n=0;
    genChassis(g).forEach(function(c){ if(addApply({chassis:c, model:v?v.model_type:'', engine:v?v.engine_code:'', series:$('mwSeries').value, generation_key:g.generation_key, variant_key:v?v.variant_key:''},'pick')) n++; });
    afterApplies(); c2msg(n?(n+'대를 적용 차량에 넣었습니다 → '+finalText()):'이미 들어 있습니다.'); flashEl($('mwApplies')); };
  // ── 직접 입력 → 추가 ──
  function parseQuick(s){ var toks=String(s||'').trim().split(/\s+/).filter(Boolean); if(!toks.length) return null; var chassis='', engine='', rest=[];
    toks.forEach(function(t){ var u=t.toUpperCase();
      if(!engine&&(/^(OM|M)\d{3}(\.\d{3})?$/.test(u)||/^\d{3}\.\d{3}$/.test(u))){ engine=u; return; }
      if(/^[BNS]\d{2}$/.test(u)){ if(chassis&&!engine) engine=u; else if(!chassis) chassis=u; else rest.push(t); return; }
      if(!chassis&&(/^[A-Z]{0,2}\d{3}$/.test(u)||/^\d{3}\.\d+$/.test(u)||/^[A-Z]\d{2}$/.test(u)||/^\d[A-Z]$/.test(u))){ chassis=normChassis(u); return; }
      rest.push(t); });
    if(!chassis) return null; return {chassis:chassis, model:rest.join(' '), engine:engine}; }
  $('mwQuickAdd').onclick=function(){ var p=parseQuick($('mwQuick').value); if(!p){ c2msg('차대를 찾지 못했습니다. 예) 463 G 55 AMG M113'); return; } var ok=addApply(p,'manual'); afterApplies(); if(ok) $('mwQuick').value=''; c2msg(ok?('적용 차량에 넣었습니다 → '+finalText()):'이미 들어 있습니다.'); flashEl($('mwApplies')); };
  $('mwQuick').addEventListener('keydown',function(e){ if(e.key==='Enter'){ e.preventDefault(); $('mwQuickAdd').onclick(); } });

  // ── 공통 차종 찾기 (서버 학습표 + 카탈로그 · 엔진뿐 아니라 변속기·디퍼런셜·등급·품번 기준) ──
  function post(action, body){ body.action=action; body.token=TOKEN; return fetch(FN+'manual-submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(r){ return r.json(); }); }
  function comps(){ return activeRules().filter(function(r){ return r.type!=='engine'&&r.type!=='model'; }).map(function(r){ return {ctype:r.type, code:r.value}; }); }
  function findLearn(engines, models, cps, auto){ engines=uniq((engines||[]).map(engFamily)); models=uniq((models||[]).map(function(m){ return String(m||'').trim(); })); cps=cps||[]; if(!engines.length&&!models.length&&!cps.length){ if(!auto) msg('규칙(엔진·변속기 등)이나 적용 차량을 먼저 넣어 주세요.'); return; }
    LEARN_FOR=uniq(engines.concat(cps.map(function(c){ return RT[c.ctype]+' '+c.code; }))).join(', ')||models.join(', '); $('mwLearn').style.display=''; $('mwLearnTitle').textContent='함께 쓰이는 차종을 찾는 중…'; $('mwLearnChips').innerHTML='';
    post('applies',{brand:$('mwBrand').value, engines:engines, models:models, comps:cps}).then(function(d){ LEARN=(d&&d.items)||[]; renderLearn(); }).catch(function(){ $('mwLearnTitle').textContent='서버에 연결하지 못했습니다.'; }); }
  function findLearnFromRules(auto){ findLearn(activeRules('engine').map(function(r){ return r.value; }), APPLIES.map(function(a){ return a.model; }), comps(), auto); }
  function learnLabel(a){ return a.source==='approved'?('승인 '+(a.seen||1)+'회'):a.source==='catalog'?'카탈로그':'학습'; }
  function renderLearn(){ if($('mwLearn').style.display==='none') return; var left=[]; LEARN.forEach(function(a,i){ var k=applyKey({chassis:normChassis(a.chassis),model:a.model}); if(!APPLIES.some(function(o){ return applyKey(o)===k; })) left.push(i); });
    if(!LEARN.length){ $('mwLearnTitle').textContent='"'+LEARN_FOR+'" 와 함께 쓰이는 차종을 아직 모릅니다 — 이 매뉴얼이 승인되면 학습됩니다.'; $('mwLearnChips').innerHTML=''; $('mwLearnAll').style.display='none'; return; }
    $('mwLearnTitle').textContent=left.length?('"'+LEARN_FOR+'" 와 함께 쓰이는 차종 '+LEARN.length+'대 (학습표·카탈로그) — '+(RANGE==='all'?'전 차종 모드에서는 참고용이지만, 넣어 두면 학습·표시에 쓰입니다':'눌러서 추가, 아닌 것은 그냥 두세요')):('"'+LEARN_FOR+'" 와 함께 쓰이는 차종 '+LEARN.length+'대가 모두 적용 차량에 들어 있습니다.');
    $('mwLearnChips').innerHTML=left.map(function(i){ var a=LEARN[i]; return '<span class="ac sug" data-learn="'+i+'" title="'+esc(a.note||'')+'"><b>'+esc(normChassis(a.chassis))+'</b>'+(a.model?' '+esc(a.model):' <i>전체</i>')+(a.engine?' <i>'+esc((a.ctype&&a.ctype!=='engine'?RT[a.ctype]+' ':'')+a.engine)+'</i>':'')+(a.note?' <i>※</i>':'')+'<em class="learn">'+esc(learnLabel(a))+'</em></span>'; }).join('')||'<span class="note">모두 적용 차량에 들어 있습니다.</span>'; $('mwLearnAll').style.display=left.length?'':'none'; }
  $('mwLearnChips').addEventListener('click',function(e){ var t=e.target.closest('[data-learn]'); if(!t) return; var a=LEARN[+t.dataset.learn]; if(!a) return; addApply({chassis:a.chassis, model:a.model, engine:a.ctype&&a.ctype!=='engine'?'':a.engine, series:a.series, note:a.note},'learn'); afterApplies(); c2msg(a.chassis+(a.model?' '+a.model:'')+' 추가 → '+finalText()); flashEl($('mwApplies')); });
  $('mwLearnAll').onclick=function(){ var n=0; LEARN.forEach(function(a){ if(addApply({chassis:a.chassis, model:a.model, engine:a.ctype&&a.ctype!=='engine'?'':a.engine, series:a.series, note:a.note},'learn')) n++; }); afterApplies(); c2msg(n+'대 추가 → '+finalText()); flashEl($('mwApplies')); };
  $('mwLearnHide').onclick=function(){ $('mwLearn').style.display='none'; };
  $('mwFindLearn').onclick=function(){ var en=activeRules('engine').map(function(r){ return r.value; }); var q=parseQuick($('mwQuick').value); if(q&&q.engine) en.push(q.engine); findLearn(en, APPLIES.map(function(a){ return a.model; }), comps(), false); };

  // ── 사진·캡처 → 행(단계) 목록 ──
  function imgRows(){ return ROWS.filter(function(r){ return r.data; }); }   // AI 로 읽을 수 있는 것(새로 올린 사진). 불러온 사진(path 만)은 이미 저장됨
  function unreadRows(){ return ROWS.filter(function(r){ return r.data&&!r.read&&!r.reading; }); }
  // ── 파일 넣기 (v10.7): 사진은 그대로, PPTX·PDF 는 브라우저에서 풀어 사진 단계로. 올린 순서를 지키려고 한 줄로 차례대로 처리 ──
  var IMPORT_CHAIN=Promise.resolve();
  function isDocFile(f){ var n=String(f.name||'').toLowerCase(), t=String(f.type||''); return /\.(pptx|pdf)$/.test(n)||/presentationml\.presentation|application\/pdf/.test(t); }
  function addFiles(files, opts){ opts=opts||{}; var list=Array.prototype.slice.call(files||[]); if(!list.length) return;
    var bad=list.filter(function(f){ return !/^image\//.test(f.type)&&!isDocFile(f); });
    if(bad.length) showWarn(bad.map(function(f){ var n=String(f.name||'').toLowerCase(); return '지원하지 않는 파일: '+(f.name||'(이름 없음)')+(/\.ppt$/.test(n)?' — 구버전 .ppt 는 파워포인트에서 ".pptx 로 저장"한 뒤 올려 주세요.':/\.(docx|doc|hwp|hwpx|xlsx|xls)$/.test(n)?' — PDF 로 저장해 올리거나 화면을 캡처해 붙여넣어 주세요.':' — 사진(jpg·png·webp)·PPTX·PDF 만 넣을 수 있습니다.'); }));
    list.forEach(function(f){ if(/^image\//.test(f.type)){ var name=opts.pasted?('붙여넣기 '+(++PASTE_N)):(f.name||''); IMPORT_CHAIN=IMPORT_CHAIN.then(function(){ return fileToRow(f, name||('사진 '+(imgRows().length+1)), {pasted:!!opts.pasted}).then(function(r){ if(!r){ showWarn(['이미지를 열지 못했습니다: '+(f.name||'')]); return; } ROWS.push(r); renderRows();
          if(opts.pasted){ var last=$('mwRows').querySelector('.rw:last-child input[data-k=text]'); if(last) last.focus(); } if($('mwAuto').checked) scheduleRead(); }); }); }
      else if(isDocFile(f)){ IMPORT_CHAIN=IMPORT_CHAIN.then(function(){ return (/\.pdf$/i.test(f.name||'')||f.type==='application/pdf')?importPdf(f):importPptx(f); }).catch(function(e){ showWarn([(f.name||'파일')+' 을(를) 읽지 못했습니다: '+(e&&e.message?e.message:e)]); msg(''); }); } }); }
  // 이미지(File·Blob) → 행: 긴 변 2000px 이내 JPEG 로 통일 (서버 3MB 한도·AI 읽기 속도)
  function fileToRow(f, name, extra){ return new Promise(function(res){ var fr=new FileReader(); fr.onload=function(){ var im=new Image(); im.onload=function(){ try{ var max=2000, sc=Math.min(1, max/Math.max(im.width||1,im.height||1)); var c=document.createElement('canvas'); c.width=Math.max(1,Math.round((im.width||1)*sc)); c.height=Math.max(1,Math.round((im.height||1)*sc)); var cx=c.getContext('2d'); cx.fillStyle='#fff'; cx.fillRect(0,0,c.width,c.height); cx.drawImage(im,0,0,c.width,c.height); var url=c.toDataURL('image/jpeg',0.88);
        var row={id:newId(), name:name||'', data:url.split(',')[1], media_type:'image/jpeg', w:c.width, h:c.height, url:url, path:'', text:'', caution:'', use:'step', use_touched:false, ai_text:'', ai_caution:'', ai_kind:'', ocr:'', read:false, reading:false, pasted:false}; Object.keys(extra||{}).forEach(function(k){ row[k]=extra[k]; }); res(row); }catch(e){ res(null); } };
      im.onerror=function(){ res(null); }; im.src=fr.result; }; fr.onerror=function(){ res(null); }; fr.readAsDataURL(f); }); }
  function canvasToRow(c, name, extra){ var url=c.toDataURL('image/jpeg',0.86); var row={id:newId(), name:name||'', data:url.split(',')[1], media_type:'image/jpeg', w:c.width, h:c.height, url:url, path:'', text:'', caution:'', use:'step', use_touched:false, ai_text:'', ai_caution:'', ai_kind:'', ocr:'', read:false, reading:false, pasted:false}; Object.keys(extra||{}).forEach(function(k){ row[k]=extra[k]; }); return row; }
  function textRow(text, name){ return {id:newId(), name:name||'', data:null, media_type:'', url:'', w:0, h:0, path:'', text:text||'', caution:'', use:'step', use_touched:true, ai_text:'', ai_caution:'', ai_kind:'', ocr:'', read:true, reading:false, pasted:false}; }
  // 외부 라이브러리는 처음 쓸 때만 불러옴 (cdnjs)
  var LIBS={}, JSZIP_URL='https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js', PDFJS_URL='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js', PDFJS_WORKER='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  function loadLib(name, url, test){ if(test()) return Promise.resolve(); if(LIBS[name]) return LIBS[name]; LIBS[name]=new Promise(function(res,rej){ var s=document.createElement('script'); s.src=url; s.async=true; s.onload=function(){ if(test()) res(); else { delete LIBS[name]; rej(new Error(name+' 라이브러리를 불러오지 못했습니다')); } }; s.onerror=function(){ delete LIBS[name]; rej(new Error(name+' 라이브러리를 불러오지 못했습니다 — 인터넷 연결·사이트 외부 스크립트 허용을 확인하세요')); }; document.head.appendChild(s); }); return LIBS[name]; }
  // ── PPTX: 슬라이드 순서 → 사진(위→아래, 왼→오른쪽) + 글 ──
  function unxml(s){ return String(s||'').replace(/<[^>]+>/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&#x([0-9a-f]+);/gi,function(_,h){ return String.fromCharCode(parseInt(h,16)); }).replace(/&#(\d+);/g,function(_,n){ return String.fromCharCode(+n); }).replace(/&amp;/g,'&'); }
  function xmlParas(xml){ var out=[], ps=String(xml||'').split(/<a:p[\s>]/); for(var i=1;i<ps.length;i++){ var seg=ps[i].split('</a:p>')[0], re=/<a:t(?:\s[^>]*)?>([\s\S]*?)<\/a:t>/g, m, t=''; while((m=re.exec(seg))) t+=m[1]; t=unxml(t).replace(/\s+/g,' ').trim(); if(t) out.push(t); } return out; }
  function relMap(rels){ var map={}, re=/<Relationship\b([^>]*?)\/?>/g, m; while((m=re.exec(String(rels||'')))){ var a=m[1], id=(a.match(/\bId="([^"]+)"/)||[])[1], tg=(a.match(/\bTarget="([^"]+)"/)||[])[1], ty=(a.match(/\bType="([^"]+)"/)||[])[1]; if(id&&tg) map[id]={target:tg, type:ty||''}; } return map; }
  function joinPath(baseDir, target){ target=String(target||'').replace(/\\/g,'/'); if(target.charAt(0)==='/') return target.replace(/^\/+/,''); var parts=(baseDir+target).split('/'), st=[]; parts.forEach(function(x){ if(x==='..') st.pop(); else if(x&&x!=='.') st.push(x); }); return st.join('/'); }
  function slidePics(xml){ var out=[], re=/<p:pic\b[\s\S]*?<\/p:pic>/g, m; while((m=re.exec(String(xml||'')))){ var s=m[0], rid=(s.match(/<a:blip\b[^>]*\br:embed="([^"]+)"/)||[])[1]; if(!rid) continue; var off=s.match(/<a:off\b[^>]*\bx="(-?\d+)"[^>]*\by="(-?\d+)"/), ext=s.match(/<a:ext\b[^>]*\bcx="(\d+)"[^>]*\bcy="(\d+)"/); out.push({rid:rid, x:off?+off[1]:0, y:off?+off[2]:0, cx:ext?+ext[1]:0, cy:ext?+ext[2]:0}); }
    out.sort(function(a,b){ var ra=Math.round(a.y/457200), rb=Math.round(b.y/457200); return (ra-rb)||(a.x-b.x); }); return out; }
  function pptxOrder(zip){ var fp=zip.file('ppt/presentation.xml'), fr=zip.file('ppt/_rels/presentation.xml.rels'); return Promise.all([fp?fp.async('string'):'', fr?fr.async('string'):'']).then(function(a){ var rm=relMap(a[1]), order=[], re=/<p:sldId\b[^>]*\br:id="([^"]+)"/g, m; while((m=re.exec(a[0]||''))){ var r=rm[m[1]]; if(r) order.push(joinPath('ppt/', r.target)); }
      if(!order.length) order=Object.keys(zip.files).filter(function(x){ return /^ppt\/slides\/slide\d+\.xml$/.test(x); }).sort(function(x,y){ return (+x.match(/(\d+)\.xml$/)[1])-(+y.match(/(\d+)\.xml$/)[1]); }); return order; }); }
  function importPptx(f){ msg('PPTX 여는 중… '+f.name); return loadLib('JSZip', JSZIP_URL, function(){ return !!window.JSZip; }).then(function(){ return window.JSZip.loadAsync(f); }).then(function(zip){ return pptxOrder(zip).then(function(order){ if(!order.length) throw new Error('슬라이드를 찾지 못했습니다 (.pptx 형식인지 확인)');
      var seen={}, cnt={pics:0, text:0, small:0, dup:0, bad:0}, ocrParts=[], chain=Promise.resolve(), firstLine='';
      order.forEach(function(path, si){ chain=chain.then(function(){ var fo=zip.file(path); if(!fo) return; msg('PPTX 슬라이드 '+(si+1)+' / '+order.length+' 푸는 중… '+f.name); var relsFile=zip.file(path.replace(/slides\/(slide[^\/]+\.xml)$/,'slides/_rels/$1.rels'));
          return Promise.all([fo.async('string'), relsFile?relsFile.async('string'):'']).then(function(a){ var xml=a[0], rm=relMap(a[1]), paras=xmlParas(xml), notesRel=Object.keys(rm).map(function(k){ return rm[k]; }).filter(function(r){ return /notesSlide/.test(r.type); })[0];
            var notesP=notesRel&&zip.file(joinPath('ppt/slides/', notesRel.target)); return (notesP?notesP.async('string'):Promise.resolve('')).then(function(nx){ var notes=xmlParas(nx).filter(function(t){ return !/^\d+$/.test(t); });
              if(!firstLine&&paras.length) firstLine=paras[0]; var slideText=paras.join(' · '), memo=slideText.slice(0,300);
              ocrParts.push('[슬라이드 '+(si+1)+']'+(paras.length?'\n'+paras.join('\n'):' (글 없음)')+(notes.length?'\n(발표자 메모) '+notes.join(' '):''));
              var pics=slidePics(xml), pchain=Promise.resolve(), k=0;
              pics.forEach(function(pc){ pchain=pchain.then(function(){ var r=rm[pc.rid]; if(!r) return; var mp=joinPath('ppt/slides/', r.target), mf=zip.file(mp); if(!mf) return;
                  if(pc.cx&&pc.cy&&pc.cx<823000&&pc.cy<823000){ cnt.small++; return; } if(seen[mp]){ cnt.dup++; return; } seen[mp]=true;
                  var ext=(mp.match(/\.([a-z0-9]+)$/i)||['',''])[1].toLowerCase(), mt={png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',gif:'image/gif',bmp:'image/bmp',webp:'image/webp',svg:'image/svg+xml'}[ext]; if(!mt){ cnt.bad++; return; }
                  return mf.async('blob').then(function(b){ if(b.size<6000){ cnt.small++; return; } return fileToRow(new Blob([b],{type:mt}), f.name+' · 슬라이드 '+(si+1)+(k>0?' · 사진 '+(k+1):''), {text:k===0?memo:''}).then(function(row){ if(!row){ cnt.bad++; return; } k++; cnt.pics++; ROWS.push(row); renderRows(); }); }); }); });
              return pchain.then(function(){ if(!k&&slideText){ cnt.text++; var tr=textRow(memo, f.name+' · 슬라이드 '+(si+1)+(si===0?' (표지 — 참고)':' (사진 없음)')); if(si===0) tr.use='ref'; ROWS.push(tr); renderRows(); } }); }); }); }); });
      return chain.then(function(){ if(ocrParts.length) appendOcr(f.name+' (PPTX 슬라이드 글 전체)', ocrParts.join('\n\n')); if(firstLine&&!$('mwTitle').value.trim()) $('mwTitle').value=firstLine.slice(0,120);
        var note='PPTX '+f.name+': 슬라이드 '+order.length+'장 → 사진 단계 '+cnt.pics+'개'+(cnt.text?', 글만 있는 단계 '+cnt.text+'개':'')+((cnt.small||cnt.dup||cnt.bad)?' (건너뜀: 작은 그림 '+cnt.small+' · 중복 '+cnt.dup+' · 못 여는 형식 '+cnt.bad+')':'')+'. 슬라이드 글은 설명 칸과 캡처 원문에 넣었습니다.';
        msg(note); if(cnt.bad) showWarn(['PPTX 안의 그림 '+cnt.bad+'개는 브라우저가 열 수 없는 형식(EMF·WMF·TIFF 등)이라 건너뛰었습니다 — 필요하면 그 슬라이드를 캡처해 붙여넣어 주세요.']);
        if(!cnt.pics&&!cnt.text) throw new Error('슬라이드에서 사진도 글도 찾지 못했습니다'); autoReadAfterImport(cnt.pics, note); }); }); }); }
  // 가져온 사진이 많으면(13장 이상) 자동 읽기를 시작하지 않고 먼저 정리할 기회를 준다 — 2장씩 읽어 장당 20~40초
  function autoReadAfterImport(n, note){ if(!n||!$('mwAuto').checked) return; if(n<=12){ scheduleRead(); return; } msg(note+' 사진이 '+n+'장이라 자동 읽기를 시작하지 않았습니다 — 필요 없는 단계(표지·목차·로고)를 × 로 뺀 뒤 "AI로 읽기"를 누르세요 (2장씩, 약 '+Math.ceil(n/2)+'회 · '+Math.ceil(n*0.6)+'~'+Math.ceil(n*1.2)+'분).'); }
  // ── PDF: 쪽마다 그림으로 (pdf.js) + 쪽 글은 캡처 원문으로 ──
  function importPdf(f){ msg('PDF 여는 중… '+f.name); return loadLib('pdf.js', PDFJS_URL, function(){ return !!window.pdfjsLib; }).then(function(){ window.pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS_WORKER; return f.arrayBuffer(); }).then(function(buf){ return window.pdfjsLib.getDocument({data:buf}).promise; }).then(function(pdf){ var n=pdf.numPages, max=n; if(n>60){ max=confirm('PDF 가 '+n+'쪽입니다. 앞 60쪽만 넣을까요? (취소하면 전체 '+n+'쪽)')?60:n; }
      var ocrParts=[], chain=Promise.resolve(), added=0;
      for(var i=1;i<=max;i++)(function(pn){ chain=chain.then(function(){ msg('PDF '+pn+' / '+max+'쪽 그림으로 바꾸는 중… '+f.name); return pdf.getPage(pn).then(function(page){ var v1=page.getViewport({scale:1}), sc=Math.min(3, Math.max(1, 1600/Math.max(v1.width,1))), vp=page.getViewport({scale:sc}); var c=document.createElement('canvas'); c.width=Math.round(vp.width); c.height=Math.round(vp.height); var cx=c.getContext('2d'); cx.fillStyle='#fff'; cx.fillRect(0,0,c.width,c.height);
          return page.render({canvasContext:cx, viewport:vp}).promise.then(function(){ return page.getTextContent().then(function(tc){ return (tc.items||[]).map(function(it){ return it.str; }).join(' ').replace(/\s+/g,' ').trim(); }).catch(function(){ return ''; }); }).then(function(text){ if(text) ocrParts.push('[PDF '+pn+'쪽]\n'+text); ROWS.push(canvasToRow(c, f.name+' · '+pn+'쪽', {})); added++; renderRows(); }); }); }); })(i);
      return chain.then(function(){ if(ocrParts.length) appendOcr(f.name+' (PDF 글 전체)', ocrParts.join('\n\n')); var note='PDF '+f.name+': '+added+'쪽을 사진 단계로 넣었습니다'+(max<n?' (앞 '+max+'쪽만)':'')+'. 쪽 글은 캡처 원문에 넣었습니다.'; msg(note); autoReadAfterImport(added, note); }); }); }
  $('mwFile').addEventListener('change',function(){ addFiles(this.files); this.value=''; });
  $('mwAddTextStep').onclick=function(){ ROWS.push({id:newId(), name:'', data:null, media_type:'', url:'', w:0, h:0, path:'', text:'', caution:'', use:'step', use_touched:true, ai_text:'', ai_caution:'', ai_kind:'', ocr:'', read:true, reading:false, pasted:false}); renderRows(); var last=$('mwRows').querySelector('.rw:last-child input[data-k=text]'); if(last) last.focus(); };
  function renderRows(){ var n=0; $('mwRows').innerHTML=ROWS.map(function(r,i){ var isStep=r.use==='step'; if(isStep) n++;
      var st=r.data?(r.reading?'<span class="st busy">AI 읽는 중</span>':(r.fail?'<span class="st fail" title="3번 읽기 실패 — 다시 읽기를 누르거나 사진을 더 작게 잘라 올려 보세요">읽기 실패</span>':(r.read?'<span class="st ok">읽음</span>':(READ_FAILS[r.id]?'<span class="st busy">다시 시도 예정 (실패 '+READ_FAILS[r.id]+'회)</span>':'<span class="st">안 읽음</span>')))):(r.path?'<span class="st ok">저장된 사진</span>':'');
      var hd='<div class="hd">'+(isStep?'<b>'+n+'</b><span>단계</span>':'<span class="st ref">참고 자료 · 단계 번호에 넣지 않음</span>')+(r.name?'<span>· '+esc(r.name)+'</span>':'')+st+'<span class="sp"></span>'
        +(hasImg(r)?'<button type="button" class="btn sec ic" data-use="'+i+'" title="'+(isStep?'규정표·제목 페이지처럼 절차가 아니면 참고로':'이 사진을 단계에 넣기')+'">'+(isStep?'참고로':'단계로')+'</button>':'')
        +(r.data&&r.read?'<button type="button" class="btn sec ic" data-reread="'+i+'" title="설명을 고친 뒤 다시 읽기">다시 읽기</button>':'')
        +'<button type="button" class="btn sec ic" data-up="'+i+'" title="위로">↑</button><button type="button" class="btn sec ic" data-down="'+i+'" title="아래로">↓</button><button type="button" class="btn sec ic" data-del="'+i+'" title="빼기">×</button></div>';
      var body='<input type="text" data-row="'+i+'" data-k="text" value="'+esc(r.text)+'" placeholder="'+(isStep?'이 사진에서 하는 일 — 한 줄 (예: 드레인 플러그를 풀어 오일을 뺀다, 토크 25Nm)':'메모 (예: 윤활유 규정표 · 슈퍼차저 오일 행)')+'">'
        +(isStep?'<input type="text" data-row="'+i+'" data-k="caution" value="'+esc(r.caution)+'" placeholder="주의 (선택)">':'')
        +(r.ai_text&&r.ai_text!==r.text?'<div class="aisug"><span>AI 문장: '+esc(r.ai_text)+'</span><button type="button" class="btn sec sm" data-aitext="'+i+'">적용</button></div>':'')
        +(isStep&&r.ai_caution&&r.ai_caution!==r.caution&&!r.caution?'<div class="aisug"><span>AI 주의: '+esc(r.ai_caution)+'</span><button type="button" class="btn sec sm" data-aicaution="'+i+'">적용</button></div>':'')
        +(isStep&&r.ai_kind==='ref'?'<div class="aihint">AI 판단: 규정표·제목 페이지 같은 참고 자료로 보입니다. 번호 순서에 그대로 두어도 되고, 단계 번호에서 빼려면 "참고로"를 누르세요.</div>':'');
      return '<div class="rw'+(isStep?'':' ref')+'">'+'<div class="th">'+(hasImg(r)&&r.url?'<img src="'+r.url+'" alt="" data-zoom="'+i+'" title="크게 보기">':(r.path?'<div class="noimg">저장된 사진<br>(미리보기 만료)</div>':'<div class="noimg">사진 없음<br>글로만 된 단계</div>'))+'</div><div class="bd">'+hd+body+'</div></div>'; }).join('')||'<div class="note" style="padding:6px 0">아직 없습니다 — 위에 붙여넣거나 사진을 추가하세요. 사진 한 장이 단계 하나가 됩니다.</div>';
    updateReadBtn(); }
  function updateReadBtn(){ var n=unreadRows().length; $('mwReadBtn').textContent='AI로 읽기'+(n?' (안 읽은 사진 '+n+'장)':''); }
  $('mwRows').addEventListener('input',function(e){ var t=e.target; if(t.dataset.row!=null){ var r=ROWS[+t.dataset.row]; r[t.dataset.k]=t.value; if(r.data&&!r.read&&!r.reading&&$('mwAuto').checked) scheduleRead(); } });
  $('mwRows').addEventListener('click',function(e){ var t=e.target.closest('button,img'); if(!t) return; var d=t.dataset, i;
    if(d.zoom!=null){ zoom(ROWS[+d.zoom].url); return; }
    if(d.use!=null){ i=+d.use; ROWS[i].use=ROWS[i].use==='step'?'ref':'step'; ROWS[i].use_touched=true; renderRows(); return; }
    if(d.reread!=null){ i=+d.reread; ROWS[i].read=false; ROWS[i].fail=false; READ_FAILS[ROWS[i].id]=0; ROWS[i].ai_text=''; ROWS[i].ai_caution=''; renderRows(); readUnread(); return; }
    if(d.aitext!=null){ i=+d.aitext; ROWS[i].text=ROWS[i].ai_text; renderRows(); return; }
    if(d.aicaution!=null){ i=+d.aicaution; ROWS[i].caution=ROWS[i].ai_caution; renderRows(); return; }
    if(d.up!=null&&+d.up>0){ i=+d.up; var x=ROWS.splice(i,1)[0]; ROWS.splice(i-1,0,x); renderRows(); return; }
    if(d.down!=null&&+d.down<ROWS.length-1){ i=+d.down; var y=ROWS.splice(i,1)[0]; ROWS.splice(i+1,0,y); renderRows(); return; }
    if(d.del!=null){ i=+d.del; if(ROWS[i].text.trim()&&!confirm('이 '+(ROWS[i].use==='step'?'단계':'참고 자료')+'를 뺄까요?')) return; ROWS.splice(i,1); renderRows(); } });
  function zoom(url){ var z=document.createElement('div'); z.style.cssText='position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.85);display:flex;align-items:center;justify-content:center;cursor:zoom-out'; z.innerHTML='<img src="'+url+'" alt="" style="max-width:96vw;max-height:94vh;object-fit:contain">'; z.onclick=function(){ document.body.removeChild(z); }; document.body.appendChild(z); }
  var pz=$('mwPaste');
  document.addEventListener('paste',function(e){ var cd=e.clipboardData; if(!cd||!cd.items) return; var files=[]; for(var i=0;i<cd.items.length;i++){ var it=cd.items[i]; if(it.kind==='file'&&/^image\//.test(it.type||'')){ var f=it.getAsFile(); if(f) files.push(f); } }
    if(files.length){ e.preventDefault(); addFiles(files,{pasted:true}); flash('이미지 '+files.length+'장을 붙여넣었습니다'+($('mwAuto').checked?' — 아래 칸에 한 줄 설명을 적어 두면 AI가 함께 읽습니다.':'.')); return; }
    if(e.target===pz){ var t=cd.getData('text/plain'); if(t&&t.trim()){ e.preventDefault(); appendOcr('붙여넣은 글', t.trim()); flash('글을 캡처 원문 칸에 넣었습니다.'); } } });
  pz.addEventListener('click',function(){ pz.focus(); });
  ['dragenter','dragover'].forEach(function(ev){ pz.addEventListener(ev,function(e){ e.preventDefault(); pz.classList.add('over'); }); });
  ['dragleave','drop'].forEach(function(ev){ pz.addEventListener(ev,function(e){ e.preventDefault(); pz.classList.remove('over'); }); });
  pz.addEventListener('drop',function(e){ var fs=e.dataTransfer&&e.dataTransfer.files; if(fs&&fs.length){ var list=Array.prototype.slice.call(fs), ni=list.filter(function(f){ return /^image\//.test(f.type); }).length, nd=list.filter(isDocFile).length; addFiles(fs,{pasted:true}); flash((ni?'이미지 '+ni+'장':'')+(ni&&nd?' · ':'')+(nd?'PPTX/PDF '+nd+'개':'')+(ni||nd?'를 넣었습니다.':'넣을 수 있는 파일이 없습니다 (사진·PPTX·PDF).')); } });
  function flash(t){ pz.classList.remove('flash'); void pz.offsetWidth; pz.classList.add('flash'); msg(t); }

  // ── 표 편집 (규정값·부품·공구·주의) ──
  function tr(cells){ return '<tr>'+cells.join('')+'</tr>'; } function inp(cls,i,k,v,ph){ return '<td><input type="text" data-'+cls+'="'+i+'" data-k="'+k+'" value="'+esc(v)+'" placeholder="'+(ph||'')+'"></td>'; }
  function renderSpecs(){ $('mwSpecs').innerHTML=SPECS.map(function(s,i){ return tr([inp('spec',i,'name',s.name,'예: 오일필터 캡 토크'),inp('spec',i,'value',s.value,'25'),inp('spec',i,'unit',s.unit,'Nm'),'<td style="text-align:center"><input type="checkbox" data-spec="'+i+'" data-k="verified"'+(s.verified?' checked':'')+'></td>','<td><button type="button" class="btn sec sm" data-delspec="'+i+'">×</button></td>']); }).join(''); }
  function renderParts(){ $('mwParts').innerHTML=PARTS.map(function(p,i){ return tr([inp('part',i,'name',p.name,'오일필터'),inp('part',i,'part_no',p.part_no,'A2701800109'),inp('part',i,'qty',p.qty,'1'),'<td><button type="button" class="btn sec sm" data-delpart="'+i+'">×</button></td>']); }).join(''); }
  function renderTools(){ $('mwTools').innerHTML=TOOLS.map(function(t,i){ return tr([inp('tool',i,'name',t.name,'렌치 소켓'),inp('tool',i,'tool_no',t.tool_no,'177 589 01 09 00'),'<td><button type="button" class="btn sec sm" data-deltool="'+i+'">×</button></td>']); }).join(''); }
  function renderWarns(){ $('mwWarns').innerHTML=WARNS.map(function(w,i){ return '<div class="row" style="margin-bottom:6px"><input type="text" data-warn="'+i+'" value="'+esc(w)+'" placeholder="예: 냉각수 온도 80℃ 이하에서 작업"><button type="button" class="btn sec sm" data-delwarn="'+i+'" style="flex:none">×</button></div>'; }).join(''); }
  function bindTable(root){ root.addEventListener('input',function(e){ var t=e.target, k=t.dataset.k; if(t.dataset.spec!=null) SPECS[+t.dataset.spec][k]=t.type==='checkbox'?t.checked:t.value; else if(t.dataset.part!=null) PARTS[+t.dataset.part][k]=t.value; else if(t.dataset.tool!=null) TOOLS[+t.dataset.tool][k]=t.value; else if(t.dataset.warn!=null) WARNS[+t.dataset.warn]=t.value; });
    root.addEventListener('change',function(e){ var t=e.target; if(t.dataset.spec!=null&&t.type==='checkbox') SPECS[+t.dataset.spec].verified=t.checked; });
    root.addEventListener('click',function(e){ var t=e.target, d=t.dataset; if(d.delspec!=null){ SPECS.splice(+d.delspec,1); renderSpecs(); } if(d.delpart!=null){ PARTS.splice(+d.delpart,1); renderParts(); } if(d.deltool!=null){ TOOLS.splice(+d.deltool,1); renderTools(); } if(d.delwarn!=null){ WARNS.splice(+d.delwarn,1); renderWarns(); } }); }
  bindTable($('c4'));
  $('mwAddSpec').onclick=function(){ SPECS.push({name:'',value:'',unit:'',verified:false}); renderSpecs(); }; $('mwAddPart').onclick=function(){ PARTS.push({name:'',part_no:'',qty:''}); renderParts(); };
  $('mwAddTool').onclick=function(){ TOOLS.push({name:'',tool_no:''}); renderTools(); }; $('mwAddWarn').onclick=function(){ WARNS.push(''); renderWarns(); };
  function renderAll(){ renderSpecs(); renderParts(); renderTools(); renderWarns(); renderRows(); }

  // ── 캡처 원문 (OCR) ──
  function appendOcr(name, text){ var ta=$('mwOcr'); ta.value=(ta.value.trim()?ta.value.replace(/\s+$/,'')+'\n\n':'')+'── ['+name+'] ──\n'+text; ocrCount(); $('mwOcrWrap').open=true; }
  function ocrCount(){ var n=$('mwOcr').value.length; $('mwOcrCnt').textContent=n?('('+n.toLocaleString()+'자)'):''; }
  $('mwOcr').addEventListener('input',ocrCount);

  // ── AI 호출 (manual-draft v5): 이미지 + 설명 + 현재 규칙·적용 차량 ──
  function aiCall(mode, imgs){ var v=curVar(), gen=genOf($('mwGen').value); var idx={}; imgs.forEach(function(r,i){ idx[r.id]=i; });
    return fetch(FN+'manual-draft',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:TOKEN, mode:mode, images:imgs.map(function(r){ return {data:r.data, media_type:r.media_type, name:r.name, memo:r.text, use:r.use}; }),
      hint:{brand:brandKr($('mwBrand').value), brand_code:$('mwBrand').value, ocr:(mode==='draft'||mode==='content')?$('mwOcr').value.slice(0,30000):'', brands:META.brands.map(function(b){ return {code:b.brand, kr:b.kr}; }), model:(v?v.model_type:'')+(gen?' ('+gen.codes+')':''), engine_code:v?v.engine_code:'', pattern:$('mwPattern').value, title:$('mwTitle').value, kind:$('mwKind').value, job_key:$('mwJobKey').value, has_specs:SPECS.length>0, labor_time_h:$('mwLaborTime').value,
        patterns:patternsOf($('mwBrand').value).map(function(p){ return {code:patCode(p), label:p.label}; }), applies:APPLIES.map(function(a){ return {chassis:a.chassis, model:a.model, engine:a.engine}; }), scope:RULES.map(function(r){ return {type:r.type, value:r.value, on:r.on}; }),
        rows:(mode==='draft'||mode==='content')?ROWS.map(function(r){ return {text:r.text, use:r.use, has_image:!!r.data, image_index:(r.data&&idx[r.id]!=null)?idx[r.id]:null}; }):[]}})}).then(function(r){ return r.json(); }); }
  function fillIfEmpty(d){ if(d.title&&!$('mwTitle').value) $('mwTitle').value=d.title; if(d.summary&&!$('mwSummary').value.trim()) $('mwSummary').value=d.summary; if(d.kind&&!KIND_TOUCHED) $('mwKind').value=d.kind; if(d.pattern&&!$('mwPattern').value) $('mwPattern').value=d.pattern; if(d.job_key&&!$('mwJobKey').value) $('mwJobKey').value=d.job_key; if(d.job_match&&!d.keywords&&!$('mwKeywords').value) $('mwKeywords').value=regexToWords(d.job_match); if(d.doc_no&&!$('mwDocNo').value) $('mwDocNo').value=d.doc_no;
    if(d.keywords&&!$('mwKeywords').value) $('mwKeywords').value=String(d.keywords); if(d.labor_time_h!=null&&d.labor_time_h!==''&&!$('mwLaborTime').value) $('mwLaborTime').value=String(d.labor_time_h);
    if(d.model_match&&!AI_RULES.model_match) AI_RULES.model_match=d.model_match; if(d.trans_match&&!AI_RULES.trans_match) AI_RULES.trans_match=d.trans_match; }
  function showWarn(lines){ $('mwDraftWarn').innerHTML=lines.map(esc).join('<br>'); $('mwDraftWarn').style.display=''; }
  function c4Note(d, add){ var n=(SPECS.length+PARTS.length+TOOLS.length+WARNS.length); var ocr=$('mwOcr').value; var hasNum=/\d+(\.\d+)?\s*(NM|N·M|L|ML|BAR|MM|℃|°C|KG)\b/i.test(ocr);
    $('mwC4Note').textContent=n?('— AI가 뽑음: 규정값 '+SPECS.length+' · 부품 '+PARTS.length+' · 공구 '+TOOLS.length+' · 주의 '+WARNS.length):(hasNum?'— 원문에 수치가 보이는데 비어 있습니다. "다시 뽑기"를 눌러 보세요':'— 아직 비어 있음 (캡처에 값이 없으면 비워 둬도 됩니다)'); }
  function mergeContent(d, replace){ var add={specs:0,parts:0,tools:0,warns:0}; if(replace){ SPECS=[]; PARTS=[]; TOOLS=[]; WARNS=[]; }
    (d.specs||[]).forEach(function(s){ if(!SPECS.some(function(x){ return x.name===s.name&&x.value===String(s.value); })){ SPECS.push({name:s.name,value:String(s.value==null?'':s.value),unit:s.unit||'',verified:false}); add.specs++; } });
    (d.parts||[]).forEach(function(p){ if(!PARTS.some(function(x){ return x.name===p.name&&x.part_no===(p.part_no||''); })){ PARTS.push({name:p.name||'',part_no:p.part_no||'',qty:String(p.qty==null?'':p.qty)}); add.parts++; } });
    (d.tools||[]).forEach(function(t){ if(!TOOLS.some(function(x){ return x.name===t.name&&x.tool_no===(t.tool_no||''); })){ TOOLS.push({name:t.name||'',tool_no:t.tool_no||''}); add.tools++; } });
    (d.warnings||[]).forEach(function(w){ w=String(w); if(w&&WARNS.indexOf(w)<0){ WARNS.push(w); add.warns++; } });
    if(d.summary&&(replace||!$('mwSummary').value.trim())) $('mwSummary').value=d.summary; return add; }
  $('mwContentBtn').onclick=function(){ var imgs=imgRows().slice(0,4); if(!imgs.length){ $('mwC4Note').textContent='— 사진이 없습니다'; return; } if(READING){ $('mwC4Note').textContent='— 사진을 읽는 중입니다. 끝난 뒤 눌러 주세요'; return; } var btn=$('mwContentBtn'); btn.disabled=true; $('mwC4Note').textContent='— AI가 사진 '+imgs.length+'장'+(imgRows().length>imgs.length?'(앞 4장)':'')+'과 캡처 원문 전체('+$('mwOcr').value.length.toLocaleString()+'자)에서 규정값·부품을 다시 뽑는 중… (30~90초)';
    aiCall('content', imgs).then(function(d){ btn.disabled=false; if(!d||!d.draft){ $('mwC4Note').textContent='— '+((d&&d.error)||'뽑지 못했습니다'); return; } var add=mergeContent(d.draft, true); renderAll(); c4Note(d.draft, add); if(d.draft.notes) showWarn(['AI 메모: '+d.draft.notes]); })
    .catch(function(){ btn.disabled=false; $('mwC4Note').textContent='— 서버에 연결하지 못했습니다'; }); };
  function applyImageResults(d, imgs, overwrite){ var n=0; (d.images||[]).forEach(function(x){ var r=imgs[x.index]; if(!r) return; n++;
      if(x.ocr){ r.ocr=x.ocr; appendOcr(r.name, x.ocr); }
      r.ai_kind=x.kind||'';   // AI 분류(step/ref)는 힌트만 — 자동으로 단계에서 빼지 않음
      if(x.text){ if(overwrite||!r.text.trim()){ r.text=x.text; r.ai_text=''; } else if(x.text!==r.text) r.ai_text=x.text; }
      else if(!r.text.trim()&&x.ocr){ r.text=('참고: '+x.ocr.split(/\n/)[0].replace(/\s*\|\s*/g,' · ').trim()).slice(0,80); }
      if(x.caution){ if(overwrite||!r.caution.trim()){ r.caution=x.caution; r.ai_caution=''; } else if(x.caution!==r.caution) r.ai_caution=x.caution; } }); return n; }
  // AI가 찾은 연결 규칙 → 질문 목록에 (이미 답한 것은 그대로) · AI 범위 제안 반영
  function mergeScope(d){ var n=0; (d.scope||[]).forEach(function(x){ if(addRule(x,'ai')) n++; }); if((d.range==='all'||d.range==='listed')&&RANGE_SRC!=='user') setRange(d.range,'ai'); return n; }
  // '아니오'로 답한 엔진은 공통 차종 찾기에서 뺀다
  function suggestLearn(d){ var en=uniq(activeRules('engine').map(function(r){ return r.value; }).concat((d.engines||[]).filter(function(e){ return !RULES.some(function(r){ return r.type==='engine'&&r.value===engFamily(e)&&!r.on; }); })).map(engFamily)); var mo=uniq(APPLIES.map(function(a){ return a.model; }).concat(d.models||[])); var cp=comps(); if(en.length||mo.length||cp.length) findLearn(en, mo, cp, true); }

  // ── AI 읽기 (mode read): 안 읽은 사진을 설명과 함께 읽어 규칙 질문·적용 차량·작업 종류·내용에 "더한다" ──
  //   v10.5: 한 번에 2장씩(READ_BATCH) 읽고 남은 사진이 있으면 자동으로 이어 읽음. 캡처 원문(OCR)이 길면 AI 출력이 커져 한 번에 많이 보내면 서버 시간 한도(약 150초)에 걸리기 때문.
  //          실패하면 1장씩으로 줄여 자동 재시도(4초, 호출 한도 초과면 20초), 같은 사진이 3번 실패하면 "읽기 실패"로 표시하고 다음 사진으로 넘어감.
  function scheduleRead(ms){ clearTimeout(READ_TIMER); READ_TIMER=setTimeout(readUnread, ms||1200); }
  function setBusy(on){ $('mwReadBtn').disabled=!!on; $('mwDraftBtn').disabled=!!on; }
  function failCount(){ return ROWS.filter(function(r){ return r.data&&r.fail; }).length; }
  function readUnread(){ if(READING){ scheduleRead(); return; } var all=unreadRows(); if(!all.length){ var nf0=failCount(); msg(nf0?('읽기 실패 '+nf0+'장 — 그 사진의 "다시 읽기"를 누르거나 더 작게 잘라 다시 올려 주세요.'):'읽을 사진이 없습니다 (모두 읽음).'); return; }
    var imgs=all.slice(0, Math.max(1, READ_BATCH)), total=imgRows().length, done=total-all.length;
    READING=true; imgs.forEach(function(r){ r.reading=true; }); renderRows(); setBusy(true);
    msg('AI가 사진을 읽는 중… '+(done+1)+(imgs.length>1?'–'+(done+imgs.length):'')+' / '+total+'장 (한 번에 '+imgs.length+'장 · 30~90초'+(total-done>imgs.length?' · 남은 사진은 자동으로 이어 읽습니다':'')+')');
    aiCall('read', imgs).then(function(d){ READING=false; setBusy(false); imgs.forEach(function(r){ r.reading=false; });
      if(!d||!d.draft){ failBatch(imgs, (d&&d.error)||'읽지 못했습니다'); return; }
      imgs.forEach(function(r){ r.read=true; r.fail=false; READ_FAILS[r.id]=0; }); AI=AI||{}; AI.reads=(AI.reads||[]).concat([{at:new Date().toISOString(), images:imgs.map(function(r){ return r.name; }), draft:d.draft}]);
      try{ mergeRead(d.draft, imgs); }catch(e){ renderRows(); showWarn(['읽은 결과를 양식에 넣다가 오류가 났습니다 (읽기는 계속합니다): '+(e&&e.message||e)]); }
      var left=unreadRows().length, nf=failCount();
      if(left) scheduleRead(600); else msg('사진 '+total+'장을 모두 읽었습니다.'+(nf?' (읽기 실패 '+nf+'장 — "다시 읽기" 가능)':'')+(d.draft.truncated?' 일부 출력이 잘렸을 수 있으니 원문을 확인해 주세요.':'')); })
    .catch(function(){ READING=false; setBusy(false); imgs.forEach(function(r){ r.reading=false; }); failBatch(imgs, '서버 응답 없음 (시간 초과 또는 연결 끊김)'); }); }
  function failBatch(imgs, err){ var gaveUp=0; imgs.forEach(function(r){ READ_FAILS[r.id]=(READ_FAILS[r.id]||0)+1; if(READ_FAILS[r.id]>=3){ r.read=true; r.fail=true; gaveUp++; } });
    READ_BATCH=1; var rate=/too_many|한도|rate|429/i.test(String(err)); var wait=rate?20000:4000; renderRows();
    var left=unreadRows().length; msg('읽기 실패: '+err+(gaveUp?' — '+gaveUp+'장은 3번 실패해 건너뜁니다.':'')+(left?' '+(wait/1000)+'초 뒤 1장씩 다시 시도합니다 (남은 '+left+'장).':''));
    if(left) scheduleRead(wait); }
  $('mwReadBtn').onclick=readUnread;
  function mergeRead(d, imgs){ var add={rules:0,applies:0,specs:0,parts:0,tools:0,warns:0};
    applyImageResults(d, imgs, false); fillIfEmpty(d); add.rules=mergeScope(d); add.applies=addAppliesRaw(d.applies,'ai');
    var c=mergeContent(d, false); add.specs=c.specs; add.parts=c.parts; add.tools=c.tools; add.warns=c.warns;
    renderAll(); afterApplies(); c4Note(d, c); var nq=mergeQuestions(d);
    var w=['읽음: 사진 '+imgs.length+'장 → 연결 규칙 질문 +'+add.rules+' · 적용 차종 +'+add.applies+' · 규정값 +'+add.specs+' · 부품 +'+add.parts+' · 공구 +'+add.tools+' · 주의 +'+add.warns];
    if(add.rules) w.push('2번 "적용 범위"에서 AI가 찾은 규칙에 예/아니오로 답해 주세요. 범위(전 차종 / 차대 한정)도 확인.'); if(nq) w.push('AI 확인 질문 '+nq+'개가 아래에 있습니다 — 답하면 바로 반영됩니다.');
    if((d.engines||[]).length||(d.models||[]).length) w.push('AI가 읽은 대상: '+((d.engines||[]).length?'엔진 '+d.engines.join(', '):'')+((d.models||[]).length?' · 모델 '+d.models.join(', '):'')+((d.chassis||[]).length?' · 차대 '+d.chassis.join(', '):''));
    if(d.notes) w.push('AI 메모: '+d.notes); w.push('설명을 적어 둔 사진은 그 뜻을 지키고, AI 문장은 제안으로만 보입니다. 규정값은 캡처 원문과 대조한 뒤 확인란에 체크해 주세요.'); showWarn(w); msg('읽었습니다.'); suggestLearn(d); }

  // ── AI 초안 (mode draft): 사진 전체 + 작성자 문장을 종합해 단계를 새로 정리 (규칙·적용 차량·원문은 유지) ──
  var DROPPED=[];
  $('mwDraftBtn').onclick=function(){ if(!ROWS.length){ msg('사진을 먼저 붙여넣거나 올려 주세요.'); return; } if(READING){ msg('사진을 읽는 중입니다 — 끝난 뒤 초안을 만들어 주세요.'); return; }
    var imgs=imgRows().slice(0,3); if(!confirm('적어 둔 설명 전체'+(imgs.length?'와 사진 '+imgs.length+'장'+(imgRows().length>imgs.length?'(앞 3장 — 나머지 사진은 읽어 둔 원문으로 참고)':''):'')+', 캡처 원문을 종합해 단계 문장·규정값·부품·공구·주의를 새로 정리합니다 (연결 규칙·적용 차량·캡처 원문은 유지, 사진 순서는 AI가 다듬을 수 있음). 계속할까요?')) return;
    var btn=$('mwDraftBtn'); btn.disabled=true; $('mwReadBtn').disabled=true; msg('AI가 설명 전체와 사진 '+imgs.length+'장, 원문을 종합하는 중… (30~90초)'); $('mwDraftWarn').style.display='none';
    aiCall('draft', imgs).then(function(d){ btn.disabled=false; $('mwReadBtn').disabled=false; if(!d||!d.draft){ msg((d&&d.error)||'초안을 만들지 못했습니다.'); return; } AI=AI||{}; AI.draft=d.draft; applyDraft(d.draft, imgs); msg('초안을 채웠습니다. 숫자와 순서를 확인해 주세요.'); })
    .catch(function(){ btn.disabled=false; $('mwReadBtn').disabled=false; msg('서버에 연결하지 못했습니다.'); }); };
  function applyDraft(d, imgs){ DROPPED=[]; fillIfEmpty(d); if(d.summary) $('mwSummary').value=d.summary; var nr=mergeScope(d), n=addAppliesRaw(d.applies,'ai');
    var ocrEmpty=!$('mwOcr').value.trim(); (d.images||[]).forEach(function(x){ var r=imgs[x.index]; if(!r) return; if(x.ocr&&ocrEmpty){ r.ocr=x.ocr; appendOcr(r.name, x.ocr); } r.ai_kind=x.kind||''; r.read=true; r.ai_text=''; r.ai_caution=''; });
    if((d.steps||[]).length){ var used={}, out=[], textOnly=ROWS.filter(function(r){ return !r.data; });
      d.steps.forEach(function(s){ var r=(s.image_index!=null)?imgs[s.image_index]:null; if(r&&!used[r.id]){ used[r.id]=1; r.text=s.text; r.caution=s.caution||''; r.use='step'; out.push(r); return; }
        var same=textOnly.filter(function(t){ return !used[t.id]&&t.text.trim()===s.text.trim(); })[0]; if(same){ used[same.id]=1; same.caution=s.caution||same.caution; out.push(same); return; }
        out.push({id:newId(), name:'', data:null, media_type:'', url:'', w:0, h:0, path:'', text:s.text, caution:s.caution||'', use:'step', use_touched:true, ai_text:'', ai_caution:'', ai_kind:'', ocr:'', read:true, reading:false, pasted:false}); });
      var dropped=[]; ROWS.forEach(function(r){ if(!used[r.id]){ if(r.data){ var x=(d.images||[]).filter(function(y){ return imgs[y.index]===r; })[0]; if(x&&x.text&&!r.text.trim()) r.text=x.text; out.push(r); } else if(r.text.trim()) dropped.push(r.text); } });
      ROWS=out; if(dropped.length) DROPPED=dropped; }
    else applyImageResults(d, imgs, true);
    mergeContent(d, true);
    renderAll(); afterApplies(); c4Note(d, null); mergeQuestions(d);
    var w=['초안: 단계 '+ROWS.filter(function(r){ return r.use==='step'; }).length+' · 연결 규칙 질문 +'+nr+' · 적용 차종 +'+n+' · 규정값 '+SPECS.length+' · 부품 '+PARTS.length+' · 공구 '+TOOLS.length+' · 주의 '+WARNS.length]; if(DROPPED.length) w.push('AI 정리에 합쳐지거나 빠진 문장 '+DROPPED.length+'개: '+DROPPED.join(' / ')+' — 필요하면 "+ 사진 없는 단계"로 다시 넣으세요'); if(d.notes) w.push('AI 메모: '+d.notes); w.push('규정값은 AI가 읽은 값입니다. 캡처 원문과 대조한 뒤 확인란에 체크해 주세요.'); showWarn(w); suggestLearn(d); }

  // ── 임시 저장 (이미지 제외 · 설명·순서·규칙 답은 저장됨) ──
  var FIELDS={brand:'mwBrand',series:'mwSeries',generation_key:'mwGen',variant_key:'mwVar',pattern:'mwPattern',kind:'mwKind',job_key:'mwJobKey',title:'mwTitle',source_doc:'mwDocNo',summary:'mwSummary',engine_match:'mwEngineMatch',chassis:'mwChassis',model_match:'mwModelMatch',trans_match:'mwTransMatch',author_name:'mwAuthor',author_note:'mwNote',ocr_text:'mwOcr',labor_time_h:'mwLaborTime',labor_note:'mwLaborNote',keywords:'mwKeywords'};
  function collect(){ var o={}; Object.keys(FIELDS).forEach(function(k){ o[k]=$(FIELDS[k]).value; }); o.job_match=wordsToRegex(o.keywords); o.specs=SPECS; o.parts=PARTS; o.tools=TOOLS; o.warnings=WARNS; o.rows=ROWS.map(function(r){ return {name:r.name, had_image:!!r.data, text:r.text, caution:r.caution, use:r.use}; }); o.applies=APPLIES; o.scope=RULES; o.range=RANGE; o.range_src=RANGE_SRC; o.ai_rules=AI_RULES; o.dirty=DIRTY; o.kind_touched=KIND_TOUCHED; return o; }
  function restore(o){ if(o.job_match&&!o.keywords) o.keywords=regexToWords(o.job_match); Object.keys(FIELDS).forEach(function(k){ var id=FIELDS[k]; if(o[k]!=null&&id!=='mwGen'&&id!=='mwVar'&&id!=='mwSeries'&&id!=='mwBrand') $(id).value=o[k]; });
    SPECS=o.specs||[]; PARTS=o.parts||[]; TOOLS=o.tools||[]; WARNS=o.warnings||[];
    var rows=o.rows||(o.steps||[]).map(function(s){ return {text:s.text, caution:s.caution, use:'step'}; });
    ROWS=rows.filter(function(r){ return (r.text||'').trim(); }).map(function(r){ return {id:newId(), name:r.had_image?(r.name||'')+' (사진은 다시 올려 주세요)':'', data:null, media_type:'', url:'', w:0, h:0, path:'', text:r.text||'', caution:r.caution||'', use:r.use==='ref'?'ref':'step', use_touched:true, ai_text:'', ai_caution:'', ai_kind:'', ocr:'', read:true, reading:false, pasted:false}; });
    RULES=[]; (o.scope||[]).forEach(function(r){ addRule(r, r.src); }); APPLIES=[]; (o.applies||[]).forEach(function(a){ addApply(a,a.src); }); if(o.ai_rules) AI_RULES=o.ai_rules; if(o.dirty) DIRTY=o.dirty; KIND_TOUCHED=!!o.kind_touched; RANGE_SRC=o.range_src||''; setRange(o.range||'listed','');
    renderAll(); ocrCount(); afterApplies(); if(o.engine_match!=null&&o.engine_match!==$('mwEngineMatch').value){ DIRTY.engine=true; $('mwEngineMatch').value=o.engine_match; } if(o.chassis!=null&&o.chassis!==$('mwChassis').value){ DIRTY.chassis=true; $('mwChassis').value=o.chassis; } deriveRules(); }
  $('mwSaveBtn').onclick=function(){ try{ localStorage.setItem('s9mw_draft', JSON.stringify(collect())); $('mwStatus').textContent='이 기기에 임시 저장했습니다 (설명·순서·규칙은 저장되지만 이미지는 저장되지 않음).'; }catch(e){ $('mwStatus').textContent='임시 저장 실패'; } };
  try{ var saved=localStorage.getItem('s9mw_draft'); if(saved){ var o=JSON.parse(saved); if(o&&(o.title||(o.applies&&o.applies.length)||(o.rows&&o.rows.length)||(o.scope&&o.scope.length))){ restore(o); $('mwStatus').innerHTML='이전 임시 저장 내용을 불러왔습니다. 이어서 쓰거나, <a href="#" id="mwResetLink" style="color:#b91c1c">새로 시작</a>으로 지울 수 있습니다.'; } } }catch(e){}
  setRange(RANGE,''); afterRules(); renderRows(); c4Note(null,null);

  // ── 미리보기: 독자가 보게 될 모양 ──
  $('mwPreviewBtn').onclick=function(){ var n=0, ch=uniq(APPLIES.map(function(a){ return a.chassis; }));
    var steps=ROWS.filter(function(r){ return r.use==='step'&&(r.text.trim()||r.data); }).map(function(r){ n++; return '<div class="pst"><div class="no">'+n+'</div><div style="flex:1;min-width:0"><div>'+esc(r.text.trim()||'(설명 없음)')+'</div>'+(r.caution?'<div class="ca">⚠ '+esc(r.caution)+'</div>':'')+(r.url?'<img src="'+r.url+'" alt="">':'')+'</div></div>'; }).join('');
    var refs=ROWS.filter(function(r){ return r.use==='ref'&&r.data; }).map(function(r){ return '<div class="pst"><div class="no" style="background:#64748b">참</div><div style="flex:1;min-width:0"><div>'+esc(r.text.trim()||r.name)+'</div><img src="'+r.url+'" alt=""></div></div>'; }).join('');
    var specs=SPECS.filter(function(x){ return x.name; }).map(function(x){ return '<tr><td>'+esc(x.name)+'</td><td><b>'+esc(x.value)+'</b> '+esc(x.unit)+'</td></tr>'; }).join(''), parts=PARTS.filter(function(p){ return p.name||p.part_no; }).map(function(p){ return '<tr><td>'+esc(p.name)+'</td><td>'+esc(p.part_no)+'</td><td>'+esc(p.qty)+'</td></tr>'; }).join(''), tools=TOOLS.filter(function(t){ return t.name||t.tool_no; }).map(function(t){ return '<tr><td>'+esc(t.name)+'</td><td>'+esc(t.tool_no)+'</td></tr>'; }).join(''), warns=WARNS.filter(Boolean).map(function(w){ return '<li>'+esc(w)+'</li>'; }).join('');
    var scope=activeRules().map(function(r){ return RT[r.type]+' '+(r.label||r.value); }).join(' · ');
    var html='<div class="close"><button type="button" class="btn sec sm" id="mwPvClose">닫기</button></div><h2>'+esc($('mwTitle').value||'(제목 없음)')+'</h2>'
      +(scope?'<div class="note">적용 범위: '+esc(scope)+(RANGE==='all'?' · 규칙에 맞는 전 차종':'')+'</div>':'')+(APPLIES.length?'<div class="note">적용 차량: '+esc(APPLIES.map(function(a){ return a.chassis+(a.model?' '+a.model:''); }).join(' · '))+(ch.length&&RANGE==='listed'?' (차대 '+esc(ch.join(','))+')':'')+'</div>':'')
      +($('mwLaborTime').value?'<div class="note">작업시간 '+esc($('mwLaborTime').value)+'시간'+($('mwLaborNote').value?' · '+esc($('mwLaborNote').value):'')+'</div>':'')
      +($('mwSummary').value.trim()?'<h3>요약</h3><div>'+esc($('mwSummary').value)+'</div>':'')
      +(specs?'<h3>규정값</h3><table>'+specs+'</table>':'')+(parts?'<h3>부품</h3><table>'+parts+'</table>':'')+(tools?'<h3>전용공구</h3><table>'+tools+'</table>':'')+(warns?'<h3>주의</h3><ul style="margin:0;padding-left:18px">'+warns+'</ul>':'')
      +'<h3>작업 순서 ('+n+')</h3>'+(steps||'<div class="note">아직 단계가 없습니다.</div>')+(refs?'<h3>참고 자료</h3>'+refs:'')
      +'<div class="note" style="margin-top:14px">※ 실제 제원 페이지의 글꼴·간격은 다를 수 있지만 순서와 내용은 이대로 실립니다.</div>';
    var pv=document.createElement('div'); pv.className='pv'; pv.innerHTML='<div class="in">'+html+'</div>'; pv.addEventListener('click',function(e){ if(e.target===pv||e.target.id==='mwPvClose') ROOT.removeChild(pv); }); ROOT.appendChild(pv); };

  // ── 접수: 이미지 업로드 → 문서 저장 ──
  $('mwSubmitBtn').onclick=function(){ try { submitNow(); } catch(err){ $('mwStatus').textContent='접수 준비 중 오류: '+(err&&err.message?err.message:err); ROOT.classList.remove('busy'); if(window.console) console.error(err); } };
  function submitNow(){ var c=collect(); if(!c.title.trim()){ $('mwStatus').textContent='제목을 입력해 주세요 (3번 작업 종류).'; $('mwTitle').focus(); return; }
    var steps=ROWS.filter(function(r){ return r.use==='step'&&(r.text.trim()||r.data); }); if(!steps.length){ $('mwStatus').textContent='작업 단계를 1개 이상 넣어 주세요 (사진을 붙여넣거나, 사진 없는 단계에 설명을 적기).'; return; }
    var blank=steps.filter(function(r){ return !r.text.trim(); }).length; if(blank&&!confirm('설명이 비어 있는 사진이 '+blank+'장 있습니다. 그대로 접수하면 그 사진은 "(설명 없음)"으로 번호 순서에 들어갑니다. 취소하고 설명을 적으면 더 좋습니다. 그래도 접수할까요?')) return;
    if(!APPLIES.length&&genOf($('mwGen').value)){ $('mwPickAdd').onclick(); c=collect(); }
    var hasRule=!!(c.engine_match.trim()||c.trans_match.trim()||c.model_match.trim()||c.chassis.trim()); if(!hasRule&&!confirm('연결 규칙이 하나도 없습니다. 이대로 접수하면 어떤 제원 페이지에도 붙지 않습니다 (관리자가 승인 때 넣을 수는 있음). 그래도 접수할까요?')) return;
    var unverified=SPECS.filter(function(s){ return s.name&&!s.verified; }).length; if(unverified&&!confirm('확인란에 체크하지 않은 규정값이 '+unverified+'개 있습니다. 그래도 접수할까요?')) return;
    var wrap=ROOT; wrap.classList.add('busy'); $('mwStatus').textContent='이미지 올리는 중…';
    var todo=ROWS.filter(function(r){ return r.data&&!r.path; }); var chain=Promise.resolve(), n=0;
    todo.forEach(function(r){ chain=chain.then(function(){ n++; $('mwStatus').textContent='이미지 올리는 중… ('+n+'/'+todo.length+')'; return post('upload',{brand:c.brand, data:r.data, media_type:r.media_type, name:r.name}).then(function(d){ if(!d||!d.path) throw new Error((d&&d.error)||'업로드 실패'); r.path=d.path; }); }); });
    chain.then(function(){ var v=curVar(); var first=APPLIES.filter(function(a){ return a.series; })[0]||{}; var engines=uniq(activeRules('engine').map(function(r){ return r.value; }).concat(APPLIES.map(function(a){ return a.engine; }))); var refs=ROWS.filter(function(r){ return hasImg(r)&&r.use==='ref'&&r.path; }), stepImgs=steps.filter(function(r){ return hasImg(r); }).length;
      var tagWords=uniq(activeRules().filter(function(r){ return !MATCHABLE[r.type]; }).map(function(r){ return r.value; }).concat(activeRules('trans').map(function(r){ return r.value; }))); var kw=uniq(c.keywords.split(',').map(function(s){ return s.trim(); }).concat(tagWords)).join(', ');
      var doc={brand:c.brand, series:first.series||c.series, generation_key:first.generation_key||c.generation_key, variant_key:first.variant_key||c.variant_key,
        model_label:(APPLIES.map(function(a){ return a.model; }).filter(Boolean).join(' · ')||(v?v.model_type:'')||activeRules('trans').map(function(r){ return r.label; }).join(' · ')).slice(0,120), engine_code:(engines.join('/')||(v?v.engine_code:'')).slice(0,40),
        pattern:c.pattern, kind:c.kind, job_key:c.job_key, job_match:wordsToRegex(kw), engine_match:c.engine_match, chassis:c.chassis.split(',').map(function(s){ return s.trim(); }).filter(Boolean), model_match:c.model_match, trans_match:c.trans_match,
        scope:RULES, range:RANGE, keywords:kw, labor_time_h:(c.labor_time_h||'').trim(), labor_note:c.labor_note,
        title:c.title, summary:c.summary, specs:SPECS, parts:PARTS, tools:TOOLS, warnings:WARNS, steps:steps.map(function(r){ return {text:r.text.trim()||'(설명 없음)', caution:r.caution, photo:r.path||''}; }),
        source_kind:(refs.length&&stepImgs)?'mixed':(refs.length?'screenshot':'photo'), source_files:refs.map(function(r){ return {path:r.path, name:r.name, note:(r.text||'').trim()}; }),
        applies:APPLIES, ocr_text:c.ocr_text, source_doc:c.source_doc, author_name:c.author_name, author_note:c.author_note, ai_draft:AI};
      $('mwStatus').textContent=EDIT_ID?'다시 접수하는 중…':'접수하는 중…'; return EDIT_ID?post('resubmit',{id:EDIT_ID, author_name:EDIT_AUTHOR||c.author_name, doc:doc}):acctSubmit(doc)/*[2027-01] S9 로그인 토큰을 함께 보냄*/; })
    .then(function(d){ wrap.classList.remove('busy'); if(!d||!d.ok){ $('mwStatus').textContent=(d&&d.error)||'접수 실패'; return; } $('mwStatus').textContent=''; $('mwDone').style.display=''; $('mwDone').textContent=(EDIT_ID?'보완해서 다시 접수했습니다 (번호 '+d.id+'). ':'접수되었습니다 (번호 '+d.id+'). ')+(d.match_count!=null?'규칙에 맞는 차량 '+d.match_count+'대. ':'')+((d.fixes||[]).length?'서버 자동 보정: '+d.fixes.join(' / ')+'. ':'')+'관리자 승인 후 제원 페이지에 표시되고, 공통 차종이 학습됩니다.'+(EDIT_ID?'':acctDoneText(d))/*[2027-01]*/; try{ localStorage.removeItem('s9mw_draft'); }catch(e){} $('mwSubmitBtn').disabled=true; EDIT_ID=null; $('mwEditing').style.display='none'; $('mwDoneNext').style.display=''; })
    .catch(function(e){ wrap.classList.remove('busy'); $('mwStatus').textContent='실패: '+(e&&e.message?e.message:'네트워크 오류'); }); };

  // ── AI 확인 질문 파이프라인: AI 질문 + 페이지가 만드는 질문 → 답을 누르면 바로 양식에 반영 ──
  function qKey(q){ return (q.field||'')+'|'+String(q.q||'').slice(0,40); }
  function addQuestion(q){ if(!q||!q.q) return false; var k=qKey(q); if(QUESTIONS.some(function(x){ return qKey(x)===k; })) return false; q.id=q.id||('q'+(QUESTIONS.length+1)); q.done=false; q.answer=''; QUESTIONS.push(q); return true; }
  function mergeQuestions(d){ var n=0;
    // ① 브랜드 불일치: AI가 읽은 브랜드가 선택과 다르면 (AI 질문에 없을 때만 페이지가 만듦)
    var bg=String(d.brand_guess||'').toLowerCase(), cur=$('mwBrand').value; var hasBrandQ=(d.questions||[]).some(function(q){ return (q.options||[]).some(function(o){ return o.action&&o.action.type==='set_brand'; }); });
    if(bg&&cur&&bg!==cur&&META.brands.some(function(b){ return b.brand===bg; })&&!hasBrandQ) n+=addQuestion({q:'캡처는 '+brandKr(bg)+' 문서로 보이는데 선택된 브랜드는 '+brandKr(cur)+'입니다. '+brandKr(bg)+'(으)로 바꿀까요?', why:'브랜드가 다르면 어떤 제원 페이지에도 붙지 않습니다', kind:'choice', field:'brand', options:[{label:brandKr(bg)+'로 변경', action:{type:'set_brand', brand:bg}},{label:brandKr(cur)+' 유지', action:{type:'none'}}]})?1:0;
    (d.questions||[]).forEach(function(q){ if(q&&q.q&&(q.kind==='text'?q.text_action:(q.options||[]).length)) n+=addQuestion({q:q.q, why:q.why||'', kind:q.kind, field:q.field||'', options:q.options||[], text_action:q.text_action||null})?1:0; });
    // ② 규정값이 없는데 원문에 수치가 보이면 · ③ 작업시간이 비면 (AI 질문에 같은 항목이 없을 때만)
    var ocr=$('mwOcr').value; var hasCap=SPECS.some(function(x){ return /주입|용량|capacity/i.test(x.name); });
    if($('mwKind').value==='fluid'&&!hasCap&&!QUESTIONS.some(function(q){ return /주입|용량/.test(q.q); })) n+=addQuestion({q:'주입량(교환량)이 규정값에 없습니다. 아시는 값이 있으면 적어 주세요 (예: 6.5).', why:'오일류 매뉴얼은 주입량이 핵심 규정값입니다', kind:'text', field:'specs', options:[], text_action:{type:'add_spec', name:'주입량', unit:'L'}})?1:0;
    if(!$('mwLaborTime').value&&!QUESTIONS.some(function(q){ return /작업시간/.test(q.q); })) n+=addQuestion({q:'작업시간(시간)을 넣을까요? (예: 1.5)', why:'작업시간은 견적·검색에 쓰입니다. 모르면 건너뛰기', kind:'text', field:'labor_time_h', options:[], text_action:{type:'set_field', field:'labor_time_h'}})?1:0;
    renderQA(); return n; }
  function renderQA(){ var open=QUESTIONS.filter(function(q){ return !q.done; }); $('mwQA').style.display=QUESTIONS.length?'':'none'; $('mwQAHead').textContent=open.length?('AI 확인 질문 '+open.length+'개 — 답하면 바로 반영됩니다 (모르면 건너뛰기)'):'확인 질문에 모두 답했습니다';
    $('mwQAList').innerHTML=QUESTIONS.map(function(q,i){ if(q.done) return '<div class="qi done"><div class="qq">'+esc(q.q)+'</div><div class="qa-ans">✓ '+esc(q.answer||'건너뜀')+'</div></div>';
      var opts=q.kind==='text'?'<input type="text" data-qtext="'+i+'" placeholder="값을 적고 적용"><button type="button" data-qapply="'+i+'">적용</button>':(q.options||[]).map(function(o,j){ return '<button type="button" data-qopt="'+i+'" data-j="'+j+'">'+esc(o.label)+'</button>'; }).join('');
      return '<div class="qi"><div class="qq">'+esc(q.q)+'</div>'+(q.why?'<div class="qw">'+esc(q.why)+'</div>':'')+'<div class="qo">'+opts+'<button type="button" class="skip" data-qskip="'+i+'">건너뛰기</button></div></div>'; }).join(''); }
  $('mwQAList').addEventListener('click',function(e){ var t=e.target.closest('button'); if(!t) return; var d=t.dataset, i, q;
    if(d.qopt!=null){ i=+d.qopt; q=QUESTIONS[i]; var o=(q.options||[])[+d.j]; if(!o) return; var r=applyAction(o.action, ''); q.done=true; q.answer=o.label+(r?' — '+r:''); renderQA(); return; }
    if(d.qapply!=null){ i=+d.qapply; q=QUESTIONS[i]; var inp=$('mwQAList').querySelector('input[data-qtext="'+i+'"]'); var v=inp?inp.value.trim():''; if(!v){ msg('값을 적어 주세요.'); return; } var r2=applyAction(q.text_action, v); q.done=true; q.answer=v+(r2?' — '+r2:''); renderQA(); return; }
    if(d.qskip!=null){ i=+d.qskip; QUESTIONS[i].done=true; QUESTIONS[i].answer=''; renderQA(); } });
  $('mwQAList').addEventListener('keydown',function(e){ if(e.key==='Enter'&&e.target.dataset.qtext!=null){ e.preventDefault(); var b=$('mwQAList').querySelector('button[data-qapply="'+e.target.dataset.qtext+'"]'); if(b) b.click(); } });
  // 답 → 양식 반영. 돌려주는 문자열은 무엇이 바뀌었는지 짧은 설명
  function applyAction(a, val){ if(!a||!a.type||a.type==='none') return '';
    if(a.type==='set_brand'){ var b=String(a.brand||'').toLowerCase(); if(!META.brands.some(function(x){ return x.brand===b; })) return '브랜드 코드를 모름'; $('mwBrand').value=b; fillBrandLists(); ROWS.forEach(function(r){ if(r.data){ r.read=false; r.ai_text=''; r.ai_caution=''; } }); renderRows(); if($('mwAuto').checked) scheduleRead(); return brandKr(b)+'로 바꾸고 다시 읽습니다'; }
    if(a.type==='set_range'){ setRange(a.range,'user'); return a.range==='all'?'전 차종':'차대 한정'; }
    if(a.type==='set_field'){ var f=a.field, v=(val!==''&&val!=null)?val:(a.value||''); var map={title:'mwTitle',summary:'mwSummary',kind:'mwKind',job_key:'mwJobKey',pattern:'mwPattern',keywords:'mwKeywords',labor_time_h:'mwLaborTime',labor_note:'mwLaborNote',source_doc:'mwDocNo'}; if(!map[f]) return ''; if(f==='kind'){ if(!/^(fluid|repair|inspection)$/.test(v)) return ''; KIND_TOUCHED=true; } if(f==='keywords'&&$('mwKeywords').value){ $('mwKeywords').value=uniq(($('mwKeywords').value+', '+v).split(',').map(function(t){ return t.trim(); })).join(', '); } else $(map[f]).value=v; return f+' 반영'; }
    if(a.type==='add_spec'){ var value=(val!==''&&val!=null)?val:(a.value||''); if(!value) return ''; SPECS.push({name:a.name||'규정값', value:String(value), unit:a.unit||'', verified:true}); renderSpecs(); c4Note(null,null); return '규정값 추가'; }
    if(a.type==='add_part'){ PARTS.push({name:a.name||'', part_no:a.part_no||'', qty:a.qty||''}); renderParts(); return '부품 추가'; }
    if(a.type==='add_rule'||a.type==='set_rule'){ var rt=a.rtype||a.type_||'other', rv=a.value||val; if(!rv) return ''; var ex=RULES.filter(function(r){ return r.type===rt&&modelKey(r.value)===modelKey(normRuleVal(rt, rv)); })[0]; if(ex){ ex.on=a.on!==false; } else addRule({type:rt, value:rv, on:a.on!==false},'ai'); afterRules(); return RT[rt]+' 규칙 '+(a.on===false?'끔':'켬'); }
    if(a.type==='add_apply'){ addApply({chassis:a.chassis, model:a.model, engine:a.engine},'ai'); afterApplies(); return '적용 차량 추가'; }
    if(a.type==='add_warning'){ var w=a.text||val; if(w&&WARNS.indexOf(w)<0){ WARNS.push(w); renderWarns(); } return '주의 추가'; }
    return ''; }

  // ── 내 접수 확인 · 보완 (작성자 이름 기준) ──
  var STT={pending:'대기',revision:'보완 요청',approved:'승인됨',rejected:'거절됨'};
  $('mwMineName').value=$('mwAuthor').value; $('mwAuthor').addEventListener('input',function(){ if(!$('mwMineName').value) $('mwMineName').value=$('mwAuthor').value; });
  $('mwMineBtn').onclick=function(){ var name=$('mwMineName').value.trim(); if(!name){ $('mwStatus').textContent='작성자 이름을 적어 주세요.'; return; } $('mwMineList').style.display=''; $('mwMineList').innerHTML='<div class="mi note">불러오는 중…</div>';
    post('mine',{author_name:name}).then(function(d){ var items=(d&&d.items)||[]; if(!items.length){ $('mwMineList').innerHTML='<div class="mi note">'+esc((d&&d.error)||'이 이름으로 접수된 매뉴얼이 없습니다.')+'</div>'; return; }
      $('mwMineList').innerHTML=items.map(function(x){ var can=(x.status==='pending'||x.status==='revision'||x.status==='rejected'); return '<div class="mi"><span class="stt '+esc(x.status)+'">'+esc(STT[x.status]||x.status)+'</span><span class="t"><b>#'+x.id+'</b> '+esc(x.title)+(x.revision_count?' <span class="note">(재접수 '+x.revision_count+'회)</span>':'')+(x.review_note?'<br><span class="note">관리자: '+esc(x.review_note)+'</span>':'')+'</span>'+(can?'<button type="button" class="btn sec sm" data-load="'+x.id+'">'+(x.status==='revision'?'보완하기':'불러와 고치기')+'</button>':'<span class="note">승인됨 — 관리자만 수정</span>')+'</div>'; }).join(''); })
    .catch(function(){ $('mwMineList').innerHTML='<div class="mi note">서버에 연결하지 못했습니다.</div>'; }); };
  $('mwMineList').addEventListener('click',function(e){ var t=e.target.closest('[data-load]'); if(!t) return; var id=+t.dataset.load; var name=$('mwMineName').value.trim(); if(ROWS.length||$('mwTitle').value){ if(!confirm('지금 작성 중인 내용을 지우고 #'+id+' 을 불러올까요?')) return; }
    t.disabled=true; post('load',{id:id, author_name:name}).then(function(d){ t.disabled=false; if(!d||!d.doc){ $('mwStatus').textContent=(d&&d.error)||'불러오지 못했습니다.'; return; } loadDoc(d.doc, name); window.scrollTo({top:0, behavior:'smooth'}); }).catch(function(){ t.disabled=false; $('mwStatus').textContent='서버에 연결하지 못했습니다.'; }); });
  function loadDoc(doc, name){ EDIT_ID=doc.id; EDIT_AUTHOR=name;
    if(doc.brand&&META.brands.some(function(b){ return b.brand===doc.brand; })){ $('mwBrand').value=doc.brand; fillBrandLists(); }
    var set=function(id,v){ $(id).value=v==null?'':String(v); };
    set('mwPattern',doc.pattern); set('mwKind',doc.kind||'repair'); KIND_TOUCHED=true; set('mwJobKey',doc.job_key); set('mwTitle',doc.title); set('mwDocNo',doc.source_doc); set('mwLaborTime',doc.labor_time_h); set('mwLaborNote',doc.labor_note); set('mwKeywords',doc.keywords||regexToWords(doc.job_match)); set('mwSummary',doc.summary); set('mwAuthor',doc.author_name||name); set('mwNote',doc.author_note); set('mwOcr',doc.ocr_text); ocrCount();
    SPECS=(doc.specs||[]).map(function(x){ return {name:x.name||'',value:String(x.value==null?'':x.value),unit:x.unit||'',verified:!!x.verified}; }); PARTS=(doc.parts||[]).map(function(p){ return {name:p.name||'',part_no:p.part_no||'',qty:String(p.qty==null?'':p.qty)}; }); TOOLS=(doc.tools||[]).map(function(t){ return {name:t.name||'',tool_no:t.tool_no||''}; }); WARNS=(doc.warnings||[]).map(String);
    ROWS=(doc.steps||[]).map(function(st){ return {id:newId(), name:st.photo?'저장된 사진':'', data:null, media_type:'', url:st.photo_url||'', w:0, h:0, path:st.photo||'', text:st.text||'', caution:st.caution||'', use:'step', use_touched:true, ai_text:'', ai_caution:'', ai_kind:'', ocr:'', read:true, reading:false, pasted:false}; })
      .concat((doc.source_files||[]).map(function(f){ return {id:newId(), name:f.name||'참고 자료', data:null, media_type:'', url:f.url||'', w:0, h:0, path:f.path||'', text:f.note||'', caution:'', use:'ref', use_touched:true, ai_text:'', ai_caution:'', ai_kind:'ref', ocr:'', read:true, reading:false, pasted:false}; }));
    RULES=[]; (doc.scope||[]).forEach(function(r){ addRule(r, r.src||'ai'); }); APPLIES=[]; (doc.applies||[]).forEach(function(a){ addApply({chassis:a.chassis, model:a.model, engine:a.engine, note:a.note},'ai'); });
    AI_RULES={model_match:doc.model_match||'', trans_match:doc.trans_match||''}; DIRTY={engine:false,chassis:false,model:false,trans:false}; QUESTIONS=[]; renderQA();
    RANGE_SRC='user'; setRange(doc.apply_range||((doc.chassis||[]).length?'listed':'all'),'user');
    renderAll(); afterApplies();
    // 저장된 규칙이 자동 계산과 다르면 그대로 유지 (직접 고친 값으로 취급)
    if((doc.engine_match||'')!==$('mwEngineMatch').value){ DIRTY.engine=true; $('mwEngineMatch').value=doc.engine_match||''; } if((doc.trans_match||'')!==$('mwTransMatch').value){ DIRTY.trans=true; $('mwTransMatch').value=doc.trans_match||''; } if((doc.model_match||'')!==$('mwModelMatch').value){ DIRTY.model=true; $('mwModelMatch').value=doc.model_match||''; } var chs=(doc.chassis||[]).join(','); if(chs!==$('mwChassis').value){ DIRTY.chassis=true; $('mwChassis').value=chs; } deriveRules(); c4Note(null,null);
    $('mwEditing').style.display=''; $('mwEditing').innerHTML='<b>#'+doc.id+' 보완 중</b> — '+esc(doc.title)+(doc.review_note?'<br>관리자 메모: '+esc(doc.review_note):'')+'<br><span class="note">고친 뒤 맨 아래 "접수하기"를 누르면 같은 번호로 다시 접수됩니다. 사진은 그대로 보관되고, 새 사진을 더 붙일 수 있습니다.</span>'; $('mwSubmitBtn').disabled=false; $('mwSubmitBtn').textContent='보완해서 다시 접수'; $('mwDone').style.display='none'; }

  // ── 새로 시작: 쓰다 만 내용·임시 저장을 모두 지우고 빈 양식으로 (브랜드·작성자 이름은 유지) ──
  function resetAll(){ var brand=$('mwBrand').value, author=$('mwAuthor').value; clearTimeout(READ_TIMER); READING=false; READ_BATCH=2; READ_FAILS={}; setBusy(false);
    ROWS=[]; RULES=[]; APPLIES=[]; LEARN=[]; LEARN_FOR=''; QUESTIONS=[]; SPECS=[]; PARTS=[]; TOOLS=[]; WARNS=[]; AI=null; EDIT_ID=null; EDIT_AUTHOR=''; RANGE='listed'; RANGE_SRC=''; AI_RULES={model_match:'',trans_match:''}; DIRTY={engine:false,chassis:false,model:false,trans:false}; KIND_TOUCHED=false; PASTE_N=0;
    Object.keys(FIELDS).forEach(function(k){ var id=FIELDS[k]; if(id!=='mwBrand'&&id!=='mwSeries'&&id!=='mwGen'&&id!=='mwVar') $(id).value=''; }); $('mwKind').value='fluid'; $('mwAuthor').value=author; $('mwQuick').value=''; $('mwRuleVal').value='';
    if(brand){ $('mwBrand').value=brand; } fillBrandLists();
    $('mwOcrCnt').textContent=''; $('mwOcrWrap').open=false; $('mwDraftWarn').style.display='none'; $('mwDraftWarn').innerHTML=''; $('mwQA').style.display='none'; $('mwLearn').style.display='none'; $('mwEditing').style.display='none'; $('mwDone').style.display='none'; $('mwDoneNext').style.display='none'; $('mwMineList').style.display='none'; $('mwMatch').style.display='none'; $('mwMatch').innerHTML=''; $('mwC2Msg').textContent=''; msg('');
    $('mwSubmitBtn').disabled=false; $('mwSubmitBtn').textContent='접수하기';
    try{ localStorage.removeItem('s9mw_draft'); }catch(e){}
    renderAll(); afterApplies(); setRange('listed',''); renderQA(); c4Note(null,null); $('mwStatus').textContent='새로 시작합니다 — 빈 양식입니다.'; window.scrollTo({top:0, behavior:'smooth'}); }
  $('mwResetBtn').onclick=function(){ var has=ROWS.length||$('mwTitle').value||APPLIES.length||RULES.length||SPECS.length; if(has&&!confirm('작성 중인 내용(사진·설명·규칙·질문 답)을 모두 지우고 새로 시작할까요? 임시 저장도 지워집니다.')) return; resetAll(); };
  $('mwNextBtn').onclick=function(){ resetAll(); };
  $('mwStatus').addEventListener('click',function(e){ if(e.target&&e.target.id==='mwResetLink'){ e.preventDefault(); $('mwResetBtn').onclick(); } });

  // ── [2027-01] S9 로그인 · 제원정보 업로드 기여 ─────────────────────────────
  //   · 접수할 때 S9 로그인 토큰을 함께 보내면 서버(manual-submit)가 누구인지 확인해 그 회원의 「제원정보 업로드」로 적는다(회원 프로필·활동 등급).
  //     「이름(표시용)」 칸은 예전 그대로 표시용이고, 누구 기록인지의 근거로 쓰이지 않는다.
  //   · 서버가 이 기능을 모르거나(예전 판) 꺼 두었으면 소개 글 아래 줄(#mwAcct)은 나오지 않고, 접수는 예전과 똑같이 된다.
  //   · 로그인은 정비제원 페이지·검수함과 같은 S9 회원 계정이고 브라우저 저장 키도 같다. 다른 화면에서 로그인해 두었으면 여기서도 로그인된 상태다.
  //   · 되돌리기: 이 묶음과, [2027-01] 로 표시한 곳(스타일 · 자리 div · 접수 줄 두 군데)을 지우면 된다.
  // S9 회원 로그인 (검수함·정비제원 페이지의 S9Member 와 같은 계정·저장 키 — 먼저 뜬 쪽을 씀). 검수함 화면(s9aauto/bmw pages/review.js)의 묶음 그대로
  (function(){
    if(window.S9Member) return;
    var SB='https://sdzcpjogqvhqkrbvzoxx.supabase.co', KEY='sb_publishable_LyJzLPc51UEWHtPtLJqqIg_ugA1D_78', LS='s9_member_session_v1';
    function load(){ try{ return JSON.parse(localStorage.getItem(LS)||'null'); }catch(e){ return null; } }
    function save(x){ try{ if(x) localStorage.setItem(LS, JSON.stringify(x)); else localStorage.removeItem(LS); }catch(e){} }
    function keep(j){ if(!j||!j.access_token) return null; var x={a:j.access_token, r:j.refresh_token, e:Math.floor(Date.now()/1000)+(j.expires_in||3600), m:(j.user&&j.user.email)||''}; save(x); return x; }
    async function auth(path, body){
      var res=await fetch(SB+'/auth/v1/'+path,{method:'POST',headers:{'Content-Type':'application/json','apikey':KEY},body:JSON.stringify(body)});
      var j={}; try{ j=await res.json(); }catch(e){}
      return {ok:res.ok, j:j, st:res.status};
    }
    var busy=null;
    async function token(){
      var x=load(); if(!x||!x.a) return '';
      if(x.e-60 > Date.now()/1000) return x.a;
      if(!busy) busy=(async function(){
        try{
          var x2=load(); if(x2&&x2.a&&x2.e-60 > Date.now()/1000) return x2.a;   // 다른 탭이 먼저 갱신했으면 그 값을 씀
          var r=await auth('token?grant_type=refresh_token',{refresh_token:(x2||x).r});
          if(r.ok){ var y=keep(r.j); if(y&&!y.m){ y.m=x.m; save(y); } return y?y.a:''; }
          var x3=load(); if(x3&&x3.a&&x3.r!==(x2||x).r&&x3.e-60 > Date.now()/1000) return x3.a;   // 갱신 경쟁에서 진 쪽: 이긴 탭의 토큰 사용
          if(r.st>=400&&r.st<500) save(null);   // 토큰이 정말 무효(400/401/403)일 때만 지움. 네트워크·서버 오류면 보존
          return '';
        }catch(e){ return ''; } finally{ busy=null; }
      })();
      return busy;
    }
    window.S9Member={
      token: token,
      adopt: function(j){ return !!keep(j); },   // 서버가 만들어 준 세션(device_login)을 같은 저장소에 넣음
      email: function(){ var x=load(); return x&&x.m||''; },
      signedIn: function(){ var x=load(); return !!(x&&x.a); },
      mustChange: function(){ try{ return !!load()&&localStorage.getItem('s9_member_mustpw')==='1'; }catch(e){ return false; } },
      login: async function(email,pw){ var r=await auth('token?grant_type=password',{email:String(email||'').trim().toLowerCase(), password:String(pw||'')}); if(r.ok&&keep(r.j)){ try{ if(String(pw)==='1234') localStorage.setItem('s9_member_mustpw','1'); else localStorage.removeItem('s9_member_mustpw'); }catch(e){} return {ok:true}; } return {ok:false, msg:(r.j&&(r.j.error_code==='email_not_confirmed'))?'메일 인증이 아직 안 됐어요. 받은 메일의 링크를 먼저 눌러 주세요.':'아이디(이메일) 또는 비밀번호가 맞지 않아요.'}; },
      setPassword: async function(pw){ var t=await token(); if(!t) return {ok:false,msg:'로그인이 만료됐어요. 다시 로그인해 주세요.'}; var res=await fetch(SB+'/auth/v1/user',{method:'PUT',headers:{'Content-Type':'application/json','apikey':KEY,'Authorization':'Bearer '+t},body:JSON.stringify({password:String(pw||'')})}); var j={}; try{ j=await res.json(); }catch(e){} if(res.ok){ try{ localStorage.removeItem('s9_member_mustpw'); }catch(e){} return {ok:true}; } return {ok:false,msg:(j&&j.error_code==='same_password')?'지금 비밀번호와 달라야 해요.':(j&&j.error_code==='weak_password')?'더 어려운 비밀번호로 정해 주세요.':'비밀번호를 바꾸지 못했어요. 잠시 후 다시 해 주세요.'}; },
      recover: async function(email){ var r=await auth('recover',{email:String(email||'').trim().toLowerCase()}); if(r.ok) return {ok:true}; var c=String((r.j&&(r.j.error_code||r.j.code))||''); return {ok:false, code:c, msg:(c==='email_address_not_authorized')?'지금은 이 주소로 메일을 보낼 수 없어요.':(r.st===429||/rate_limit/.test(c))?'메일을 너무 자주 요청했어요. 잠시 후 다시 해 주세요.':'메일을 보내지 못했어요. 잠시 후 다시 해 주세요.'}; },
      verifyCode: async function(email,code){ var r=await auth('verify',{type:'recovery', email:String(email||'').trim().toLowerCase(), token:String(code||'').replace(/\D/g,'')}); if(r.ok&&keep(r.j)) return {ok:true}; return {ok:false, msg:'인증번호가 맞지 않거나 시간이 지났어요. 다시 받아 주세요.'}; },
      logout: async function(){ var x=load(); save(null); try{ localStorage.removeItem('s9_member_mustpw'); }catch(e){} if(x&&x.a){ try{ await fetch(SB+'/auth/v1/logout',{method:'POST',headers:{'apikey':KEY,'Authorization':'Bearer '+x.a}}); }catch(e){} } }
    };
  })();
  var ACCT={state:'off', open:false, busy:false};
  var ACCT_FLAG=(function(){ try{ return /[?&]s9profile=1(&|$)/.test(location.search); }catch(e){ return false; } })();   // 시험 운영 중에는 주소에 ?s9profile=1 을 붙인 사람에게만 로그인 안내를 보인다
  function acctM(){ return window.S9Member||null; }
  function acctMail(){ var m=acctM(); try{ return (m&&m.signedIn())?String(m.email()||''):''; }catch(e){ return ''; } }
  function acctToken(){ var m=acctM(); try{ if(!m||!m.signedIn()) return Promise.resolve(''); return Promise.resolve(m.token()).then(function(t){ return t||''; },function(){ return ''; }); }catch(e){ return Promise.resolve(''); } }
  // 접수: 기능이 켜져 있고 로그인해 있을 때만 로그인 토큰을 함께 보낸다 (꺼져 있으면 예전 요청과 글자까지 같다)
  //   화면을 연 뒤에 기능이 켜졌거나 처음 확인이 실패했을 수 있으므로, 로그인해 있는데 꺼짐으로 알고 있으면 접수 직전에 한 번 더 확인한다
  function acctSubmit(doc){ var go=function(){ return acctToken().then(function(t){ var b={doc:doc}; if(t&&ACCT.state!=='off') b.session=t; return post('submit',b); }); };
    return (ACCT.state==='off'&&acctMail())?acctCheck().then(go,go):go(); }
  // 지금 로그인으로 올리면 내 기록으로 쌓이는지 서버에 묻는다 (아무것도 적지 않음). 서버가 모르는 동작이면 off 로 본다
  function acctCheck(){ return acctToken().then(function(t){ var b={}; if(t) b.session=t; return post('credit',b); })
    .then(function(d){ ACCT.state=(d&&typeof d.credit==='string')?d.credit:'off'; },function(){ ACCT.state='off'; }).then(acctRender); }
  function acctDoneText(d){ var c=d&&d.credit, mail=acctMail(), ask=' 내 기록으로 남기려면 접수 번호 '+d.id+'번을 운영자에게 알려 주세요.';
    if(c==='ok') return ' 이 접수는 '+(mail?mail+' ':'내 ')+'계정의 제원정보 업로드로 기록했습니다. 승인되면 활동 점수에 반영됩니다.';
    if(c==='pw') return ' 처음 비밀번호를 아직 바꾸지 않은 계정이라 내 기록에는 쌓이지 않았습니다.'+ask;
    if(c==='login') return ' 로그인이 풀렸거나 S9 회원 계정이 아니어서 내 기록에는 쌓이지 않았습니다.'+ask;
    if(c==='none'||(c==='test'&&ACCT_FLAG)) return ' S9 로그인 없이 접수해 내 기록에는 쌓이지 않았습니다.'+ask;
    if(c==='taken'||c==='old'||c==='doc') return ' 내 기록으로 적지 못했습니다.'+ask;
    return ''; }
  function acctRender(){ var el=$('mwAcct'); if(!el) return; var st=ACCT.state, mail=acctMail(), h='';
    if(st==='off'||(st==='test'&&!ACCT_FLAG)){ el.hidden=true; el.innerHTML=''; return; }
    var out='<button type="button" class="alink" data-acct="out">';
    if(st==='ok') h='<div class="arow"><span class="sp"><b>'+esc(mail)+'</b> 계정으로 올립니다. 접수한 자료는 내 기록(제원정보 업로드)으로 남고, 관리자 승인 뒤 활동 점수에 반영됩니다.</span>'+out+'로그아웃</button></div>';
    else if(st==='pw') h='<div><b>'+esc(mail)+'</b> 계정은 처음 비밀번호를 아직 바꾸지 않았습니다. 비밀번호를 바꿔야 접수한 자료가 내 기록으로 쌓입니다.</div>'
      +'<form data-acct-form="pw" novalidate><label>새 비밀번호<input type="password" name="p" autocomplete="new-password"></label><label>한 번 더<input type="password" name="q" autocomplete="new-password"></label>'
      +'<button type="submit" class="btn sm">비밀번호 바꾸기</button>'+out+'로그아웃</button><div class="aerr" role="alert"></div></form>';
    else if(st==='login'&&mail) h='<div class="arow"><span class="sp"><b>'+esc(mail)+'</b> 로그인은 S9 회원 계정으로 확인되지 않습니다. 접수는 되지만 내 기록에는 쌓이지 않습니다.</span>'+out+'로그아웃하고 다른 계정으로</button></div>';
    else { h='<div class="arow"><span class="sp"><b>S9 로그인</b>을 하고 접수하면 올린 자료가 내 기록(제원정보 업로드)으로 쌓입니다. 로그인하지 않아도 접수는 됩니다.</span>'+(ACCT.open?'':'<button type="button" class="btn sec sm" data-acct="open">S9 로그인</button>')+'</div>';
      if(ACCT.open) h+='<form data-acct-form="login" novalidate><label>아이디(이메일)<input type="email" name="e" autocomplete="username"></label><label>비밀번호<input type="password" name="p" autocomplete="current-password"></label>'
        +'<button type="submit" class="btn sm">로그인</button><button type="button" class="alink" data-acct="close">닫기</button><div class="aerr" role="alert"></div></form>'; }
    el.className='acct'+((st==='pw'||(st==='login'&&mail))?' warn2':''); el.hidden=false; el.innerHTML=h; }
  (function(){ var el=$('mwAcct'); if(!el) return;
    el.addEventListener('click',function(e){ var t=(e.target&&e.target.closest)?e.target.closest('[data-acct]'):null; if(!t||ACCT.busy) return; var a=t.getAttribute('data-acct');
      if(a==='open'){ ACCT.open=true; acctRender(); var i=el.querySelector('input[name=e]'); if(i) i.focus(); }
      else if(a==='close'){ ACCT.open=false; acctRender(); }
      else if(a==='out'){ var m=acctM(); ACCT.busy=true; var done=function(){ ACCT.busy=false; ACCT.open=false; return acctCheck(); };
        try{ Promise.resolve(m&&m.logout&&m.logout()).then(done,done); }catch(x){ done(); } } });
    el.addEventListener('submit',function(e){ var f=e.target; if(!f||!f.getAttribute||!f.getAttribute('data-acct-form')) return; e.preventDefault(); if(ACCT.busy) return;
      var m=acctM(), kind=f.getAttribute('data-acct-form'), btn=f.querySelector('[type=submit]'), er=f.querySelector('.aerr'), label=btn?btn.textContent:'';
      var val=function(n){ var i=f.querySelector('input[name='+n+']'); return i?String(i.value||''):''; };
      var fail=function(msg){ ACCT.busy=false; if(btn){ btn.disabled=false; btn.textContent=label; } if(er) er.textContent=msg||''; };
      var wait=function(txt){ ACCT.busy=true; if(er) er.textContent=''; if(btn){ btn.disabled=true; btn.textContent=txt; } };
      if(!m){ fail('로그인 기능을 불러오지 못했습니다. 화면을 새로 고쳐 주세요.'); return; }
      if(kind==='login'){ var em=val('e').trim(), pw=val('p'); if(!em||!pw){ fail('아이디(이메일)와 비밀번호를 넣어 주세요.'); return; }
        wait('확인 중…');
        Promise.resolve().then(function(){ return m.login(em,pw); }).then(function(r){ if(r&&r.ok){ ACCT.busy=false; ACCT.open=false; return acctCheck(); } fail((r&&r.msg)||'로그인하지 못했습니다.'); },function(){ fail('로그인하지 못했습니다. 잠시 후 다시 해 주세요.'); }); }
      else if(kind==='pw'){ var p=val('p'); if(p.length<6){ fail('6자 이상으로 정해 주세요.'); return; } if(p==='1234'){ fail('임시 비밀번호와 다른 비밀번호로 정해 주세요.'); return; } if(p!==val('q')){ fail('두 번 넣은 비밀번호가 달라요.'); return; }
        wait('바꾸는 중…');
        Promise.resolve().then(function(){ return m.setPassword(p); }).then(function(r){ if(r&&r.ok){ ACCT.busy=false; return acctCheck(); } fail((r&&r.msg)||'비밀번호를 바꾸지 못했습니다.'); },function(){ fail('비밀번호를 바꾸지 못했습니다. 잠시 후 다시 해 주세요.'); }); } });
  })();
  acctCheck();

  // ── 관리자 버튼 (맨 아래 작은 버튼 · 승인 페이지로 이동) ──
  $('mwAdminBtn').onclick=function(){ if(!ADMIN_URL){ alert('승인 페이지 주소가 없습니다. 위젯의 data-admin-url 에 넣어 주세요.'); return; } location.href=ADMIN_URL; };
} catch(err){ var box=document.createElement('div'); box.style.cssText='background:#fee2e2;border:1px solid #fca5a5;color:#991b1b;padding:10px;border-radius:8px;font-size:13px;margin:8px 0'; box.textContent='작성 페이지 스크립트 오류: '+(err&&err.message?err.message:err)+' — 이 문장을 그대로 알려 주세요.'; var r=document.querySelectorAll('#s9mw'); (r[r.length-1]||document.body).insertBefore(box, (r[r.length-1]||document.body).firstChild); if(window.console) console.error(err); }
  }

  /* 회원 토큰: 자리 div 의 data-cfg='{"memberToken":"…"}' (또는 data-token) · 설정 줄 window.S9_CFG.memberToken — 늦게 와도 최대 6초 기다림 */
  function token() {
    var c = window.S9_CFG || {};
    try { var v = root.getAttribute("data-cfg"); if (v) c = Object.assign({}, c, JSON.parse(v)); } catch (e) {}
    return String(c.memberToken || root.getAttribute("data-token") || "");
  }
  var done = false, t0 = Date.now();
  function run() {
    if (done) return; done = true;
    var tk = token();
    if (!tk) {
      var w = document.createElement("div");
      w.setAttribute("style", "max-width:760px;margin:12px auto;padding:12px 16px;border:1px solid #fca5a5;border-radius:8px;background:#fef2f2;color:#991b1b;font-size:14px;line-height:1.5");
      w.textContent = "이 페이지의 설정(회원 토큰 memberToken)이 없어 서버에 연결할 수 없습니다. 아임웹 코드 위젯의 자리 div(data-cfg)와 설정 줄(window.S9_CFG)을 확인해 주세요.";
      root.insertBefore(w, root.firstChild);
    }
    main(tk);
  }
  (function wait() {
    if (done) return;
    if (token() || Date.now() - t0 > 6000) return run();
    setTimeout(wait, 50);
  })();
})();

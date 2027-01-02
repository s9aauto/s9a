/* S9 지난 정비사례 이관 · 정비사례 직접 등록 v2 (아임웹 /diag_data_backup) · 화면·스타일·동작 (원본 아임웹 코드 위젯 · 옮김 2026-12-19)
   [v2 · 2027-01-02] 정비사례 유료 구독 설계에 맞춤 (대표 지시 22:11 · 결정 22:4x) — 정비 진단실 v17 과 같은 방식
   · S9 회원 로그인을 했으면 그 로그인 토큰으로 서버를 부른다 → 저장한 사례에 올린 사람이 남는다.
   · 서버(DB 함수 s9d_whoami)가 알려 준 역할대로 보여 준다. 이용권 회원에게는 「정비사례 올리기」: 파일을 올려 확인하고 저장하면 검수 대기로 들어간다
     (대량 이관 · 보완 대기 · 게시판 글 · 고질병 등록은 보이지 않는다). S9지점 · 검수 관리자에게는 전과 같다.
   · 문 잠그기(DB 변경문 2/2) 전에는 전과 같이 로그인 없이도 열린다. 잠근 뒤에는 S9 로그인이 있어야 열린다.
   · 서버에 역할 함수가 없으면(DB 변경문을 올리기 전) 전과 똑같이 동작한다.
   이 파일은 로더 diag_data_backup.js 가 10분마다 바뀌는 주소(?t=)로 불러옵니다. 페이지를 고칠 때는 이 파일을 고칩니다.
   · CSS  = 원본 <style> 그대로      · HTML = 원본 마크업 그대로      · main = 원본 <script> 그대로
   · Supabase 주소와 공개용 키(sb_publishable_…)는 원래 브라우저에 공개되는 값이라 그대로 둡니다. 비밀번호·토큰은 넣지 마세요.
   반영: push 후 5분쯤 뒤 https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/diag_data_backup.app.js 를 한 번 열기 */
(function () {
  var NAME = "diag_data_backup";
  var root = document.getElementById("s9-" + NAME);
  if (!root) { root = document.createElement("div"); root.id = "s9-" + NAME; document.body.appendChild(root); }
  if (root.getAttribute("data-s9-done")) return;
  root.setAttribute("data-s9-done", "1");

  var LINKS = ["https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"];
  LINKS.forEach(function (h) {
    if (document.querySelector('link[href="' + h + '"]')) return;
    var l = document.createElement("link"); l.rel = "stylesheet"; l.href = h; document.head.appendChild(l);
  });

  /* ───────────── 스타일 (원본 <style>) ───────────── */
  var CSS = `
  #s9mig{
    --green:#1B6B47; --green-d:#123B2A; --green-bg:#EDF5F0;
    --gold:#E8B54D; --gold-bg:#FBF3E1;
    --ink:#1F2937; --dim:#6B7280; --line:#E5E7EB; --bg:#FFFFFF; --soft:#F7F8F7;
    --blue:#2563EB; --blue-bg:#EAF1FE; --bad:#DC2626;
    --mono:"SF Mono","Consolas","Roboto Mono",monospace;
    font-family:Pretendard,-apple-system,sans-serif;
    background:var(--bg); color:var(--ink);
    max-width:640px; margin:0 auto; padding:20px 16px 70px; line-height:1.6;
  }
  #s9mig *{box-sizing:border-box}
  #s9mig .eyebrow{font-size:12px;letter-spacing:2.5px;color:var(--green);
    font-weight:700;text-transform:uppercase;margin-bottom:4px}
  #s9mig .h1{font-size:24px;font-weight:800;letter-spacing:-.5px;color:#153D2B;margin:0 0 6px}
  #s9mig .sub{font-size:13.5px;color:var(--dim);margin-bottom:16px}
  #s9mig h2{font-size:15px;font-weight:800;margin:26px 0 10px;
    display:flex;align-items:center;gap:9px;letter-spacing:-.2px;color:#153D2B}
  #s9mig h2 .no{font-family:var(--mono);font-size:12px;color:var(--green);
    background:var(--green-bg);border-radius:6px;padding:2px 7px;font-weight:700}
  #s9mig h2 .note{font-size:11.5px;color:var(--dim);font-weight:400;margin-left:auto}
  #s9mig .card{background:#fff;border:1px solid var(--line);border-radius:14px;
    padding:16px;margin-bottom:12px;box-shadow:0 1px 3px rgba(20,45,32,.04)}
  #s9mig button{font-family:inherit;border:0;border-radius:10px;cursor:pointer;font-weight:700}
  #s9mig .btn{width:100%;padding:13px;font-size:14.5px;background:#fff;color:var(--ink);
    border:1.5px solid var(--line)}
  #s9mig .btn:hover{border-color:#CBD5D1}
  #s9mig .btn.primary{background:var(--green);color:#fff;border-color:var(--green)}
  #s9mig .btn.primary:hover{background:#15583A}
  #s9mig .btn.gold{background:var(--green-d);color:var(--gold);border-color:var(--green-d)}
  #s9mig .btn.ghost{background:transparent;color:var(--dim);border-color:transparent}
  #s9mig .btn:disabled{opacity:.5;cursor:wait}
  #s9mig .row{display:flex;gap:8px}
  #s9mig .row>*{flex:1}
  #s9mig input[type=text], #s9mig textarea, #s9mig select{
    width:100%;background:#fff;border:1.5px solid var(--line);border-radius:10px;
    color:var(--ink);padding:11px 12px;font-size:14px;font-family:inherit}
  #s9mig input[type=text]:focus, #s9mig textarea:focus{outline:none;border-color:var(--green)}
  #s9mig textarea{min-height:70px;resize:vertical}
  #s9mig label{font-size:12.5px;color:#374151;font-weight:600;display:block;margin:10px 0 5px}
  #s9mig ::placeholder{color:#B4BCC4}
  #s9mig .hint{font-size:12.5px;color:var(--dim);margin-top:6px}

  /* 업로드 드롭존 */
  #s9mig .drop{border:1.5px dashed #C9D4CE;border-radius:12px;padding:26px 12px;text-align:center;
    color:var(--dim);font-size:13px;cursor:pointer;background:var(--soft)}
  #s9mig .drop b{display:block;color:var(--ink);font-size:15px;margin-bottom:3px}
  #s9mig .drop.over{border-color:var(--green);background:var(--green-bg)}

  /* 파일 대기열 */
  #s9mig .qitem{display:flex;align-items:center;gap:8px;padding:10px 4px;border-bottom:1px solid var(--line);font-size:13.5px}
  #s9mig .qitem:last-child{border:0}
  #s9mig .qitem .nm{flex:1;font-weight:600;color:#153D2B;word-break:break-all}
  #s9mig .qbadge{font-size:11px;border-radius:20px;padding:3px 10px;font-weight:800;white-space:nowrap}
  #s9mig .qbadge.wait{background:var(--soft);color:var(--dim)}
  #s9mig .qbadge.busy{background:var(--blue-bg);color:var(--blue)}
  #s9mig .qbadge.now{background:var(--gold-bg);color:#8A6414}
  #s9mig .qbadge.done{background:var(--green-bg);color:var(--green)}
  #s9mig .qbadge.err{background:#FDECEC;color:var(--bad)}

  /* AI 질문 카드 — 이 페이지의 핵심 요소 */
  #s9mig .qa{background:var(--gold-bg);border:1px solid #EAD9AC;border-radius:12px;
    padding:12px 14px;margin-bottom:10px}
  #s9mig .qa .qf{font-size:11px;font-family:var(--mono);color:#8A6414;font-weight:700;letter-spacing:.5px}
  #s9mig .qa .qq{font-size:14px;font-weight:700;color:#5C440F;margin:2px 0 8px}
  #s9mig .qa textarea{min-height:52px;background:#fff}
  #s9mig .qa.answered{border-color:var(--green);background:var(--green-bg)}

  #s9mig .thumbs{display:flex;flex-direction:column;gap:8px;margin-top:8px}
  #s9mig .thumbs .ti{display:flex;gap:8px;align-items:center}
  #s9mig .thumbs img{width:88px;height:62px;object-fit:cover;border-radius:8px;
    border:1px solid var(--line);flex:0 0 88px;cursor:zoom-in}
  #s9mig .thumbs input{flex:1;padding:9px 11px;font-size:13px}

  #s9mig .spin{display:inline-block;width:14px;height:14px;border:2px solid #fff5;
    border-top-color:#fff;border-radius:50%;animation:s9sp .7s linear infinite;vertical-align:-2px;margin-right:6px}
  @keyframes s9sp{to{transform:rotate(360deg)}}
  #s9mig .toast{position:fixed;left:50%;bottom:26px;transform:translateX(-50%) translateY(20px);
    background:#153D2B;color:#fff;font-size:13.5px;font-weight:600;border-radius:10px;
    padding:11px 18px;opacity:0;pointer-events:none;transition:.25s;z-index:99;max-width:90vw}
  #s9mig .toast.on{opacity:1;transform:translateX(-50%) translateY(0)}
  #s9mig .okcard{border-color:var(--green);background:var(--green-bg)}

  /* ── [v2] S9 로그인 · 역할 ── */
  #s9mig.s9-gated > :not(#s9-mig-page):not(.toast){display:none !important}
  #s9mig.s9-member [data-staff]{display:none !important}
  #s9mig #s9who{font-size:12.5px;color:#374151;background:var(--soft);border:1px solid var(--line);
    border-radius:10px;padding:8px 12px;margin-bottom:12px}
  #s9mig #s9who a{color:var(--green);font-weight:700}
  #s9mig .s9g-line{display:flex;gap:6px 12px;align-items:center;justify-content:space-between;flex-wrap:wrap}
  #s9mig .s9g-sub{margin-top:4px;color:var(--dim)}
  #s9mig .s9g-warn{color:#B4540A;font-weight:700}
  #s9mig .s9g-tag{display:inline-block;font-size:11px;font-weight:800;border-radius:20px;padding:1px 9px;
    background:var(--green-bg);color:var(--green);white-space:nowrap}
  #s9mig button.s9g-lk{background:none;border:0;border-radius:0;padding:2px 0;font-size:12.5px;font-weight:700;
    color:var(--green);text-decoration:underline;cursor:pointer;white-space:nowrap;width:auto}
  #s9mig .s9g-t{display:block;font-size:16px;color:#153D2B;margin-bottom:2px}
  #s9mig .s9g input[type=email], #s9mig .s9g input[type=password]{width:100%;background:#fff;
    border:1.5px solid var(--line);border-radius:10px;color:var(--ink);padding:11px 12px;font-size:14px;font-family:inherit}
  #s9mig .s9g input:focus{outline:none;border-color:var(--green)}
  #s9mig .s9g-er{font-size:12.5px;color:var(--bad);font-weight:700;margin-top:8px}
  #s9mig .s9g-er:empty{display:none}
  #s9mig a.s9g-a{display:block;text-decoration:none;text-align:center;border-radius:10px;font-weight:700}
  #s9mig .s9g-priv{margin-top:10px}
`;
  var st = document.createElement("style"); st.setAttribute("data-s9-diag-data-backup", ""); st.textContent = CSS;
  document.head.appendChild(st);

  /* ───────────── 화면 (원본 마크업) ───────────── */
  var HTML = `
<div id="s9mig">


  <div class="eyebrow">CASE MIGRATION — PPT 자료 이관</div>
  <div class="h1">지난 정비사례 이관</div>
  <div class="sub">PPT(.pptx)·PDF·슬라이드 이미지를 올리면 AI가 사례를 읽어 정리하고,
    부족한 내용만 질문합니다. 답변하면 내용이 채워져 사례 아카이브에 저장됩니다.</div>

  
  <h2><span class="no">01</span>자료 업로드</h2>
  <div class="card">
    <div class="drop" id="drop" onclick="fileIn.click()">
      <b>📂 PPT 파일을 끌어다 놓거나 눌러서 선택</b>
      .pptx / .pdf / 슬라이드 캡처 이미지 (여러 개 선택 가능 — 1개 파일 = 1개 사례)
    </div>
    <input type="file" id="fileIn" multiple style="display:none"
      accept=".pptx,.pdf,image/*,application/vnd.openxmlformats-officedocument.presentationml.presentation,application/pdf">
    <div class="hint">· 구버전 .ppt 파일은 파워포인트에서 <b>.pptx로 다시 저장</b> 후 올려 주세요.<br>
      · 이미지 여러 장을 한 번에 선택하면 <b>한 사례</b>로 묶어서 읽습니다.</div>
    <label style="display:flex;align-items:center;gap:9px;margin-top:12px;cursor:pointer;font-size:14px;font-weight:700;color:#153D2B">
      <input type="checkbox" id="auto_on" style="width:18px;height:18px;accent-color:#1B6B47"
        onchange="document.getElementById('autoPanel').style.display=this.checked?'':'none'">
      ⚡ 자동 일괄 모드 — 대량 이관용 (질문·확인 없이 전부 자동 저장)
    </label>
    <div id="autoPanel" style="display:none;margin-top:8px">
      <div class="row">
        <div><label style="margin-top:0">동시 처리</label>
          <select id="auto_conc"><option value="1">1개씩</option><option value="2" selected>2개씩 (권장)</option><option value="3">3개씩</option></select></div>
      </div>
      <div class="hint">· 이미 저장된 파일(같은 파일명)은 자동으로 건너뜁니다 — 중단 후 다시 전체 선택해도 이어서 진행됩니다<br>
        · 내용이 부족한 사례는 <b>보완필요</b>, 분류 확신도가 낮으면 <b>분류확인</b> 태그가 붙어 저장됩니다<br>
        · 진행 중에는 이 탭을 열어 두세요 — 끝나면 결과 리포트·게시판 글 CSV를 내려받을 수 있습니다</div>
    </div>
    <div id="queueBox" style="display:none;margin-top:10px;border-top:1px dashed var(--line);padding-top:6px"></div>
    <div id="autoStat" class="hint" style="display:none;font-weight:700;margin-top:8px"></div>
    <button class="btn primary" id="btnRun" style="margin-top:10px;display:none" onclick="M.startRun()">AI 읽기 시작</button>
    <button class="btn" id="btnStop" style="margin-top:8px;display:none" onclick="M.autoStop()">⏸ 중지 — 진행 중인 파일만 마치고 멈춤</button>
    <div class="row" id="autoReports" style="display:none;margin-top:8px">
      <button class="btn" onclick="M.dlReport()">📄 결과 리포트 CSV</button>
      <button class="btn" onclick="M.dlPosts()">📝 게시판 글 CSV</button>
      <button class="btn" onclick="M.retryErrs()">↻ 실패만 다시</button>
    </div>
  </div>

  
  <h2><span class="no">✍</span>보완 대기 사례<span class="note">시간 날 때 부연설명으로 채우기</span></h2>
  <div class="card">
    <button class="btn" id="btnFixLoad" onclick="M.fixLoad()">보완필요 사례 불러오기</button>
    <div id="fixList" style="display:none;margin-top:10px;border-top:1px dashed var(--line);padding-top:6px"></div>
  </div>

  
  <div id="stepForm" style="display:none">
    <h2><span class="no">02</span>AI 추출 결과<span class="note" id="curFileName"></span></h2>
    <div class="card">
      <label>사례 제목 *</label><input type="text" id="m_title">
      <div class="row">
        <div><label>브랜드</label><input type="text" id="m_maker" placeholder="예) BMW"></div>
        <div><label>차명</label><input type="text" id="m_model" placeholder="예) E90 320i"></div>
      </div>
      <label>고장코드</label><textarea id="m_dtc" style="min-height:52px" placeholder="예) 2773 밸브트로닉 편심축 센서&#10;P0301 1번 실린더 실화"></textarea>
      <label>고객 표현 / 핵심 증상</label><textarea id="m_symptom" style="min-height:52px"></textarea>
      <label>발생 조건</label><input type="text" id="m_occ" placeholder="예) 냉간, 간헐적">
      <label>최종 원인 (한 문장) *</label><input type="text" id="m_cause">
      <label>판단 근거</label><textarea id="m_basis" style="min-height:52px"></textarea>
      <label>교환 부품 &amp; 품번</label>
      <div id="m_partsBox"></div>
      <button type="button" class="btn" style="margin-top:6px" onclick="M.addPart()">＋ 부품 추가</button>
      <label>수리 내용</label><textarea id="m_action" style="min-height:52px"></textarea>
      <div class="row">
        <div><label>학습값 초기화</label><input type="text" id="m_learn"></div>
        <div><label>코딩 / 프로그래밍</label>
          <select id="m_coding"><option value="불필요">불필요</option><option value="필요">필요</option></select></div>
      </div>
      <label>최종 결과 *</label><input type="text" id="m_result">
      <label>3줄 요약</label><textarea id="m_sum3"></textarea>
      <label>오진 방지 포인트</label><input type="text" id="m_pitfall">
      <label>검색 키워드 <span style="font-weight:400;color:var(--dim)">— 쉼표로 구분</span></label>
      <input type="text" id="m_keywords">
      <div id="imgWrap" style="display:none">
        <label>PPT에서 추출한 이미지 <span style="font-weight:400;color:var(--dim)">— 사진별 설명을 적으면 보고서·검색에 표시됩니다 (사진 클릭 시 확대)</span></label>
        <div class="thumbs" id="thumbs"></div>
      </div>
    </div>

    
    <div id="stepQa" style="display:none">
      <h2><span class="no">03</span>AI 질문<span class="note">부족한 내용만 묻습니다 — 아는 만큼 편하게 답하세요</span></h2>
      <div id="qaBox"></div>
      <button class="btn gold" id="btnFill" onclick="M.applyAnswers()">답변 반영 — AI가 내용 채우기</button>
      <div class="hint">답을 모르는 질문은 비워 두어도 됩니다. 반영 후에도 위 칸을 직접 수정할 수 있습니다.</div>
    </div>

    
    <h2><span class="no">04</span>증상 분류 · 게시판<span class="note">AI가 중요도 기준으로 골랐습니다 — 다르면 직접 변경</span></h2>
    <div class="card">
      <div id="catAiBox" class="hint" style="margin:0 0 8px;display:none"></div>
      <label>분류 (게시판)</label>
      <select id="m_cat"></select>
      <div class="hint" id="catAltBox" style="display:none"></div>
    </div>

    
    <div class="card" id="kiCard">
      <label style="display:flex;align-items:center;gap:9px;margin:0;cursor:pointer;font-size:14px;font-weight:700;color:#153D2B">
        <input type="checkbox" id="ki_on" style="width:18px;height:18px;accent-color:#1B6B47" onchange="M.kiToggle()">
        이 세대의 알려진 문제(고질병)로 등록
      </label>
      <div id="ki_box" style="display:none;margin-top:10px;border-top:1px dashed var(--line);padding-top:4px">
        <div class="row">
          <div><label>차종</label><select id="ki_series" onchange="M.kiFillGens()"></select></div>
          <div><label>세대</label><select id="ki_gen"></select></div>
        </div>
        <label>수준</label>
        <select id="ki_level">
          <option value="예방">예방</option>
          <option value="주의" selected>주의</option>
          <option value="고장">고장</option>
        </select>
        <div class="hint">저장하면 초안이 만들어집니다. 제원 페이지에는 검토 후 게시할 때 표시됩니다.<br>
          이미 초안이 만들어진 사례는 체크를 꺼도 초안이 지워지지 않습니다.</div>
      </div>
    </div>

    
    <div id="fixBar" style="display:none">
      <h2><span class="no">05</span>보완 저장</h2>
      <div class="card">
        <div class="hint" style="margin:0 0 10px">아래 질문에 답하고 <b>답변 반영</b>을 누른 뒤 저장하세요.
          저장하면 이 사례가 <b>업데이트</b>되고, 핵심 항목이 다 채워지면 <b>보완필요</b> 태그가 자동으로 빠집니다.</div>
        <div class="row">
          <button class="btn ghost" onclick="M.fixClose()">닫기 — 목록으로</button>
          <button class="btn gold" id="btnFixSave" onclick="M.fixSave()">보완 저장 · 다음 사례</button>
        </div>
      </div>
    </div>

    
    <h2 id="saveH2"><span class="no">05</span>확인 · 저장</h2>
    <div class="card" id="saveCard">
      <div class="hint" style="margin:0 0 10px">내용을 확인한 뒤 저장하세요. 저장 즉시 <b>사례 검색</b>에서 찾을 수 있고,
        태그에 <b>증상 분류</b>와 <b>#PPT이관</b>이 자동으로 붙습니다.</div>
      <div class="row">
        <button class="btn ghost" onclick="M.skip()">이 파일 건너뛰기</button>
        <button class="btn gold" id="btnSave" onclick="M.save()">사례 저장 · 아카이브 등록</button>
      </div>
    </div>
  </div>

  
  <div id="doneWrap" style="display:none">
    <div class="card okcard">
      <b style="color:var(--green);font-size:15px">✅ 이관 완료</b>
      <div class="hint" id="doneMsg" style="margin-top:4px"></div>
    </div>
    <h2><span class="no">✎</span>게시판 소식 글<span class="note">복사해서 게시판에 올리면 네이버·구글에 노출됩니다</span></h2>
    <div class="card">
      <label>글 제목</label>
      <input type="text" id="post_title">
      <label>글 본문</label>
      <textarea id="post_body" style="min-height:180px;font-size:13.5px"></textarea>
      <div class="row" style="margin-top:10px">
        <button class="btn" onclick="M.copyPost('post_title','제목')">제목 복사</button>
        <button class="btn" onclick="M.copyPost('post_body','본문')">본문 복사</button>
      </div>
      <button class="btn primary" id="btnBoard" style="margin-top:8px" onclick="M.openBoard()">게시판 열기 — 글쓰기</button>
      <button class="btn gold" id="btnNext" style="margin-top:8px;display:none" onclick="M.nextFile()">다음 파일 계속 이관 →</button>
      <div class="hint">게시판이 열리면 글쓰기를 눌러 제목·본문을 붙여넣고, 카테고리에서 <b>브랜드</b>를 선택해 등록하세요.</div>
    </div>
  </div>

<div class="toast" id="toast"></div>
</div>
`;
  root.innerHTML = HTML;

  /* ───────────── 동작 (원본 <script>) ───────────── */
  function main() {
  /* ===================== CONFIG (기존 페이지와 동일) ===================== */
  const SUPABASE_URL  = "https://sdzcpjogqvhqkrbvzoxx.supabase.co";
  const SUPABASE_ANON = "sb_publishable_LyJzLPc51UEWHtPtLJqqIg_ugA1D_78";
  const FN_ANALYZE    = SUPABASE_URL + "/functions/v1/analyze-image";
  // 사례 상세를 여는 진단 페이지 주소 (?case=ID 로 열림)
  const CASE_PAGE_URL = "https://s9a.co.kr/diag_start";
  /* ====================================================================== */

  /* ── [v2] S9 회원 로그인 — 내 기여 카드 · 자료 올리기 · 정비사례 화면과 같은 계정, 같은 저장 자리(s9_member_session_v1) ──
     비밀번호는 Supabase 로그인 서버로만 보내고 어디에도 남기지 않는다. 이 화면이 서버에 보내는 로그인 값은 로그인 토큰뿐이다. */
  const G = (function(){
    const LS="s9_member_session_v1", LS_PW="s9_member_mustpw";
    const num=v=>{ if(typeof v==="string"&&/^\d+(\.\d+)?$/.test(v)) v=+v; return (typeof v==="number"&&isFinite(v)&&v>0)?Math.floor(v):0; };
    function sess(){ try{ const x=JSON.parse(localStorage.getItem(LS)||"null"); return (x&&typeof x.a==="string"&&x.a)?x:null; }catch(_){ return null; } }
    function keep(j,mail){ if(!j||!j.access_token) return null;
      const x={ a:j.access_token, r:j.refresh_token||"", e:Math.floor(Date.now()/1000)+(num(j.expires_in)||3600), m:(j.user&&j.user.email)||mail||"" };
      try{ localStorage.setItem(LS, JSON.stringify(x)); }catch(_){} return x; }
    function drop(){ try{ localStorage.removeItem(LS); localStorage.removeItem(LS_PW); localStorage.removeItem("s9_side_card_v2"); }catch(_){} }
    function sig(){ const x=sess(); return x?("in:"+String(x.m||"")):""; }
    async function auth(method, path, body, bearer){
      const h={ "Content-Type":"application/json", "apikey":SUPABASE_ANON }; if(bearer) h.Authorization="Bearer "+bearer;
      try{
        const r=await fetch(SUPABASE_URL+"/auth/v1/"+path,{ method, headers:h, body:body?JSON.stringify(body):undefined });
        let j={}; try{ j=await r.json(); }catch(_){}
        return { ok:r.ok, st:r.status, j:(j&&typeof j==="object")?j:{} };
      }catch(_){ return { ok:false, st:0, j:{} }; }
    }
    let refreshing=null;
    function token(){
      const x=sess(); if(!x) return Promise.resolve("");
      if(num(x.e)-60 > Date.now()/1000) return Promise.resolve(x.a);
      if(!x.r) return Promise.resolve("");
      if(!refreshing) refreshing=auth("POST","token?grant_type=refresh_token",{ refresh_token:x.r }).then(r=>{
        refreshing=null;
        if(r.ok){ const y=keep(r.j, x.m); return y?y.a:""; }
        const z=sess();
        if(z&&z.r!==x.r&&num(z.e)-60 > Date.now()/1000) return z.a;   // 카드·다른 탭이 먼저 갱신했다 → 그 값을 쓴다
        if(r.st>=400&&r.st<500&&(!z||z.r===x.r)) drop();               // 갱신 토큰이 더는 통하지 않는다 → 다시 로그인
        return "";                                                     // 연결이 끊긴 것이면 저장된 로그인은 그대로 둔다
      });
      return refreshing;
    }
    async function login(mail, pw){
      const r=await auth("POST","token?grant_type=password",{ email:String(mail||"").trim().toLowerCase(), password:String(pw||"") });
      if(r.ok&&keep(r.j, String(mail||"").trim().toLowerCase())) return { ok:true };
      return { ok:false, msg: r.st===0?"서버에 닿지 못했어요. 잠시 뒤에 다시 해 주세요."
        :r.st===429?"로그인을 너무 자주 시도했어요. 잠시 뒤에 다시 해 주세요."
        :(r.j&&r.j.error_code==="email_not_confirmed")?"메일 인증이 아직 안 됐어요. 받은 메일의 링크를 먼저 눌러 주세요."
        :"아이디(이메일)나 비밀번호가 맞지 않아요." };
    }
    async function setPw(pw){
      const t=await token(); if(!t) return { ok:false, out:true };
      const r=await auth("PUT","user",{ password:String(pw||"") }, t);
      if(r.ok){ try{ localStorage.removeItem(LS_PW); }catch(_){} return { ok:true }; }
      if(r.st===401) return { ok:false, out:true };
      return { ok:false, msg:(r.j&&r.j.error_code==="same_password")?"지금 비밀번호와 달라야 해요."
        :(r.j&&r.j.error_code==="weak_password")?"더 어려운 비밀번호로 정해 주세요.":"비밀번호를 바꾸지 못했어요. 잠시 뒤에 다시 해 주세요." };
    }
    return { sess, drop, sig, token, login, setPw };
  })();
  /* 서버가 알려 준 내 역할(s9d_whoami). 화면은 이 답대로 보여 주기만 한다 — 읽고 쓰는 권한은 DB 가 지킨다.
     mode: legacy 서버에 역할 함수가 없음(v16 과 같게) · open 문을 잠그기 전(v16 과 같게 + 로그인하면 올린 사람이 남음)
           gate 잠근 뒤 쓸 수 없는 상태 · member 이용권 회원 · staff S9지점·현황판 직원 · admin 검수 관리자 */
  let ME = { mode:"legacy", role:"none", why:"", pass:"", locked:false };
  const sb = supabase.createClient(SUPABASE_URL, SUPABASE_ANON,
    { accessToken: async () => (await G.token()) || SUPABASE_ANON });   // 로그인했으면 그 토큰으로, 아니면 공개 키로 부른다
  const $ = id => document.getElementById(id);
  const toast = m => { const t=$("toast");
    t.textContent=String(m).replace(/new row violates row-level security policy.*|permission denied for.*/i,
      "권한이 없어요 — S9 로그인 상태와 이용권을 확인해 주세요");   // [v2] DB 가 거절한 저장
    t.classList.add("on"); setTimeout(()=>t.classList.remove("on"), 2600); };
  const esc = s => String(s??"").replace(/[&<>"']/g,
    c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

  let queue = [];          // {name, kind:'pptx'|'pdf'|'images', file(s), status}
  let cur = null;          // 현재 작업 항목
  let curFields = null;    // AI 추출 필드
  let curImgs = [];        // {blob, b64:{media_type,data}} — 저장 시 업로드
  let savedCnt = 0;
  let CATS = [];           // s9d_categories

  async function loadCats(){
    const { data } = await sb.from("s9d_categories").select("*").order("sort_no");
    CATS = data||[];
    const byArea = {};
    CATS.forEach(c=>{ (byArea[c.area]=byArea[c.area]||[]).push(c); });
    $("m_cat").innerHTML = '<option value="">— 분류 선택 —</option>' +
      Object.keys(byArea).map(a=>'<optgroup label="'+esc(a)+'">'
        + byArea[a].map(c=>'<option value="'+esc(c.code)+'">'
          + esc(c.system)+' — '+esc(c.name)+'</option>').join("")
        + '</optgroup>').join("");
    if(!CATS.length) toast("분류 데이터가 없습니다 — 분류_카테고리.sql을 먼저 실행하세요");
  }
  loadCats();

  /* ── 고질병: 차종·세대 목록 (catalog_generations) ── */
  let GENS=[];
  const kiPretty=k=>k.split("_").map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(" ");
  const KI_KO={"포르쉐":"porsche","카이엔":"cayenne","파나메라":"panamera","마칸":"macan",
    "박스터":"boxster","카이맨":"cayman","타이칸":"taycan","벤츠":"mercedes","비엠더블유":"bmw",
    "아우디":"audi","폭스바겐":"volkswagen","골프":"golf","티구안":"tiguan","미니":"mini",
    "랜드로버":"landrover","레인지로버":"rangerover","볼보":"volvo","재규어":"jaguar"};
  async function loadGens(){
    try{
      const { data, error } = await sb.from("catalog_generations")
        .select("series, generation_key, title, year_label")
        .order("series").order("sort_order");
      if(error) throw error;
      GENS=data||[];
      const seriesList=[...new Set(GENS.map(g=>g.series))];
      $("ki_series").innerHTML='<option value="">— 차종 선택 —</option>'+
        seriesList.map(sr=>'<option value="'+esc(sr)+'">'+esc(kiPretty(sr))+'</option>').join("");
      $("ki_gen").innerHTML='<option value="">— 세대 선택 —</option>';
    }catch(e){ GENS=[]; }
  }
  loadGens();

  async function classifyNow(){
    if(!CATS.length) return;
    $("catAiBox").style.display=""; $("catAiBox").textContent="AI 분류 중…";
    $("catAltBox").style.display="none";
    try{
      const r=await callFn({mode:"classify", fields:readForm(),
        categories:CATS.map(c=>({code:c.code,area:c.area,system:c.system,name:c.name,keywords:c.keywords}))});
      const best=r.best||{};
      const cat=CATS.find(c=>c.code===best.code);
      if(cat){
        $("m_cat").value=cat.code;
        const pct=Math.round((best.confidence||0)*100);
        $("catAiBox").innerHTML='🤖 AI 분류: <b style="color:var(--green)">'
          +esc(cat.area)+' > '+esc(cat.system)+' > '+esc(cat.name)+'</b>'
          +' <span style="color:'+(pct>=70?'var(--green)':'#B4540A')+'">(확신도 '+pct+'%)</span>'
          +(best.reason?'<br>'+esc(best.reason):'')
          +(pct<70?'<br><b style="color:#B4540A">확신도가 낮습니다 — 분류를 직접 확인해 주세요</b>':'');
      }else $("catAiBox").textContent="AI 분류 실패 — 직접 선택해 주세요";
      const alts=(r.alternatives||[]).map(a=>{
        const c=CATS.find(x=>x.code===a.code); return c?('· '+esc(c.name)+(a.reason?' — '+esc(a.reason):'')):null;
      }).filter(Boolean);
      if(alts.length){ $("catAltBox").innerHTML="차순위 후보:<br>"+alts.join("<br>"); $("catAltBox").style.display=""; }
    }catch(e){ $("catAiBox").textContent="AI 분류 실패("+e.message+") — 직접 선택해 주세요"; }
  }

  async function callFn(body){
    const r = await fetch(FN_ANALYZE, { method:"POST",
      headers:{ "content-type":"application/json", "apikey":SUPABASE_ANON,
                "authorization":"Bearer "+SUPABASE_ANON },
      body: JSON.stringify(body) });
    const j = await r.json();
    if (j.error) throw new Error(j.error);
    return j;
  }
  const fileToB64 = f => new Promise((res,rej)=>{ const r=new FileReader();
    r.onload=()=>res({media_type:f.type||"application/octet-stream", data:r.result.split(",")[1]});
    r.onerror=rej; r.readAsDataURL(f); });

  /* ── 파일 선택 / 드롭 ── */
  function addFiles(list){
    const files=[...list];
    const imgs = files.filter(f=>f.type.startsWith("image/"));
    files.filter(f=>!f.type.startsWith("image/")).forEach(f=>{
      const ext=f.name.toLowerCase();
      if(ext.endsWith(".pptx")) queue.push({name:f.name, kind:"pptx", file:f, status:"wait"});
      else if(ext.endsWith(".pdf")) queue.push({name:f.name, kind:"pdf", file:f, status:"wait"});
      else if(ext.endsWith(".ppt")) toast("구버전 .ppt는 .pptx로 다시 저장해 주세요: "+f.name);
      else toast("지원하지 않는 파일: "+f.name);
    });
    if(imgs.length) queue.push({name:imgs.length+"장 이미지 ("+imgs[0].name+" 외)",
      kind:"images", files:imgs, status:"wait"});
    renderQueue();
  }
  $("fileIn").onchange = e=>{ addFiles(e.target.files); e.target.value=""; };
  const dz=$("drop");
  ["dragover","dragenter"].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.add("over");}));
  ["dragleave","drop"].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.remove("over");}));
  dz.addEventListener("drop",e=>addFiles(e.dataTransfer.files));

  const QB={wait:"대기",busy:"AI 읽는 중",now:"작성 중",done:"저장됨",skip:"건너뜀",dup:"이미 저장됨",err:"실패"};
  function renderQueue(){
    const box=$("queueBox");
    if(!queue.length){ box.style.display="none"; $("btnRun").style.display="none"; return; }
    box.style.display="";
    box.innerHTML=queue.map((q,i)=>`<div class="qitem">
      <span class="nm">${esc(q.name)}</span>
      <span class="qbadge ${(q.status==='skip'||q.status==='dup')?'wait':q.status}" title="${esc(q.err||'')}">${QB[q.status]||q.status}</span>
      ${q.status==="wait"?`<button class="btn ghost" style="width:auto;padding:4px 8px;font-size:12px" onclick="M.removeQ(${i})">✕</button>`:""}
    </div>`).join("");
    $("btnRun").style.display = queue.some(q=>q.status==="wait") && !cur && !(window.AUTO&&window.AUTO.running) ? "" : "none";
  }

  /* ── PPTX 파싱 (JSZip) ── */
  const xmlText = s => (s.match(/<a:t[^>]*>([\s\S]*?)<\/a:t>/g)||[])
    .map(t=>t.replace(/<[^>]+>/g,""))
    .map(t=>t.replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">")
             .replace(/&quot;/g,'"').replace(/&apos;/g,"'"))
    .join(" ").replace(/\s+/g," ").trim();

  async function parsePptx(file){
    const zip = await JSZip.loadAsync(file);
    const nums = p => parseInt((p.match(/(\d+)\.xml$/)||[])[1]||0);
    const slidePaths = Object.keys(zip.files)
      .filter(p=>/^ppt\/slides\/slide\d+\.xml$/.test(p)).sort((a,b)=>nums(a)-nums(b));
    const notePaths = Object.keys(zip.files)
      .filter(p=>/^ppt\/notesSlides\/notesSlide\d+\.xml$/.test(p)).sort((a,b)=>nums(a)-nums(b));
    let text="";
    for(const p of slidePaths){
      const t=xmlText(await zip.files[p].async("string"));
      if(t) text+="[슬라이드 "+nums(p)+"] "+t+"\n";
    }
    for(const p of notePaths){
      const t=xmlText(await zip.files[p].async("string"));
      if(t) text+="[슬라이드 "+nums(p)+" 메모] "+t+"\n";
    }
    // 이미지: 큰 파일 우선 최대 8장 (진단기 캡처·회로도가 보통 큼)
    const mediaPaths = Object.keys(zip.files)
      .filter(p=>/^ppt\/media\/.+\.(png|jpe?g|gif|bmp|webp)$/i.test(p));
    const sized=[];
    for(const p of mediaPaths){
      const blob=await zip.files[p].async("blob");
      sized.push({p, blob});
    }
    sized.sort((a,b)=>b.blob.size-a.blob.size);
    const imgs=[];
    for(const s of sized.slice(0,8)){
      try{ imgs.push(await compressImage(s.blob)); }catch(_){}
    }
    return { text: text.trim(), imgs };
  }

  function compressImage(blob){
    return new Promise((res,rej)=>{
      const img=new Image();
      img.onload=()=>{
        const MAX=1280, sc=Math.min(1, MAX/Math.max(img.width,img.height));
        const cv=document.createElement("canvas");
        cv.width=Math.round(img.width*sc); cv.height=Math.round(img.height*sc);
        cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height);
        cv.toBlob(async b=>{
          if(!b) return rej(new Error("이미지 변환 실패"));
          res({blob:b, b64:await fileToB64(new File([b],"s.jpg",{type:"image/jpeg"}))});
        },"image/jpeg",0.85);
        URL.revokeObjectURL(img.src);
      };
      img.onerror=()=>rej(new Error("이미지 로드 실패"));
      img.src=URL.createObjectURL(blob);
    });
  }

  /* ── 대기열 처리 ── */
  const M = window.M = {
    removeQ(i){ queue.splice(i,1); renderQueue(); },

    async processNext(){
      if(cur) return;
      if(window.FIX&&FIX.id) return toast("보완 작업을 먼저 저장하거나 닫아 주세요");
      const item=queue.find(q=>q.status==="wait");
      if(!item){ toast("처리할 파일이 없습니다"); return; }
      cur=item; item.status="busy"; renderQueue();
      $("doneWrap").style.display="none";
      const b=$("btnRun");
      try{
        let payload={mode:"migrate"};
        curImgs=[];
        if(item.kind==="pptx"){
          toast("PPT 여는 중…");
          const {text,imgs}=await parsePptx(item.file);
          if(!text && !imgs.length) throw new Error("PPT에서 읽을 내용이 없습니다");
          payload.slides_text=text;
          payload.images=imgs.map(x=>x.b64);
          curImgs=imgs;
        }else if(item.kind==="pdf"){
          if(item.file.size>8*1024*1024) throw new Error("PDF가 8MB를 넘습니다 — 나눠서 올려 주세요");
          payload.pdf=await fileToB64(item.file);
          payload.pdf.media_type="application/pdf";
        }else{ // images
          const imgs=[];
          for(const f of item.files.slice(0,10)) imgs.push(await compressImage(f));
          payload.images=imgs.map(x=>x.b64);
          curImgs=imgs;
        }
        toast("AI가 사례를 읽는 중… (10~30초)");
        const r=await callFn(payload);
        item.status="now"; renderQueue();
        curFields=r.fields||{};
        fillForm(curFields);
        renderQuestions(r.missing||[]);
        renderThumbs();
        $("curFileName").textContent=item.name;
        $("stepForm").style.display="";
        $("stepForm").scrollIntoView({behavior:"smooth"});
        classifyNow();
        if((r.missing||[]).length) toast("추출 완료 — 아래 AI 질문에 답해 주세요");
        else toast("추출 완료 — 내용 확인 후 저장하세요");
      }catch(e){
        item.status="err"; cur=null; renderQueue();
        toast("읽기 실패: "+e.message);
      }
    },

    kiToggle(){
      const on=$("ki_on").checked;
      $("ki_box").style.display=on?"":"none";
      if(on){
        if(!GENS.length){ loadGens().then(()=>{ if(!GENS.length)
          toast("차종·세대 목록(catalog_generations)을 읽지 못했습니다"); else M.kiAuto(); }); }
        else if(!$("ki_series").value) M.kiAuto();
      }
    },
    kiAuto(){   // 차량 maker/model 로 차종 미리 선택 (단순 포함 매칭)
      let str=(($("m_maker").value||"")+" "+($("m_model").value||"")).toLowerCase();
      Object.entries(KI_KO).forEach(([ko,en])=>{ if(str.includes(ko)) str+=" "+en; });
      str=str.replace(/[\s-]/g,"");
      const seriesList=[...new Set(GENS.map(g=>g.series))];
      let best=null, bestScore=0;
      seriesList.forEach(sr=>{
        const score=sr.split("_").filter(t=>t&&str.includes(t)).length;
        if(score>bestScore){ best=sr; bestScore=score; }
      });
      if(best){ $("ki_series").value=best; M.kiFillGens(); }
    },
    kiFillGens(){
      const sr=$("ki_series").value;
      const list=GENS.filter(g=>g.series===sr);
      $("ki_gen").innerHTML='<option value="">— 세대 선택 —</option>'+
        list.map(g=>'<option value="'+esc(g.generation_key)+'">'
          +esc(g.title+(g.year_label?" ("+g.year_label+")":""))+'</option>').join("");
      if(list.length===1) $("ki_gen").value=list[0].generation_key;
    },

    addPart(name="",pn=""){
      const d=document.createElement("div"); d.className="row"; d.style.marginBottom="6px";
      d.innerHTML='<input type="text" class="p-name" placeholder="부품명" value="'+esc(name)+'">'
        +'<input type="text" class="p-pn" style="font-family:var(--mono)" placeholder="품번" value="'+esc(pn)+'">';
      $("m_partsBox").appendChild(d);
    },

    async applyAnswers(){
      const qa=[...document.querySelectorAll("#qaBox .qa")].map(el=>({
        field:el.dataset.f, question:el.dataset.q,
        answer:el.querySelector("textarea").value.trim()
      })).filter(x=>x.answer);
      if(!qa.length) return toast("입력된 답변이 없습니다");
      const b=$("btnFill"); b.disabled=true; b.innerHTML='<span class="spin" style="border-color:#E8B54D55;border-top-color:#E8B54D"></span>AI 반영 중…';
      try{
        const r=await callFn({mode:"migrate_fill", fields:readForm(), qa});
        curFields=r.fields||curFields;
        fillForm(curFields);
        qa.forEach(x=>{
          const el=document.querySelector('#qaBox .qa[data-f="'+x.field+'"]');
          if(el) el.classList.add("answered");
        });
        toast("답변이 내용에 반영되었습니다 — 확인 후 저장하세요");
        if(!(window.FIX&&FIX.id)) classifyNow();   // 보완 모드에서는 기존 분류 유지
      }catch(e){ toast("반영 실패: "+e.message); }
      b.disabled=false; b.textContent="답변 반영 — AI가 내용 채우기";
    },

    async save(){
      const f=readForm();
      if(!f.title || !f.cause || !f.result)
        return toast("제목·최종 원인·최종 결과는 필수입니다");
      const cat=CATS.find(c=>c.code===$("m_cat").value);
      if(!cat) return toast("증상 분류를 선택해 주세요 — 게시판 연동에 필요합니다");
      // 고질병 등록 검증 (이 페이지는 차량 행이 없을 수 있어 gen: 태그가 필수)
      const ki=$("ki_on").checked;
      let kiSeries="", kiGen="", kiLevel="주의";
      if(ki){
        kiSeries=$("ki_series").value; kiGen=$("ki_gen").value;
        kiLevel=$("ki_level").value||"주의";
        if(!kiGen) return toast("고질병 등록: 차종·세대를 선택해 주세요");
        const miss=[];
        if(!f.dtc_text && !f.symptom) miss.push("고장코드 또는 증상");
        if(!f.cause) miss.push("원인");
        if(!f.action) miss.push("조치(수리 내용)");
        if(miss.length && !confirm("고질병 초안에 들어갈 항목이 비어 있습니다: "+miss.join(", ")
          +"\n이대로 저장할까요? (초안이 그만큼 비어서 만들어집니다)")) return;
      }
      const b=$("btnSave"); b.disabled=true; b.innerHTML='<span class="spin"></span>저장 중…';
      try{
        // 이미지 업로드 — 설명과 함께 {url, caption} 형식으로 저장
        const imageObjs=[];
        for(const im of curImgs){
          try{
            const name="ppt/"+Date.now()+"-"+Math.random().toString(36).slice(2)+".jpg";
            const {error}=await sb.storage.from("diag-photos").upload(name, im.blob,{contentType:"image/jpeg"});
            if(!error) imageObjs.push({url:sb.storage.from("diag-photos").getPublicUrl(name).data.publicUrl,
              caption:(im.caption||"").trim()});
          }catch(_){}
        }
        // 고장코드 파싱 (P/C/B/U + 제조사 숫자코드)
        const codes=[]; let m;
        const re=/\b([PCBU]\d{4})\b/gi;
        while((m=re.exec(f.dtc_text))) codes.push(m[1].toUpperCase());
        (f.dtc_text.match(/\b\d{4,6}\b/g)||[]).forEach(c=>{ if(!codes.includes(c)) codes.push(c); });
        const allCodes=[...new Set(codes)];
        const keywords=f.keywords.split(",").map(s=>s.trim()).filter(Boolean);
        const search_text=[f.title,f.model,f.maker,f.symptom,f.occur_cond,f.dtc_text,
          f.cause,f.cause_basis,f.action,f.result,f.summary3,f.pitfall,keywords.join(" "),
          f.parts.map(p=>p.name+" "+p.pn).join(" "),
          curImgs.map(i=>(i.caption||"").trim()).join(" ")].filter(Boolean).join(" ");
        // 태그: 고질병 체크 시 트리거용 내부 태그 추가 (중복 없이)
        const tags=["PPT이관", cat.area, cat.name];
        if(ki) ["고질병","gen:"+kiGen,"series:"+kiSeries,"level:"+kiLevel]
          .forEach(t=>{ if(!tags.includes(t)) tags.push(t); });

        const row={
          title:f.title, dtc_codes:allCodes,
          symptom:f.symptom, occur_cond:f.occur_cond,
          cause:f.cause, cause_basis:f.cause_basis,
          action:f.action, result:f.result,
          parts:f.parts.length?f.parts:null,
          learn_reset:f.learn_reset, coding:f.coding,
          summary3:f.summary3, pitfall:f.pitfall,
          keywords, tags,
          model:(f.maker+" "+f.model).trim(),
          search_text: search_text+" "+cat.area+" "+cat.system+" "+cat.name+" "+tags.join(" "),
          category_code:cat.code, category_name:cat.name, category_url:cat.url
        };
        if(imageObjs.length) row.images=imageObjs;
        row.source=cur?cur.name:null;

        let { data:ins, error } = await sb.from("s9d_cases").insert(row).select("id").single();
        if(error && /(images|source|category)/i.test(error.message)){
          // 컬럼 추가 SQL 미실행 시에도 저장은 되도록
          delete row.images; delete row.source;
          delete row.category_code; delete row.category_name; delete row.category_url;
          ({ data:ins, error } = await sb.from("s9d_cases").insert(row).select("id").single());
        }
        if(error) throw error;

        savedCnt++;
        if(cur){ cur.status="done"; }
        cur=null; curFields=null; curImgs=[];
        resetForm(); renderQueue();
        $("stepForm").style.display="none";
        const remain=queue.filter(q=>q.status==="wait").length;
        $("doneMsg").innerHTML=(ME.mode==="member"
            ?"「"+esc(f.title)+"」 접수 완료 — 관리자 검수 뒤 정비사례로 등록됩니다 · 지금까지 <b>"+savedCnt+"건</b>"
            :"「"+esc(f.title)+"」 저장 완료 — 지금까지 <b>"+savedCnt+"건</b> 이관")
          +(remain? " · 남은 파일 "+remain+"개":"");
        buildPost(f, allCodes, cat, ins?ins.id:null);
        $("btnNext").style.display = remain ? "" : "none";
        $("doneWrap").style.display="";
        $("doneWrap").scrollIntoView({behavior:"smooth"});
        toast(ME.mode==="member" ? "사례가 접수되었습니다 — 관리자 검수 뒤 정비사례로 등록됩니다"
               : ki ? "저장 완료 · 알려진 문제 초안 생성 — catalog_known_issues에서 검토 후 게시하세요"
                 : "사례 저장 완료 — 게시판 글을 복사해 올려 주세요");
      }catch(e){ toast("저장 실패: "+e.message); }
      b.disabled=false; b.textContent="사례 저장 · 아카이브 등록";
    },

    copyPost(id,label){
      navigator.clipboard.writeText($(id).value)
        .then(()=>toast(label+" 복사 완료 — 게시판에 붙여넣으세요"))
        .catch(()=>{ $(id).select(); document.execCommand("copy"); toast(label+" 복사 완료"); });
    },
    openBoard(){
      const url=$("btnBoard").dataset.url;
      if(url) window.open(url,"_blank");
      else toast("이 분류의 게시판 주소가 없습니다");
    },
    nextFile(){
      $("doneWrap").style.display="none";
      M.processNext();
    },

    skip(){
      if(cur) cur.status="skip";
      cur=null; curFields=null; curImgs=[];
      resetForm(); renderQueue();
      $("stepForm").style.display="none";
      if(queue.some(q=>q.status==="wait")) M.processNext();
    }
  };

  /* ── 게시판 소식 글 생성 ── */
  function makePostData(f, codes, cat, caseId){
    const car=(f.maker+" "+f.model).trim();
    const codeStr=codes.slice(0,3).join(", ");
    const title="[정비사례] "+(car?car+" ":"")
      +(f.symptom?f.symptom.split("\n")[0].replace(/["“”]/g,"").slice(0,30)+" — ":"")
      +f.cause.slice(0,40)+(codeStr?" ("+codeStr+")":"");
    const lines=[];
    lines.push("■ 차량: "+(car||"—"));
    lines.push("■ 증상: "+(f.symptom||"—")+(f.occur_cond?" (발생 조건: "+f.occur_cond+")":""));
    if(f.dtc_text) lines.push("■ 고장코드:\n"+f.dtc_text);
    lines.push("■ 최종 원인: "+f.cause);
    if(f.cause_basis) lines.push("■ 판단 근거: "+f.cause_basis);
    if(f.action) lines.push("■ 수리 내용: "+f.action);
    if(f.parts.length) lines.push("■ 교환 부품: "+f.parts.map(p=>p.name+(p.pn?" ("+p.pn+")":"")).join(", "));
    lines.push("■ 결과: "+f.result);
    if(f.pitfall) lines.push("■ 오진 방지 포인트: "+f.pitfall);
    if(f.summary3) lines.push("\n"+f.summary3);
    if(caseId) lines.push("\n▶ 전체 진단 기록·사진 보기:\n"+CASE_PAGE_URL+"?case="+caseId);
    lines.push("\n에스나인정비연구소 — "+(cat?cat.area+" > "+cat.name:"정비")+" 정비사례");
    return { title, body:lines.join("\n"), url:cat?(cat.url||""):"", name:cat?cat.name:"미분류" };
  }
  function buildPost(f, codes, cat, caseId){
    const p=makePostData(f, codes, cat, caseId);
    $("post_title").value=p.title;
    $("post_body").value=p.body;
    $("btnBoard").dataset.url=p.url;
    $("btnBoard").textContent="게시판 열기 — "+p.name;
  }

  /* ════════ 자동 일괄 모드 (대량 이관) ════════ */
  const AUTO = window.AUTO = { running:false, workers:0, results:[], doneCnt:0, doneMs:0 };
  const SRC_DONE = new Set();

  async function loadDoneSources(){
    SRC_DONE.clear();
    let from=0;
    while(true){
      const { data, error } = await sb.from("s9d_cases").select("source")
        .not("source","is",null).range(from, from+999);
      if(error || !data || !data.length) break;
      data.forEach(r=>{ if(r.source) SRC_DONE.add(r.source); });
      if(data.length<1000) break;
      from+=1000;
    }
  }

  M.startRun = () => { $("auto_on").checked ? M.autoStart() : M.processNext(); };

  M.autoStart = async function(){
    if(AUTO.running) return;
    if(!queue.some(q=>q.status==="wait")) return toast("처리할 파일이 없습니다");
    if(!CATS.length) await loadCats();
    toast("이미 저장된 파일 확인 중…");
    try{ await loadDoneSources(); }catch(_){}
    let dup=0;
    queue.forEach(q=>{ if(q.status==="wait" && SRC_DONE.has(q.name)){ q.status="dup"; dup++; } });
    renderQueue();
    const n=queue.filter(q=>q.status==="wait").length;
    if(!n) return toast("선택한 파일이 모두 이미 저장되어 있습니다");
    if(!confirm("자동 일괄 이관을 시작합니다\n\n· 처리 대상 "+n+"개"+(dup?" (이미 저장된 "+dup+"개 제외)":"")
      +"\n· 질문 없이 AI 추출·분류 후 바로 저장됩니다"
      +"\n· 중간에 멈춰도 저장된 사례는 유지되고, 다시 전체 선택하면 이어서 진행됩니다")) return;
    AUTO.running=true; AUTO.doneCnt=0; AUTO.doneMs=0;
    AUTO.workers=Math.min(parseInt($("auto_conc").value)||2, n);
    $("btnRun").style.display="none"; $("btnStop").style.display="";
    autoStatRender();
    for(let i=0;i<AUTO.workers;i++) autoWorker();
  };

  M.autoStop = () => {
    if(!AUTO.running) return;
    AUTO.running=false;
    $("btnStop").style.display="none";
    toast("중지 요청 — 진행 중인 파일까지만 저장하고 멈춥니다");
  };

  M.retryErrs = () => {
    let n=0;
    queue.forEach(q=>{ if(q.status==="err"){ q.status="wait"; q.err=""; n++; } });
    renderQueue();
    if(!n) return toast("실패한 파일이 없습니다");
    if(!$("auto_on").checked) $("auto_on").checked=true;
    M.autoStart();
  };

  async function autoWorker(){
    while(AUTO.running){
      const item=queue.find(q=>q.status==="wait");
      if(!item) break;
      item.status="busy"; renderQueue();           // await 전에 선점 — 중복 처리 방지
      await autoProcessItem(item);
    }
    AUTO.workers--;
    if(AUTO.workers<=0) autoFinish();
  }

  async function autoProcessItem(item){
    const t0=Date.now();
    try{
      // 1) 자료 읽기
      let payload={mode:"migrate"}, imgs=[];
      if(item.kind==="pptx"){
        const r=await parsePptx(item.file);
        if(!r.text && !r.imgs.length) throw new Error("PPT에서 읽을 내용이 없습니다");
        payload.slides_text=r.text; payload.images=r.imgs.map(x=>x.b64); imgs=r.imgs;
      }else if(item.kind==="pdf"){
        if(item.file.size>8*1024*1024) throw new Error("PDF 8MB 초과 — 나눠서 올려 주세요");
        payload.pdf=await fileToB64(item.file); payload.pdf.media_type="application/pdf";
      }else{
        for(const fl of item.files.slice(0,10)) imgs.push(await compressImage(fl));
        payload.images=imgs.map(x=>x.b64);
      }
      // 2) AI 추출
      const r=await callFn(payload);
      const f0=r.fields||{};
      const f={
        title:(f0.title||"").trim(), maker:(f0.maker||"").trim(), model:(f0.model||"").trim(),
        dtc_text:(f0.dtc_text||"").trim(), symptom:(f0.symptom||"").trim(),
        occur_cond:(f0.occur_cond||"").trim(), cause:(f0.cause||"").trim(),
        cause_basis:(f0.cause_basis||"").trim(), action:(f0.action||"").trim(),
        learn_reset:(f0.learn_reset||"").trim(), coding:(f0.coding==="필요")?"필요":"불필요",
        result:(f0.result||"").trim(), summary3:(f0.summary3||"").trim(), pitfall:(f0.pitfall||"").trim(),
        keywords:Array.isArray(f0.keywords)?f0.keywords.join(", "):String(f0.keywords||""),
        parts:Array.isArray(f0.parts)?f0.parts.map(p=>({name:(p.name||"").trim(),pn:(p.pn||"").trim()})).filter(p=>p.name||p.pn):[]
      };
      if(!f.title) f.title=item.name.replace(/\.(pptx|pdf)$/i,"");
      // 3) AI 분류
      let cat=null, conf=0;
      if(CATS.length){
        try{
          const c=await callFn({mode:"classify", fields:f,
            categories:CATS.map(x=>({code:x.code,area:x.area,system:x.system,name:x.name,keywords:x.keywords}))});
          cat=CATS.find(x=>x.code===(c.best||{}).code)||null;
          conf=(c.best||{}).confidence||0;
        }catch(_){}
      }
      // 4) 이미지 업로드 ({url, caption} — 설명은 비워 두고 나중에 보완 가능)
      const imageObjs=[];
      for(const im of imgs){
        try{
          const nm="ppt/"+Date.now()+"-"+Math.random().toString(36).slice(2)+".jpg";
          const {error}=await sb.storage.from("diag-photos").upload(nm, im.blob,{contentType:"image/jpeg"});
          if(!error) imageObjs.push({url:sb.storage.from("diag-photos").getPublicUrl(nm).data.publicUrl, caption:""});
        }catch(_){}
      }
      // 5) 코드·키워드·태그·검색어
      const codes=[]; let mm; const reC=/\b([PCBU]\d{4})\b/gi;
      while((mm=reC.exec(f.dtc_text))) codes.push(mm[1].toUpperCase());
      (f.dtc_text.match(/\b\d{4,6}\b/g)||[]).forEach(c=>{ if(!codes.includes(c)) codes.push(c); });
      const allCodes=[...new Set(codes)];
      const keywords=f.keywords.split(",").map(x=>x.trim()).filter(Boolean);
      const miss=[];
      if(!f.cause) miss.push("원인");
      if(!f.result) miss.push("결과");
      if(!f.symptom && !f.dtc_text) miss.push("증상/고장코드");
      if(!f.action) miss.push("수리내용");
      const tags=["PPT이관","일괄이관"];
      if(cat){ tags.push(cat.area, cat.name); }
      if(miss.length) tags.push("보완필요");
      if(cat && conf<0.7) tags.push("분류확인");
      if(!cat) tags.push("분류실패");
      const search_text=[f.title,f.model,f.maker,f.symptom,f.occur_cond,f.dtc_text,
        f.cause,f.cause_basis,f.action,f.result,f.summary3,f.pitfall,keywords.join(" "),
        f.parts.map(p=>p.name+" "+p.pn).join(" "),
        cat?(cat.area+" "+cat.system+" "+cat.name):"", tags.join(" ")].filter(Boolean).join(" ");
      const row={ title:f.title, dtc_codes:allCodes, symptom:f.symptom, occur_cond:f.occur_cond,
        cause:f.cause, cause_basis:f.cause_basis, action:f.action, result:f.result,
        parts:f.parts.length?f.parts:null, learn_reset:f.learn_reset, coding:f.coding,
        summary3:f.summary3, pitfall:f.pitfall, keywords, tags,
        model:(f.maker+" "+f.model).trim(), search_text, source:item.name };
      if(cat){ row.category_code=cat.code; row.category_name=cat.name; row.category_url=cat.url; }
      if(imageObjs.length) row.images=imageObjs;
      // 6) 저장
      let { data:ins, error } = await sb.from("s9d_cases").insert(row).select("id").single();
      if(error && /(images|source|category)/i.test(error.message)){
        delete row.images; delete row.source;
        delete row.category_code; delete row.category_name; delete row.category_url;
        ({ data:ins, error } = await sb.from("s9d_cases").insert(row).select("id").single());
      }
      if(error) throw error;
      const post=makePostData(f, allCodes, cat, ins?ins.id:null);
      AUTO.results.push({ file:item.name, status:miss.length?"보완필요":"성공", id:ins?ins.id:"",
        title:f.title, cat:cat?(cat.area+" > "+cat.name):"미분류", conf:Math.round(conf*100),
        miss:miss.join(" · "), err:"",
        postTitle:post.title, postBody:post.body, boardUrl:post.url, boardName:post.name });
      SRC_DONE.add(item.name);
      item.status="done";
    }catch(e){
      item.status="err"; item.err=e.message||String(e);
      AUTO.results.push({ file:item.name, status:"실패", id:"", title:"", cat:"", conf:"",
        miss:"", err:item.err, postTitle:"", postBody:"", boardUrl:"", boardName:"" });
    }
    AUTO.doneMs+=Date.now()-t0; AUTO.doneCnt++;
    renderQueue(); autoStatRender();
  }

  function autoStatRender(){
    const el=$("autoStat"); el.style.display="";
    const c={wait:0,busy:0,done:0,err:0};
    queue.forEach(q=>{ if(c[q.status]!=null) c[q.status]++; });
    const warn=AUTO.results.filter(r=>r.status==="보완필요").length;
    let eta="";
    if(AUTO.running && AUTO.doneCnt>0 && (c.wait+c.busy)>0){
      const per=AUTO.doneMs/AUTO.doneCnt, W=Math.max(1,AUTO.workers);
      const ms=(c.wait+c.busy)*per/W;
      eta=" · 남은 예상 "+(ms>3600e3 ? (Math.round(ms/36e4)/10)+"시간" : Math.max(1,Math.round(ms/6e4))+"분");
    }
    el.innerHTML="⚡ 저장 "+c.done+"건 (보완필요 "+warn+") · 실패 "+c.err+" · 대기 "+c.wait
      +(c.busy?" · 처리 중 "+c.busy:"")+eta;
    $("autoReports").style.display=AUTO.results.length?"":"none";
  }

  function autoFinish(){
    AUTO.running=false; AUTO.workers=0;
    $("btnStop").style.display="none";
    renderQueue(); autoStatRender();
    const ok=queue.filter(q=>q.status==="done").length, er=queue.filter(q=>q.status==="err").length;
    toast("자동 이관 종료 — 저장 "+ok+"건 · 실패 "+er+"건"+(er?" · '실패만 다시'로 재시도할 수 있습니다":""));
    window.scrollTo({top:0,behavior:"smooth"});
  }

  /* CSV 리포트 */
  function csvStr(rows){ return ""+rows.map(r=>r.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(",")).join("\r\n"); }
  function dlFile(text,name){ const a=document.createElement("a");
    a.href=URL.createObjectURL(new Blob([text],{type:"text/csv;charset=utf-8"})); a.download=name; a.click(); }
  M.dlReport=()=>{
    if(!AUTO.results.length) return toast("아직 처리 결과가 없습니다");
    const rows=[["파일명","상태","사례ID","제목","분류","확신도%","보완필요 항목","오류"]];
    AUTO.results.forEach(r=>rows.push([r.file,r.status,r.id,r.title,r.cat,r.conf,r.miss,r.err]));
    dlFile(csvStr(rows),"이관_결과리포트.csv");
  };
  M.dlPosts=()=>{
    const list=AUTO.results.filter(r=>r.id);
    if(!list.length) return toast("저장된 사례가 없습니다");
    const rows=[["파일명","게시판","게시판주소","글제목","글본문"]];
    list.forEach(r=>rows.push([r.file,r.boardName,r.boardUrl,r.postTitle,r.postBody]));
    dlFile(csvStr(rows),"게시판_글_전체.csv");
  };

  /* ════════ 보완 모드 — 보완필요 사례를 시간 날 때 채우기 ════════ */
  const FIX = window.FIX = { id:null, row:null, rows:[] };
  const FIXQ={
    cause:"이 차의 최종 원인이 무엇이었나요? 기억나는 대로 적어 주세요.",
    result:"수리 후 결과가 어땠나요? 예) 경고등 소등 확인, 출고 후 재발 없음",
    symptom:"입고 당시 증상이나 고장코드가 기억나시나요?",
    action:"수리를 어떻게 진행했나요? 교환·수리한 내용을 적어 주세요.",
    etc:"그 밖에 덧붙일 설명이 있으면 자유롭게 적어 주세요. (AI가 알맞은 칸에 정리해 넣습니다)"
  };
  const FIXN={cause:"원인",result:"결과",symptom:"증상/코드",action:"수리내용"};

  function rowMissFields(r){
    const m=[];
    if(!r.cause) m.push("cause");
    if(!r.result) m.push("result");
    if(!r.symptom && !(r.dtc_codes||[]).length) m.push("symptom");
    if(!r.action) m.push("action");
    return m;
  }

  M.fixLoad = async function(){
    const b=$("btnFixLoad"); b.disabled=true; b.textContent="불러오는 중…";
    try{
      if(!CATS.length) await loadCats();
      const { data, error } = await sb.from("s9d_cases").select("*")
        .contains("tags",["보완필요"]).order("created_at",{ascending:false}).limit(500);
      if(error) throw error;
      FIX.rows=data||[];
      renderFixList();
      toast(FIX.rows.length ? "보완 대기 "+FIX.rows.length+"건 — 눌러서 여세요"
                            : "보완이 필요한 사례가 없습니다 👍");
    }catch(e){ toast("불러오기 실패: "+e.message); }
    b.disabled=false; b.textContent="보완필요 사례 불러오기";
  };

  function renderFixList(){
    const box=$("fixList");
    if(!FIX.rows.length){ box.style.display="none"; return; }
    box.style.display="";
    box.innerHTML='<div class="hint" style="margin-bottom:6px">총 '+FIX.rows.length+'건</div>'
      +FIX.rows.map(r=>{
        const miss=rowMissFields(r).map(k=>FIXN[k]||k).join(" · ");
        return '<div class="qitem" style="cursor:pointer" onclick="M.fixOpen(\''+r.id+'\')">'
          +'<span class="nm">'+esc(r.title||"(제목 없음)")+'</span>'
          +'<span class="qbadge now">'+esc(miss||"확인")+'</span></div>';
      }).join("");
  }

  M.fixOpen = function(id){
    if(cur) return toast("진행 중인 이관을 먼저 끝내거나 건너뛰어 주세요");
    if(AUTO.running) return toast("자동 일괄 처리 중에는 보완 작업을 할 수 없습니다");
    const r=FIX.rows.find(x=>x.id===id); if(!r) return;
    FIX.id=id; FIX.row=r;
    $("qaBox").innerHTML=""; $("thumbs").innerHTML=""; $("imgWrap").style.display="none";
    fillForm({
      title:r.title||"", maker:"", model:r.model||"",
      dtc_text:(r.dtc_codes||[]).join("\n"),
      symptom:r.symptom||"", occur_cond:r.occur_cond||"",
      cause:r.cause||"", cause_basis:r.cause_basis||"",
      action:r.action||"", learn_reset:r.learn_reset||"",
      coding:r.coding||"불필요", result:r.result||"",
      summary3:r.summary3||"", pitfall:r.pitfall||"",
      keywords:r.keywords||[], parts:r.parts||[]
    });
    $("m_cat").value=r.category_code||"";
    $("catAiBox").style.display="none"; $("catAltBox").style.display="none";
    const qs=rowMissFields(r).map(f=>({field:f,question:FIXQ[f]}));
    qs.push({field:"etc",question:FIXQ.etc});
    renderQuestions(qs);
    $("curFileName").textContent="보완: "+(r.source||r.title||"");
    $("kiCard").style.display="none"; $("saveH2").style.display="none"; $("saveCard").style.display="none";
    $("fixBar").style.display="";
    $("stepForm").style.display="";
    $("stepForm").scrollIntoView({behavior:"smooth"});
  };

  M.fixClose = function(){
    FIX.id=null; FIX.row=null;
    resetForm();
    $("stepForm").style.display="none"; $("fixBar").style.display="none";
    $("kiCard").style.display=""; $("saveH2").style.display=""; $("saveCard").style.display="";
    $("fixList").scrollIntoView({behavior:"smooth"});
  };

  M.fixSave = async function(){
    if(!FIX.id) return;
    const f=readForm();
    const b=$("btnFixSave"); b.disabled=true; b.innerHTML='<span class="spin"></span>저장 중…';
    try{
      const codes=[]; let mm; const reC=/\b([PCBU]\d{4})\b/gi;
      while((mm=reC.exec(f.dtc_text))) codes.push(mm[1].toUpperCase());
      (f.dtc_text.match(/\b\d{4,6}\b/g)||[]).forEach(c=>{ if(!codes.includes(c)) codes.push(c); });
      const allCodes=[...new Set(codes)];
      const keywords=f.keywords.split(",").map(x=>x.trim()).filter(Boolean);
      const miss=[];
      if(!f.cause) miss.push("원인");
      if(!f.result) miss.push("결과");
      if(!f.symptom && !f.dtc_text) miss.push("증상/고장코드");
      if(!f.action) miss.push("수리내용");
      const cat=CATS.find(c=>c.code===$("m_cat").value)||null;
      let tags=(FIX.row.tags||[]).filter(t=>t!=="보완필요");
      if(miss.length) tags.push("보완필요");
      if(cat && FIX.row.category_code && cat.code!==FIX.row.category_code){
        tags=tags.filter(t=>t!==FIX.row.category_name);
        if(!tags.includes(cat.area)) tags.push(cat.area);
        if(!tags.includes(cat.name)) tags.push(cat.name);
      }
      const search_text=[f.title,f.model,f.maker,f.symptom,f.occur_cond,f.dtc_text,
        f.cause,f.cause_basis,f.action,f.result,f.summary3,f.pitfall,keywords.join(" "),
        f.parts.map(p=>p.name+" "+p.pn).join(" "),
        cat?(cat.area+" "+cat.system+" "+cat.name):"", tags.join(" ")].filter(Boolean).join(" ");
      const row={ title:f.title, dtc_codes:allCodes, symptom:f.symptom, occur_cond:f.occur_cond,
        cause:f.cause, cause_basis:f.cause_basis, action:f.action, result:f.result,
        parts:f.parts.length?f.parts:null, learn_reset:f.learn_reset, coding:f.coding,
        summary3:f.summary3, pitfall:f.pitfall, keywords, tags,
        model:(f.maker+" "+f.model).trim()||FIX.row.model||"", search_text };
      if(cat){ row.category_code=cat.code; row.category_name=cat.name; row.category_url=cat.url; }
      let { error } = await sb.from("s9d_cases").update(row).eq("id",FIX.id);
      if(error && /category/i.test(error.message)){
        delete row.category_code; delete row.category_name; delete row.category_url;
        ({ error } = await sb.from("s9d_cases").update(row).eq("id",FIX.id));
      }
      if(error) throw error;
      const done=FIX.id;
      FIX.rows=FIX.rows.filter(r=>r.id!==done);
      renderFixList();
      M.fixClose();
      if(miss.length) toast("저장됨 — 아직 빈 항목("+miss.join(", ")+")이 있어 보완필요 태그는 유지됩니다");
      else toast("보완 완료 — 보완필요 태그를 제거했습니다");
      const next=FIX.rows[0];
      if(next && !miss.length) M.fixOpen(next.id);
      else if(!FIX.rows.length) toast("보완 대기 사례를 모두 처리했습니다 🎉");
    }catch(e){ toast("저장 실패: "+e.message); }
    b.disabled=false; b.textContent="보완 저장 · 다음 사례";
  };

  window.addEventListener("beforeunload",e=>{
    if(AUTO.running){ e.preventDefault(); e.returnValue=""; }
  });

  /* ── 폼 헬퍼 ── */
  function fillForm(f){
    $("m_title").value=f.title||"";
    $("m_maker").value=f.maker||"";
    $("m_model").value=f.model||"";
    $("m_dtc").value=f.dtc_text||"";
    $("m_symptom").value=f.symptom||"";
    $("m_occ").value=f.occur_cond||"";
    $("m_cause").value=f.cause||"";
    $("m_basis").value=f.cause_basis||"";
    $("m_action").value=f.action||"";
    $("m_learn").value=f.learn_reset||"";
    $("m_coding").value=(f.coding==="필요")?"필요":"불필요";
    $("m_result").value=f.result||"";
    $("m_sum3").value=f.summary3||"";
    $("m_pitfall").value=f.pitfall||"";
    $("m_keywords").value=(f.keywords||[]).join(", ");
    $("m_partsBox").innerHTML="";
    (f.parts||[]).forEach(p=>M.addPart(p.name||"",p.pn||""));
    if(!(f.parts||[]).length) M.addPart();
  }
  function readForm(){
    return {
      title:$("m_title").value.trim(), maker:$("m_maker").value.trim(),
      model:$("m_model").value.trim(), dtc_text:$("m_dtc").value.trim(),
      symptom:$("m_symptom").value.trim(), occur_cond:$("m_occ").value.trim(),
      cause:$("m_cause").value.trim(), cause_basis:$("m_basis").value.trim(),
      action:$("m_action").value.trim(), learn_reset:$("m_learn").value.trim(),
      coding:$("m_coding").value, result:$("m_result").value.trim(),
      summary3:$("m_sum3").value.trim(), pitfall:$("m_pitfall").value.trim(),
      keywords:$("m_keywords").value,
      parts:[...document.querySelectorAll("#m_partsBox .row")].map(r=>({
        name:r.querySelector(".p-name").value.trim(), pn:r.querySelector(".p-pn").value.trim()
      })).filter(p=>p.name||p.pn)
    };
  }
  function resetForm(){ fillForm({}); $("qaBox").innerHTML=""; $("stepQa").style.display="none";
    $("thumbs").innerHTML=""; $("imgWrap").style.display="none";
    $("m_cat").value=""; $("catAiBox").style.display="none"; $("catAltBox").style.display="none";
    $("ki_on").checked=false; $("ki_box").style.display="none";
    $("ki_series").value=""; $("ki_gen").innerHTML='<option value="">— 세대 선택 —</option>';
    $("ki_level").value="주의"; }

  const FNAME={title:"사례 제목",maker:"브랜드",model:"차명",dtc_text:"고장코드",symptom:"증상",
    occur_cond:"발생 조건",cause:"최종 원인",cause_basis:"판단 근거",action:"수리 내용",
    parts:"교환 부품·품번",learn_reset:"학습값 초기화",coding:"코딩",result:"최종 결과",
    summary3:"3줄 요약",pitfall:"오진 방지",keywords:"키워드"};
  function renderQuestions(missing){
    if(!missing.length){ $("stepQa").style.display="none"; return; }
    $("qaBox").innerHTML=missing.map(q=>`
      <div class="qa" data-f="${esc(q.field)}" data-q="${esc(q.question)}">
        <div class="qf">${esc(FNAME[q.field]||q.field)}</div>
        <div class="qq">${esc(q.question)}</div>
        <textarea placeholder="아는 대로 편하게 적어 주세요 — AI가 정리해서 반영합니다"></textarea>
      </div>`).join("");
    $("stepQa").style.display="";
  }
  function renderThumbs(){
    if(!curImgs.length){ $("imgWrap").style.display="none"; return; }
    $("thumbs").innerHTML="";
    curImgs.forEach((im,i)=>{
      if(!im._src) im._src=URL.createObjectURL(im.blob);
      const d=document.createElement("div"); d.className="ti";
      const img=document.createElement("img");
      img.src=im._src;
      img.onclick=()=>lbOpen(curImgs.map(x=>({url:x._src||(x._src=URL.createObjectURL(x.blob)),
        caption:(x.caption||"").trim()})), i);
      const inp=document.createElement("input");
      inp.type="text"; inp.placeholder="사진 설명 — 예) 인터쿨러 호스 누설 부위";
      inp.value=im.caption||"";
      inp.oninput=()=>{ im.caption=inp.value; };
      d.appendChild(img); d.appendChild(inp);
      $("thumbs").appendChild(d);
    });
    $("imgWrap").style.display="";
  }

  /* ── 사진 확대 보기 (라이트박스) — body 직속 ── */
  let lbEl=null, lbList=[], lbIdx=0;
  function lbOpen(list, idx){
    if(!lbEl){
      lbEl=document.createElement("div");
      lbEl.style.cssText="position:fixed;inset:0;z-index:2147483100;background:rgba(10,18,14,.93);"
        +"display:none;flex-direction:column;align-items:center;justify-content:center;"
        +"padding:18px;box-sizing:border-box;font-family:Pretendard,-apple-system,sans-serif";
      lbEl.innerHTML='<button data-x style="position:absolute;top:14px;right:14px;width:42px;height:42px;border-radius:50%;border:0;background:rgba(255,255,255,.16);color:#fff;font-size:19px;cursor:pointer;font-weight:700">✕</button>'
        +'<button data-p style="position:absolute;left:6px;top:50%;transform:translateY(-50%);width:40px;height:64px;border:0;border-radius:10px;background:rgba(255,255,255,.13);color:#fff;font-size:24px;cursor:pointer">‹</button>'
        +'<button data-n style="position:absolute;right:6px;top:50%;transform:translateY(-50%);width:40px;height:64px;border:0;border-radius:10px;background:rgba(255,255,255,.13);color:#fff;font-size:24px;cursor:pointer">›</button>'
        +'<img style="max-width:94vw;max-height:76vh;object-fit:contain;border-radius:10px">'
        +'<div data-c style="color:#fff;font-size:14.5px;font-weight:700;margin-top:12px;text-align:center;max-width:90vw"></div>'
        +'<div data-i style="color:#ffffff99;font-size:12px;margin-top:4px;font-family:monospace"></div>';
      document.body.appendChild(lbEl);
      lbEl.addEventListener("click",e=>{
        if(e.target.hasAttribute("data-x")||e.target===lbEl){ lbEl.style.display="none"; }
        else if(e.target.hasAttribute("data-p")) lbMove(-1);
        else if(e.target.hasAttribute("data-n")) lbMove(1);
      });
      document.addEventListener("keydown",e=>{
        if(lbEl.style.display==="none") return;
        if(e.key==="Escape") lbEl.style.display="none";
        else if(e.key==="ArrowLeft") lbMove(-1);
        else if(e.key==="ArrowRight") lbMove(1);
      });
    }
    lbList=list; lbIdx=idx; lbShow(); lbEl.style.display="flex";
  }
  function lbShow(){
    const it=lbList[lbIdx]; if(!it) return;
    lbEl.querySelector("img").src=it.url;
    lbEl.querySelector("[data-c]").textContent=it.caption||"";
    lbEl.querySelector("[data-i]").textContent=lbList.length>1?(lbIdx+1)+" / "+lbList.length:"";
    const multi=lbList.length>1?"":"none";
    lbEl.querySelector("[data-p]").style.display=multi;
    lbEl.querySelector("[data-n]").style.display=multi;
  }
  function lbMove(d){ lbIdx=(lbIdx+d+lbList.length)%lbList.length; lbShow(); }

  /* ── [v2] 역할에 따른 화면: S9 로그인 문 · 회원에게는 「정비사례 올리기」 (정비사례 유료 구독 설계 · 2027-01-02) ──
     · 이용권 회원(무제한 · 열람권): 파일 하나씩 올려 확인하고 저장한다 → 검수 대기. 대량 이관 · 보완 대기 · 게시판 글 · 고질병 등록은 보이지 않는다.
     · S9지점 · 현황판 직원 · 검수 관리자: 전과 같다.
     · 화면이 가리는 것은 보기 편하게 하는 것뿐이다. 읽고 쓰는 권한은 DB(행 보안 정책)가 로그인 토큰의 주인으로 정한다. */
  const URL_PAY="https://s9a.co.kr/1532/?idx=440", URL_MINE="https://s9a.co.kr/diag_start?view=mine";
  let gateView="", seenSig="";

  async function whoAmI(){
    let r=null;
    for(let i=0;i<2;i++){
      try{ r=await sb.rpc("s9d_whoami"); }catch(e){ r={ data:null, error:{ message:String((e&&e.message)||e) }, status:0 }; }
      const er=r&&r.error;
      if(i===0 && er && G.sess() && (r.status===401 || /PGRST30[0-3]|JWT/i.test(String(er.code||"")+" "+String(er.message||"")))){
        G.drop(); continue;                 // 서버가 이 로그인을 받지 않는다(기한 지남 등) → 로그인 없는 상태로 한 번 더 묻는다
      }
      break;
    }
    const d=r&&r.data;
    if(d&&typeof d==="object"&&typeof d.role==="string"){
      const role=d.role, locked=d.locked===true;
      ME={ role, why:String(d.why||""), pass:String(d.pass||""), locked,
           mode: !locked ? "open" : (role==="admin"||role==="staff"||role==="member") ? role : "gate" };
    } else if(r&&r.error&&(r.status===404||r.error.code==="PGRST202")){
      ME={ mode:"legacy", role:"none", why:"", pass:"", locked:false };      // 서버에 역할 함수가 아직 없다 → 전과 똑같이 동작
    } else ME={ mode:"gate", role:"none", why:"err", pass:"", locked:true };
    seenSig=G.sig();
    return ME;
  }

  function buildRoleUi(){
    $("s9mig").insertAdjacentHTML("afterbegin",
      '<div id="s9-mig-page"><div id="s9who" style="display:none"></div><div id="s9gate" style="display:none"></div></div>');
    // 회원에게는 가릴 것에 표시를 해 둔다(가리는 것은 회원 화면일 때뿐)
    const mark=e=>{ if(e) e.setAttribute("data-staff",""); };
    mark($("auto_on").closest("label")); ["autoPanel","autoStat","btnStop","autoReports","fixBar","kiCard"].forEach(id=>mark($(id)));
    const fc=$("btnFixLoad").closest(".card"); mark(fc); mark(fc&&fc.previousElementSibling);
    const pc=$("post_title").closest(".card"); mark(pc); mark(pc&&pc.previousElementSibling);
  }

  function whoBar(note){
    const box=$("s9who"), x=G.sess();
    if(ME.mode==="legacy"||ME.mode==="gate"){ box.style.display="none"; box.innerHTML=""; return; }
    const tag = ME.role==="admin"?"검수 관리자":ME.role==="staff"?"S9지점"
      :ME.role==="member"?("이용권 회원 · "+(ME.pass==="full"?"무제한":"열람권"))
      :ME.why==="pw"?"처음 비밀번호를 아직 바꾸지 않았어요":ME.why==="pass"?"이용권 없음":ME.why==="member"?"S9 회원 계정이 아니에요":"";
    let h="";
    if(x) h='<div class="s9g-line"><span>S9 로그인 <b>'+esc(x.m||"")+'</b>'+(tag?' <span class="s9g-tag" data-role="'+esc(ME.role)+'">'+esc(tag)+'</span>':'')+'</span>'
      +'<button type="button" class="s9g-lk" onclick="M.gateLogout()">로그아웃</button></div>';
    else h='<div class="s9g-line"><span>S9 로그인을 하면 저장하는 사례에 올린 사람이 기록돼요. 곧 S9 로그인 뒤에만 열리게 바뀝니다.</span>'
      +'<button type="button" class="s9g-lk" data-s9-login onclick="M.gateOpen()">S9 로그인</button></div>';
    if(ME.mode==="member") h+='<div class="s9g-sub">저장한 사례는 관리자 검수 뒤 정비사례로 등록되고, 판매가 승인되면 내 기여로 잡혀요. '
      +'<a href="'+URL_MINE+'">내가 올린 사례 보기</a></div>';
    if(note) h+='<div class="s9g-sub s9g-warn">'+esc(note)+' <button type="button" class="s9g-lk" onclick="location.reload()">새로고침</button></div>';
    box.innerHTML=h; box.style.display="";
  }

  function gateShow(kind, msg){
    gateView=kind;
    const box=$("s9gate"), x=G.sess(), mail=(x&&x.m)||"";
    const er='<div class="s9g-er" id="gateErr" role="alert">'+esc(msg||"")+'</div>';
    const close = ME.mode==="gate" ? "" : '<button type="button" class="btn ghost" onclick="M.gateClose()">닫기</button>';
    let h="";
    if(kind==="login") h='<b class="s9g-t">S9 로그인</b>'
      +'<div class="hint" style="margin:2px 0 6px">정비사례 올리기는 S9 회원 로그인 뒤에 열려요. 내 기여 카드 · 자료 올리기와 같은 계정이에요(사이트 로그인과는 따로예요).</div>'
      +'<label>아이디(이메일)</label><input type="email" id="gateMail" autocomplete="username">'
      +'<label>비밀번호</label><input type="password" id="gatePw" autocomplete="current-password" onkeydown="if(event.key===\'Enter\')M.gateLogin()">'
      +er+'<div class="row" style="margin-top:10px">'+close+'<button type="button" class="btn primary" id="btnGate" onclick="M.gateLogin()">로그인</button></div>'
      +'<div class="hint">이용권(열람권 · 정기 구독) 회원과 S9지점에 열려 있어요. 비밀번호를 잊었으면 PC 화면 왼쪽 「S9 회원」 카드에서 다시 정할 수 있어요.</div>';
    else if(kind==="pw") h='<b class="s9g-t">비밀번호를 먼저 바꿔 주세요</b>'
      +'<div class="hint" style="margin:2px 0 6px"><b>'+esc(mail)+'</b> 계정이 처음 비밀번호 상태예요. 새 비밀번호(6자 이상)를 정하면 바로 이어져요.</div>'
      +'<label>새 비밀번호</label><input type="password" id="gatePw" autocomplete="new-password">'
      +'<label>한 번 더</label><input type="password" id="gatePw2" autocomplete="new-password" onkeydown="if(event.key===\'Enter\')M.gateSetPw()">'
      +er+'<div class="row" style="margin-top:10px"><button type="button" class="btn ghost" onclick="M.gateLogout()">다른 계정으로</button>'
      +'<button type="button" class="btn primary" id="btnGate" onclick="M.gateSetPw()">비밀번호 바꾸기</button></div>';
    else if(kind==="pass") h='<b class="s9g-t">정비사례 올리기는 이용권이 있는 회원과 S9지점에 열려 있어요.</b>'
      +'<div class="hint" style="margin:2px 0 6px">지금 로그인한 계정(<b>'+esc(mail)+'</b>)에는 이용권이 없어요. 열람권이나 정기 구독이 있으면 바로 올릴 수 있어요.</div>'
      +'<div class="row" style="margin-top:10px"><button type="button" class="btn ghost" onclick="M.gateLogout()">다른 계정으로</button>'
      +'<a class="btn primary s9g-a" href="'+URL_PAY+'" target="_blank" rel="noopener">열람권 결제하기</a></div>'
      +'<button type="button" class="btn" style="margin-top:8px" onclick="location.reload()">다시 확인</button>';
    else if(kind==="member") h='<b class="s9g-t">이 로그인은 S9 회원 계정이 아니에요.</b>'
      +'<div class="hint" style="margin:2px 0 6px">지금 로그인한 계정: <b>'+esc(mail||"-")+'</b>. S9 회원 계정으로 다시 로그인해 주세요.</div>'
      +'<div class="row" style="margin-top:10px"><button type="button" class="btn primary" onclick="M.gateLogout()">다른 계정으로</button></div>';
    else h='<b class="s9g-t">서버에 닿지 못했어요.</b><div class="hint" style="margin:2px 0 6px">잠시 뒤에 다시 눌러 주세요.</div>'
      +'<div class="row" style="margin-top:10px"><button type="button" class="btn primary" onclick="location.reload()">다시 시도</button></div>';
    box.innerHTML='<div class="card s9g" data-gate="'+esc(kind)+'">'+h+'</div>'; box.style.display="";
    $("s9mig").classList.toggle("s9-gated", ME.mode==="gate");
    const f=box.querySelector(kind==="login"?"#gateMail":"#gatePw"); if(f){ try{ f.focus({preventScroll:true}); }catch(_){} }
  }
  function gateErr(msg, busy){ const el=$("gateErr"); if(el) el.textContent=msg||""; const b=$("btnGate"); if(b) b.disabled=!!busy; }

  Object.assign(M, {
    gateOpen(){ gateShow("login"); },
    gateClose(){ gateView=""; $("s9gate").style.display="none"; $("s9gate").innerHTML=""; },
    async gateLogin(){
      const mail=$("gateMail").value.trim().toLowerCase(), pw=$("gatePw").value;
      if(!mail||!pw) return gateErr("아이디(이메일)와 비밀번호를 적어 주세요.");
      gateErr("", true);
      const r=await G.login(mail, pw);
      if(r.ok) return location.reload();      // 역할에 맞는 화면으로 처음부터 다시 연다
      gateErr(r.msg);
    },
    async gateSetPw(){
      const p1=$("gatePw").value, p2=$("gatePw2").value;
      if(p1.length<6) return gateErr("새 비밀번호는 6자 이상으로 정해 주세요.");
      if(p1!==p2) return gateErr("두 칸의 비밀번호가 서로 달라요.");
      gateErr("", true);
      const r=await G.setPw(p1);
      if(r.ok) return location.reload();
      if(r.out){ G.drop(); return location.reload(); }
      gateErr(r.msg);
    },
    gateLogout(){ G.drop(); location.reload(); }
  });

  /* 회원에게 맞지 않는 것(대량 이관 · 보완 대기 · 게시판 글 · 고질병 등록)을 가리고 문구를 바꾼다 */
  function applyRole(){
    const mem=ME.mode==="member", r=$("s9mig");
    r.classList.toggle("s9-member", mem);
    if(mem){
      const set=(sel,t)=>{ const e=r.querySelector(sel); if(e) e.textContent=t; };
      set(".eyebrow","CASE UPLOAD — 정비사례 올리기"); set(".h1","정비사례 올리기");
      set(".sub","정리해 둔 PPT(.pptx) · PDF · 사진을 올리면 AI가 사례를 읽어 칸을 채우고 부족한 내용만 질문합니다. 저장하면 관리자 검수 뒤 정비사례로 등록돼요.");
      $("drop").closest(".card").insertAdjacentHTML("beforeend",
        '<div class="hint s9g-priv">사진 · 파일에 고객의 차량번호 · 차대번호 · 이름 · 연락처가 보이면 가리고 올려 주세요. 올린 원본은 본인과 S9 검수 관리자만 볼 수 있어요.</div>');
      const sh=$("saveCard").querySelector(".hint");
      if(sh) sh.textContent="내용을 확인한 뒤 저장하세요. 저장하면 검수 대기로 들어가고, 관리자가 확인한 뒤 정비사례로 등록됩니다.";
      const ok=$("doneMsg").parentNode, ob=ok.querySelector("b"); if(ob) ob.textContent="✅ 접수 완료";
      ok.insertAdjacentHTML("beforeend", '<div class="hint" style="margin-top:6px"><a href="'+URL_MINE+'">내가 올린 사례와 검수 상태 보기</a></div>');
      ok.appendChild($("btnNext"));                         // 「다음 파일」 단추는 가려지는 게시판 글 칸에서 꺼내 온다
    }
    whoBar();
  }

  /* 다른 곳(내 기여 카드 · 다른 탭)에서 로그인 · 로그아웃했을 때: 막힌 화면이면 바로 다시 열고, 작업 중이면 알리기만 한다 */
  function watchLogin(){
    const s=G.sig(); if(s===seenSig) return; seenSig=s;
    if(ME.mode==="legacy") return;
    if(ME.mode==="gate") return location.reload();
    whoBar("로그인 상태가 바뀌었어요. 저장하기 전에 새로고침해 주세요.");
  }
  setInterval(watchLogin, 1500);
  window.addEventListener("storage", e=>{ if(!e||e.key==="s9_member_session_v1"||e.key===null) watchLogin(); });

  (async function boot(){
    buildRoleUi();
    await whoAmI();
    $("s9mig").setAttribute("data-s9-mode", ME.mode);
    if(ME.mode==="gate"){ whoBar(); return gateShow(ME.why==="pw"?"pw":ME.why==="pass"?"pass":ME.why==="member"?"member":ME.why==="err"?"err":"login"); }
    applyRole();
  })();
  }

  /* supabase-js · JSZip 이 없으면 먼저 불러온 뒤 main 실행 */
  function fail(msg) {
    var w = document.createElement("div");
    w.setAttribute("style", "max-width:640px;margin:12px auto;padding:12px 16px;border:1px solid #fca5a5;border-radius:8px;background:#fef2f2;color:#991b1b;font-size:14px;line-height:1.5");
    w.textContent = msg; root.insertBefore(w, root.firstChild);
  }
  var LIBS = [
    [function () { return window.supabase && window.supabase.createClient; }, "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2", "supabase-js"],
    [function () { return window.JSZip; }, "https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js", "JSZip"]
  ];
  function next(i) {
    if (i >= LIBS.length) {
      try { main(); }
      catch (e) { fail("페이지를 시작하지 못했습니다: " + (e && e.message || e)); if (window.console) console.error(e); }
      return;
    }
    if (LIBS[i][0]()) return next(i + 1);
    var s = document.createElement("script");
    s.src = LIBS[i][1];
    s.onload = function () { next(i + 1); };
    s.onerror = function () { fail("필요한 모듈(" + LIBS[i][2] + ")을 불러오지 못했습니다. 새로고침해 주세요."); };
    document.head.appendChild(s);
  }
  next(0);
})();

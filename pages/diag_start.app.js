/* S9 정비 진단실 — 차량진단 페이지 v17 (아임웹 /diag_start) · 화면·스타일·동작 (원본 아임웹 코드 위젯 v16 · 옮김 2026-12-19)
   [v17 · 2027-01-02] 정비사례 유료 구독 설계에 맞춤 (대표 지시 22:11 · 결정 22:4x)
   · S9 회원 로그인(내 기여 카드 · 자료 올리기와 같은 계정)을 했으면 그 로그인 토큰으로 서버를 부른다 → 저장한 진단 · 사례에 올린 사람이 남는다.
   · 서버(DB 함수 s9d_whoami)가 알려 준 역할대로 보여 준다: 이용권 회원은 자기가 올린 것만 · S9지점은 S9 자체 자료 · 검수 관리자는 전부와 검수 단추.
     회원이 올린 사례는 검수 대기 → 관리자가 「정비사례로 등록」 또는 「반려(사유)」 → 회원이 고쳐 「다시 내기」. 판매가 승인되면 올린 회원의 기여로 잡힌다(서버가 한다).
   · 문 잠그기(DB 변경문 2/2) 전에는 v16 과 같이 로그인 없이도 열린다. 잠근 뒤에는 S9 로그인이 있어야 열린다(서버가 알려 주는 locked 값으로 스스로 바뀐다).
   · 서버에 역할 함수가 없으면(DB 변경문을 올리기 전) v16 과 똑같이 동작한다. 관리자 비밀번호(diagAdminPw) 방식은 그대로 두었다(S9지점 계정의 사례 수정 · 게시판 글).
   · 화면이 가리는 것은 보기 편하게 하는 것뿐이다. 읽고 쓰는 권한은 DB 의 행 보안 정책이 로그인 토큰의 주인으로 정한다.
   이 파일은 로더 diag_start.js 가 10분마다 바뀌는 주소(?t=)로 불러옵니다. 페이지를 고칠 때는 이 파일을 고칩니다.
   · CSS  = 원본 <style> 그대로      · HTML = 원본 마크업 그대로
   · main = 원본 <script> 그대로 (바꾼 곳: 관리자 비밀번호를 저장소에 두지 않고 아임웹 위젯 설정 diagAdminPw 에서 읽음)
   · Supabase 주소와 공개용 키(sb_publishable_…)는 원래 브라우저에 공개되는 값이라 그대로 둡니다. 비밀번호·토큰은 넣지 마세요.
   반영: push 후 5분쯤 뒤 https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/diag_start.app.js 를 한 번 열기 */
(function () {
  var NAME = "diag_start";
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
  #s9diag{
    --green:#1B6B47;        /* 브랜드 그린 */
    --green-d:#123B2A;      /* 다크그린 (리워드 카드) */
    --green-bg:#EDF5F0;     /* 옅은 그린 배경 */
    --gold:#E8B54D;         /* 골드 포인트 */
    --gold-bg:#FBF3E1;
    --ink:#1F2937; --dim:#6B7280; --line:#E5E7EB; --bg:#FFFFFF; --soft:#F7F8F7;
    --blue:#2563EB; --blue-bg:#EAF1FE; --violet:#6D28D9; --violet-bg:#F1EBFC;
    --bad:#DC2626;
    --mono:"SF Mono","Consolas","Roboto Mono",monospace;
    font-family:Pretendard,-apple-system,sans-serif;
    background:var(--bg); color:var(--ink);
    max-width:640px; margin:0 auto; padding:20px 16px 70px; line-height:1.6;
  }
  #s9diag *{box-sizing:border-box}

  /* 눈썹 라벨 + 제목 (사이트 공통 패턴) */
  #s9diag .eyebrow{font-size:12px;letter-spacing:2.5px;color:var(--green);
    font-weight:700;text-transform:uppercase;margin-bottom:4px}
  #s9diag .h1{font-size:24px;font-weight:800;letter-spacing:-.5px;color:#153D2B;margin:0 0 6px}
  #s9diag .sub{font-size:13.5px;color:var(--dim);margin-bottom:16px}

  /* 번호 섹션 헤더 (01 차량 기본 정보 스타일) */
  #s9diag h2{font-size:15px;font-weight:800;margin:26px 0 10px;
    display:flex;align-items:center;gap:9px;letter-spacing:-.2px;color:#153D2B}
  #s9diag h2 .no{font-family:var(--mono);font-size:12px;color:var(--green);
    background:var(--green-bg);border-radius:6px;padding:2px 7px;font-weight:700}
  #s9diag h2 .note{font-size:11.5px;color:var(--dim);font-weight:400;margin-left:auto}

  #s9diag .top{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;gap:10px}
  #s9diag .brand{font-weight:800;font-size:17px;color:var(--green);letter-spacing:-.3px;white-space:nowrap}
  #s9diag .brand small{display:block;font-weight:600;color:var(--dim);font-size:10.5px;letter-spacing:2.5px}

  #s9diag .nav{display:flex;gap:8px;margin-bottom:18px}
  #s9diag .nav button{flex:1;padding:11px;font-size:14px;background:#fff;color:var(--dim);
    border:1.5px solid var(--line);border-radius:10px;font-weight:700}
  #s9diag .nav button.on{color:var(--green);border-color:var(--green);background:var(--green-bg)}

  #s9diag .card{background:#fff;border:1px solid var(--line);border-radius:14px;
    padding:16px;margin-bottom:12px;box-shadow:0 1px 3px rgba(20,45,32,.04)}
  #s9diag .card.dark{background:var(--green-d);border-color:var(--green-d);color:#EAF3EE}
  #s9diag .card.dark b.gold{color:var(--gold);font-family:var(--mono);font-size:22px;letter-spacing:1px}

  #s9diag button{font-family:inherit;border:0;border-radius:10px;cursor:pointer;font-weight:700}
  #s9diag .btn{width:100%;padding:13px;font-size:14.5px;background:#fff;color:var(--ink);
    border:1.5px solid var(--line)}
  #s9diag .btn:hover{border-color:#CBD5D1}
  #s9diag .btn.primary{background:var(--green);color:#fff;border-color:var(--green)}
  #s9diag .btn.primary:hover{background:#15583A}
  #s9diag .btn.gold{background:var(--green-d);color:var(--gold);border-color:var(--green-d)}
  #s9diag .btn.blue{background:var(--blue);color:#fff;border-color:var(--blue)}
  #s9diag .btn.ghost{background:transparent;color:var(--dim);border-color:transparent}
  #s9diag .btn:disabled{opacity:.5;cursor:wait}
  #s9diag .row{display:flex;gap:8px;flex-wrap:wrap}
  #s9diag .row>*{min-width:0}
  #s9diag .row .btn{flex:1 1 150px}
  #s9diag .row>*{flex:1}

  #s9diag input[type=text], #s9diag textarea{
    width:100%;background:#fff;border:1.5px solid var(--line);border-radius:10px;
    color:var(--ink);padding:11px 12px;font-size:14px;font-family:inherit}
  #s9diag input[type=text]:focus, #s9diag textarea:focus{outline:none;border-color:var(--green)}
  #s9diag textarea{min-height:86px;resize:vertical}
  #s9diag label{font-size:12.5px;color:#374151;font-weight:600;display:block;margin:10px 0 5px}
  #s9diag ::placeholder{color:#B4BCC4}

  #s9diag .shot{border:1.5px dashed #C9D4CE;border-radius:12px;padding:18px 10px;text-align:center;
    color:var(--dim);font-size:13px;cursor:pointer;background:var(--soft)}
  #s9diag .shot b{display:block;color:var(--ink);font-size:14px;margin-bottom:3px}
  #s9diag .shot.done{border-color:var(--green);background:var(--green-bg);color:var(--green)}
  #s9diag .shot.done b{color:var(--green)}

  /* 번호판 헤더 */
  #s9diag .plate{display:flex;align-items:stretch;border-radius:10px;overflow:hidden;
    border:1.5px solid #D7DDD9;box-shadow:0 2px 8px rgba(20,45,32,.08);margin-bottom:6px}
  #s9diag .plate .holo{background:#1E4FBB;color:#fff;font-size:9px;writing-mode:vertical-rl;
    display:flex;align-items:center;justify-content:center;padding:4px 5px;letter-spacing:1px}
  #s9diag .plate .num{flex:1;background:#FBFCFA;color:#111;font-weight:900;
    font-size:30px;text-align:center;padding:8px 6px;letter-spacing:2px;font-family:var(--mono)}
  #s9diag .vinline{font-family:var(--mono);font-size:12.5px;color:var(--dim);
    text-align:center;letter-spacing:1.5px;margin:4px 0 2px;word-break:break-all}
  #s9diag .meta{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-bottom:6px}
  #s9diag .meta span{font-size:11.5px;background:var(--soft);border:1px solid var(--line);
    border-radius:20px;padding:3px 11px;color:var(--dim)}

  /* DTC 칩 */
  #s9diag .dtc{display:inline-flex;align-items:center;gap:7px;background:var(--gold-bg);
    border:1px solid #EAD9AC;border-radius:8px;padding:6px 10px;margin:3px 4px 3px 0}
  #s9diag .dtc code{font-family:var(--mono);font-weight:800;color:#8A6414;font-size:13.5px}
  #s9diag .dtc i{font-style:normal;font-size:12px;color:#7A6A45}

  /* 타임라인 */
  #s9diag .tl{border-left:2px solid var(--line);margin-left:7px;padding-left:16px}
  #s9diag .ev{position:relative;margin-bottom:15px}
  #s9diag .ev::before{content:"";position:absolute;left:-21.5px;top:6px;width:9px;height:9px;
    border-radius:50%;background:#C9D2CC;border:2px solid #fff;box-shadow:0 0 0 1px var(--line)}
  #s9diag .ev.k-dtc::before{background:var(--gold)}
  #s9diag .ev.k-testplan::before{background:var(--blue)}
  #s9diag .ev.k-circuit::before{background:var(--green)}
  #s9diag .ev.k-guide::before{background:var(--violet)}
  #s9diag .ev.k-opinion::before{background:#0D9488}
  #s9diag .ev.k-repair::before{background:var(--gold)}
  #s9diag .ev.k-case_ref::before{background:var(--green-d)}
  #s9diag .ev .when{font-size:11px;color:#9AA3AB;font-family:var(--mono)}
  #s9diag .ev .who{font-size:11px;color:#374151;background:var(--soft);border:1px solid var(--line);
    border-radius:12px;padding:1px 8px;margin-left:5px;font-weight:600}
  #s9diag .ev .tag{font-size:11.5px;font-weight:800;margin-right:6px}
  #s9diag .k-dtc .tag{color:#8A6414} #s9diag .k-testplan .tag{color:var(--blue)}
  #s9diag .k-circuit .tag{color:var(--green)} #s9diag .k-note .tag{color:var(--dim)}
  #s9diag .k-guide .tag{color:var(--violet)} #s9diag .k-case_ref .tag{color:var(--green-d)}
  #s9diag .k-opinion .tag{color:#0D9488} #s9diag .k-repair .tag{color:#8A6414}
  #s9diag .ev.k-guide{background:var(--violet-bg);border:1px solid #DCCEF5;
    border-radius:10px;padding:9px 11px;margin-left:-4px}
  #s9diag .ev .body{font-size:13.5px;white-space:pre-wrap;word-break:break-word;margin-top:2px;color:#374151}
  #s9diag .ev img{max-width:100%;border-radius:10px;border:1px solid var(--line);margin-top:6px}
  #s9diag .ev .caselink{color:var(--green);text-decoration:underline;cursor:pointer;font-size:13.5px;font-weight:600}
  #s9diag .hint{font-size:12.5px;color:var(--dim);margin-top:6px}

  /* 목록 */
  #s9diag .sess{display:flex;justify-content:space-between;align-items:center;
    padding:12px 4px;border-bottom:1px solid var(--line);cursor:pointer;gap:8px}
  #s9diag .sess:hover{background:var(--soft)}
  #s9diag .sess:last-child{border:0}
  #s9diag .sess .p{font-family:var(--mono);font-weight:800;color:#153D2B}
  #s9diag .sess .s{font-size:12px;color:var(--dim)}
  #s9diag .badge{font-size:11px;border-radius:20px;padding:3px 10px;font-weight:800;white-space:nowrap}
  #s9diag .badge.open{background:var(--gold-bg);color:#8A6414}
  #s9diag .badge.review{background:var(--blue-bg);color:var(--blue)}
  #s9diag .badge.done{background:var(--green-bg);color:var(--green)}

  #s9diag .chips{display:flex;gap:6px;margin-bottom:10px;flex-wrap:wrap}
  #s9diag .chips button{font-size:12.5px;padding:6px 14px;border-radius:20px;
    background:#fff;border:1.5px solid var(--line);color:var(--dim);font-weight:700}
  #s9diag .chips button.on{color:#fff;border-color:var(--green);background:var(--green)}

  /* 사례 요약 */
  #s9diag .summary b{color:var(--green);font-size:12px;display:block;margin:12px 0 2px;
    letter-spacing:1px;text-transform:uppercase}
  #s9diag .summary b:first-of-type{margin-top:0}
  #s9diag .tags span{font-size:11.5px;background:var(--green-bg);border:1px solid #CFE3D8;
    color:var(--green);border-radius:20px;padding:3px 11px;margin:2px 4px 2px 0;display:inline-block;font-weight:600}

  #s9diag .dtc.later{background:#EAF1FE;border-color:#BFD5F7}
  #s9diag .dtc.later code{color:#2563EB}
  #s9diag .dtc.later i{color:#4A6A9B}
  #s9diag .ovl{position:fixed;inset:0;background:rgba(15,25,20,.5);z-index:9000;
    display:flex;align-items:flex-end;justify-content:center}
  #s9diag .sheet{background:#fff;border-radius:18px 18px 0 0;width:100%;max-width:560px;
    max-height:82vh;overflow:auto;padding:18px 16px 22px;box-shadow:0 -6px 24px rgba(0,0,0,.25)}
  #s9diag .sheet h3{margin:0 0 10px;font-size:15px;color:#153D2B}
  #s9diag .sheet img.prev{width:100%;max-height:40vh;object-fit:contain;
    border:1px solid var(--line);border-radius:10px;background:var(--soft)}
  #s9diag .drow{display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--line)}
  #s9diag .drow:last-child{border:0}
  #s9diag .drow .cd{font-family:var(--mono);font-weight:800;font-size:13.5px;color:#8A6414;flex:0 0 66px}
  #s9diag .drow .ds{flex:1;font-size:12px;color:#374151;line-height:1.35}
  #s9diag .drow input.cd-in{flex:0 0 82px;font-family:var(--mono);font-weight:800;
    color:#8A6414;font-size:13px;padding:7px 8px}
  #s9diag .drow input.ds-in{flex:1;font-size:12.5px;padding:7px 8px;min-width:0}
  #s9diag .seg{display:flex;flex:0 0 auto;border:1.5px solid var(--line);border-radius:9px;overflow:hidden}
  #s9diag .seg button{font-size:11.5px;padding:7px 9px;background:#fff;color:var(--dim);
    border:0;border-radius:0;font-weight:700}
  #s9diag .seg button.on-main{background:var(--gold-bg);color:#8A6414}
  #s9diag .seg button.on-later{background:var(--blue-bg);color:var(--blue)}
  #s9diag .seg button.on-skip{background:#F3F4F6;color:#9CA3AF;text-decoration:line-through}
  #s9diag .cimgs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:4px}
  #s9diag .cimgs figure{margin:0;border:1px solid var(--line);border-radius:10px;padding:5px}
  #s9diag .cimgs img{width:100%;height:130px;object-fit:cover;border-radius:7px;display:block}
  #s9diag .cimgs figcaption{font-size:12px;font-weight:700;color:#153D2B;margin-top:4px}
  #s9diag .eimg{display:flex;gap:8px;align-items:center;margin-bottom:8px}
  #s9diag .eimg img{width:64px;height:64px;object-fit:cover;border-radius:8px;
    border:1px solid var(--line);flex:0 0 64px}
  #s9diag .eimg input{flex:1}
  #rptRoot .rp-ph img, #rptRoot .rp-ev img, #s9diag .cimgs img, #s9diag .ev img{cursor:zoom-in}
  /* 게시판 글 모달 — 아임웹 컨테이너 transform 영향 회피: body 직속 + 전용 스타일 */
  #boardModal{position:fixed;inset:0;background:rgba(15,25,20,.55);z-index:2147483000;
    display:none;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;
    font-family:Pretendard,-apple-system,sans-serif;line-height:1.6}
  #boardModal *{box-sizing:border-box}
  #boardModal .bm-sheet{background:#fff;border-radius:16px;width:100%;max-width:560px;
    max-height:88vh;overflow:auto;padding:18px 16px 20px;
    box-shadow:0 10px 32px rgba(0,0,0,.3);color:#1F2937;font-size:14px}
  #boardModal h3{margin:0 0 6px;font-size:15px;color:#153D2B;font-weight:800}
  #boardModal label{font-size:12.5px;color:#374151;font-weight:600;display:block;margin:10px 0 5px}
  #boardModal input[type=text],#boardModal textarea{width:100%;background:#fff;
    border:1.5px solid #E5E7EB;border-radius:10px;color:#1F2937;padding:11px 12px;
    font-size:14px;font-family:inherit}
  #boardModal textarea{min-height:200px;resize:vertical;font-size:13px}
  #boardModal .bm-btn{width:100%;padding:12px;font-size:14px;font-weight:700;cursor:pointer;
    border:1.5px solid #E5E7EB;border-radius:10px;background:#fff;color:#1F2937;
    font-family:inherit;margin-top:8px}
  #boardModal .bm-btn.gold{background:#123B2A;color:#E8B54D;border-color:#123B2A}
  #boardModal .bm-btn.primary{background:#1B6B47;color:#fff;border-color:#1B6B47}
  #boardModal .bm-btn.ghost{background:transparent;border-color:transparent;color:#6B7280}
  #boardModal .bm-row{display:flex;gap:8px}
  #boardModal .bm-row .bm-btn{flex:1}
  #boardModal .bm-hint{font-size:12px;color:#6B7280;margin-top:8px}

  /* 고질병(알려진 문제) 등록 */
  #s9diag .ki-box{margin-top:12px;border:1.5px solid #CFE3D8;border-radius:12px;padding:12px;background:var(--green-bg)}
  #s9diag .ki-sel{width:100%;padding:11px 12px;border:1.5px solid var(--line);border-radius:10px;font-size:14px;font-family:inherit;background:#fff;color:var(--ink)}
  #s9diag .toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);
    background:var(--green-d);color:#fff;padding:11px 20px;border-radius:24px;font-size:13px;
    opacity:0;transition:.25s;pointer-events:none;z-index:9999;box-shadow:0 4px 14px rgba(0,0,0,.2)}
  #s9diag .toast.on{opacity:.97}
  #s9diag .spin{display:inline-block;width:14px;height:14px;border:2px solid #ffffff44;
    border-top-color:#fff;border-radius:50%;animation:s9r .7s linear infinite;vertical-align:-2px;margin-right:6px}
  @keyframes s9r{to{transform:rotate(360deg)}}

  /* ── 인쇄 전용 보고서 (화면에서는 숨김) ── */
  #rptRoot{display:none;background:#fff;color:#1F2937;font-size:10.5pt;line-height:1.6;
    font-family:Pretendard,-apple-system,sans-serif;
    --green:#1B6B47; --green-d:#123B2A; --green-bg:#EDF5F0;
    --gold:#E8B54D; --gold-bg:#FBF3E1; --blue:#2563EB; --blue-bg:#EAF1FE;
    --violet:#6D28D9; --violet-bg:#F1EBFC; --line:#E5E7EB;
    --mono:"SF Mono","Consolas","Roboto Mono",monospace}
  #rptRoot h2{font-size:12pt;font-weight:800;color:#153D2B;border-left:4px solid var(--green);
    padding-left:8px;margin:16px 0 7px;display:flex;gap:8px;align-items:center;break-after:avoid}
  #rptRoot h2 span{font-family:var(--mono);font-size:9pt;color:var(--green);background:var(--green-bg);
    border:1pt solid var(--green);border-radius:4px;padding:1px 6px}
  #rptRoot h3{font-size:10.5pt;color:#153D2B;margin:10px 0 5px}
  #rptRoot .rp-band{background:var(--green-d);border:2.5pt solid var(--green-d);border-radius:12px;
    padding:15px 18px;display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
  #rptRoot .rp-eye{color:var(--gold);font-size:7.5pt;letter-spacing:3px;font-weight:700;margin-bottom:2px}
  #rptRoot .rp-tit{font-size:15pt;font-weight:800;color:var(--gold)}
  #rptRoot .rp-doc{text-align:right}
  #rptRoot .rp-doc b{display:block;font-size:13.5pt;color:var(--gold)}
  #rptRoot .rp-doc span{font-size:8.5pt;color:#9AA3AB}
  #rptRoot .rp-plate{display:flex;border:1.5pt solid #C9D2CC;border-radius:6px;overflow:hidden;width:70mm;margin:4px auto}
  #rptRoot .rp-plate .h{background:#1E4FBB;color:#fff;font-size:6pt;writing-mode:vertical-rl;
    display:flex;align-items:center;padding:2px 3px}
  #rptRoot .rp-plate .n{flex:1;text-align:center;font-weight:900;font-size:20pt;letter-spacing:2px;
    font-family:var(--mono);padding:3px;background:#FBFCFA;color:#111}
  #rptRoot .rp-vin{text-align:center;font-family:var(--mono);font-size:9pt;color:#6B7280;
    letter-spacing:1px;margin-bottom:10px}
  #rptRoot .rp-cust{display:flex;gap:8px;background:var(--green-bg);border:1.8pt solid var(--green);
    border-radius:12px;padding:12px 15px;margin:10px 0 6px;break-inside:avoid}
  #rptRoot .rp-cq{font-size:26pt;color:var(--green);font-weight:900;line-height:1;font-family:Georgia,serif}
  #rptRoot .rp-cl{font-size:8pt;letter-spacing:2px;color:var(--green);font-weight:800}
  #rptRoot .rp-ct{font-size:13pt;font-weight:800;color:#153D2B;margin:2px 0}
  #rptRoot .rp-cc{font-size:9pt;color:#6B7280}
  #rptRoot .rp-sub{font-size:9.5pt;font-weight:800;color:#8A6414;margin:8px 0 4px}
  #rptRoot .rp-sub.bl{color:var(--blue)}
  #rptRoot .rp-note{font-size:8.5pt;color:#6B7280;margin-bottom:4px}
  #rptRoot table{width:100%;border-collapse:collapse;font-size:9.5pt}
  #rptRoot .rp-info th{width:28mm;text-align:left;background:#F4F7F5;color:var(--green);font-size:8.5pt;
    padding:5px 8px;border:1px solid #E2E8E4;vertical-align:top}
  #rptRoot .rp-info td{padding:5px 8px;border:1px solid #E2E8E4}
  #rptRoot .rp-list th{background:var(--green-bg);color:var(--green);font-size:8.5pt;font-weight:800;
    padding:5px 8px;text-align:left;border:1.2pt solid var(--green)}
  #rptRoot .rp-list.bl th{background:var(--blue-bg);color:var(--blue);border-color:var(--blue)}
  #rptRoot .rp-list td{padding:5px 8px;border:1px solid #C9D5CE;vertical-align:middle}
  #rptRoot .rp-list.bl td{border-color:#BFD5F7}
  #rptRoot .rp-mono{font-family:var(--mono);font-weight:700;color:#8A6414}
  #rptRoot .rp-code{display:inline-block;font-family:var(--mono);font-weight:800;font-size:9.5pt;
    color:#8A6414;background:var(--gold-bg);border:1.2pt solid var(--gold);border-radius:5px;padding:2px 8px}
  #rptRoot .rp-code.bl{color:var(--blue);background:var(--blue-bg);border-color:var(--blue)}
  #rptRoot .rp-grid{display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin-top:4px}
  #rptRoot .rp-ph{break-inside:avoid;border:1px solid var(--line);border-radius:8px;padding:5px}
  #rptRoot .rp-ph img{width:100%;height:52mm;object-fit:cover;border-radius:6px;display:block}
  #rptRoot .rp-cap{font-weight:800;font-size:9.5pt;color:#153D2B;margin-top:4px}
  #rptRoot .rp-tm{font-size:7.5pt;color:#9AA3AB;font-family:var(--mono)}
  #rptRoot .rp-tl{font-size:10pt;padding:2px 0}
  #rptRoot .rp-op{background:var(--green-bg);border:1pt solid #CFE3D8;border-left:3.5pt solid var(--green);
    border-radius:0 8px 8px 0;padding:9px 12px;margin-bottom:6px;white-space:pre-wrap;font-size:10pt;break-inside:avoid}
  #rptRoot .rp-ev{border:1px solid var(--line);border-radius:6px;padding:7px 9px;margin-bottom:7px;break-inside:avoid}
  #rptRoot .rp-evh{display:flex;gap:8px;align-items:center;margin-bottom:3px}
  #rptRoot .rp-k{font-size:8pt;font-weight:800;border-radius:10px;padding:1px 8px;border:1pt solid currentColor}
  #rptRoot .rp-k.dtc{color:#8A6414;background:var(--gold-bg)} #rptRoot .rp-k.testplan{color:var(--blue);background:var(--blue-bg)}
  #rptRoot .rp-k.circuit{color:var(--green);background:var(--green-bg)} #rptRoot .rp-k.guide{color:var(--violet);background:var(--violet-bg)}
  #rptRoot .rp-k.note{color:#6B7280;background:#F3F4F6} #rptRoot .rp-k.case_ref{color:var(--green-d);background:var(--gold-bg)}
  #rptRoot .rp-k.opinion{color:#0D9488;background:#E6F5F3} #rptRoot .rp-k.repair{color:#8A6414;background:var(--gold-bg)}
  #rptRoot .rp-w{font-size:8.5pt;font-weight:700} #rptRoot .rp-t{font-size:8pt;color:#9AA3AB;font-family:var(--mono)}
  #rptRoot .rp-txt{white-space:pre-wrap;font-size:9.5pt}
  #rptRoot .rp-chips{display:flex;flex-wrap:wrap;gap:3px}
  #rptRoot .rp-chip{font-size:8.5pt;background:var(--gold-bg);border:1pt solid #EAD9AC;border-radius:4px;padding:2px 6px}
  #rptRoot .rp-chip b{font-family:var(--mono);color:#8A6414}
  #rptRoot .rp-chip.cl{background:var(--blue-bg);border-color:#BFD5F7}
  #rptRoot .rp-chip.cl b{color:var(--blue)}
  #rptRoot .rp-ev img{display:block;max-width:75mm;max-height:55mm;object-fit:contain;
    border:1px solid var(--line);border-radius:4px;margin-top:5px}
  #rptRoot .rp-sum{background:var(--green-bg);border-radius:6px;padding:9px 11px;white-space:pre-wrap;font-size:10pt;margin-bottom:8px}
  #rptRoot .rp-pit{background:#FEF6EC;border:1px solid #F3D9B4;border-radius:6px;
    padding:7px 10px;color:#B4540A;font-weight:700;font-size:9.5pt;margin-top:8px}
  #rptRoot .rp-foot{margin-top:16px;border-top:1.5pt solid var(--green);padding-top:6px;
    display:flex;justify-content:space-between;font-size:8pt;color:#6B7280}
  #rptRoot.view{display:block;max-width:760px;margin:0 auto;padding:18px 14px 60px}
  #rptRoot .rp-actions{display:flex;justify-content:flex-end;margin-bottom:10px}
  #rptRoot .rp-actions button{background:var(--green);color:#fff;border:0;border-radius:10px;
    padding:11px 18px;font-weight:700;font-family:inherit;cursor:pointer;font-size:14px}
  @media print{
    @page{size:A4;margin:12mm}
    #rptRoot .rp-actions{display:none!important}
    html,body{margin:0!important;padding:0!important}
    body.s9printing > *:not(#rptRoot){display:none!important}
    body.s9printing #rptRoot{display:block!important;position:static;width:100%}
    #rptRoot, #rptRoot *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
    #rptRoot h2, #rptRoot h3{break-inside:avoid;page-break-inside:avoid;
      break-after:avoid-page;page-break-after:avoid}
    #rptRoot tr{break-inside:avoid;page-break-inside:avoid}
    #rptRoot .rp-band, #rptRoot .rp-cust, #rptRoot .rp-op,
    #rptRoot .rp-ph, #rptRoot .rp-ev, #rptRoot .rp-pit, #rptRoot .rp-sum{
      break-inside:avoid;page-break-inside:avoid}
    #rptRoot .rp-sub, #rptRoot .rp-note{break-after:avoid-page;page-break-after:avoid}
  }

  /* ── [v17] S9 로그인 · 역할 · 검수 ── */
  #s9diag.s9-gated > :not(#s9-diag-page):not(.toast){display:none !important}
  #s9diag #s9who{font-size:12.5px;color:#374151;background:var(--soft);border:1px solid var(--line);
    border-radius:10px;padding:8px 12px;margin-bottom:12px}
  #s9diag .s9g-line{display:flex;gap:6px 12px;align-items:center;justify-content:space-between;flex-wrap:wrap}
  #s9diag .s9g-sub{margin-top:4px;color:var(--dim)}
  #s9diag .s9g-warn{color:#B4540A;font-weight:700}
  #s9diag .s9g-tag{display:inline-block;font-size:11px;font-weight:800;border-radius:20px;padding:1px 9px;
    background:var(--green-bg);color:var(--green);white-space:nowrap}
  #s9diag button.s9g-lk{background:none;border:0;border-radius:0;padding:2px 0;font-size:12.5px;font-weight:700;
    color:var(--green);text-decoration:underline;cursor:pointer;white-space:nowrap}
  #s9diag .s9g-t{display:block;font-size:16px;color:#153D2B;margin-bottom:2px}
  #s9diag .s9g input[type=email], #s9diag .s9g input[type=password]{width:100%;background:#fff;
    border:1.5px solid var(--line);border-radius:10px;color:var(--ink);padding:11px 12px;font-size:14px;font-family:inherit}
  #s9diag .s9g input:focus{outline:none;border-color:var(--green)}
  #s9diag .s9g-er{font-size:12.5px;color:var(--bad);font-weight:700;margin-top:8px}
  #s9diag .s9g-er:empty{display:none}
  #s9diag a.s9g-a{display:block;text-decoration:none;text-align:center;border-radius:10px;font-weight:700}
  #s9diag .s9g-h{display:flex;gap:6px 12px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-bottom:4px}
  #s9diag .s9g-h b{font-size:14.5px;color:#153D2B}
  #s9diag .s9g-h span{font-size:12px;color:var(--dim)}
  #s9diag .s9g-reason{margin-top:8px;padding:9px 12px;border:1px solid #F3C7C1;border-radius:10px;
    background:#FDF3F1;font-size:13px;color:#8F2A1F;white-space:pre-wrap}
  #s9diag .s9g-reason b{display:block;font-size:11.5px;margin-bottom:2px}
  #s9diag .s9g-priv{margin:-8px 0 14px}
  #s9diag .badge.rv-wait{background:var(--gold-bg);color:#8A6414}
  #s9diag .badge.rv-rejected{background:#FDF3F1;color:#B42318}
  #s9diag .badge.rv-registered, #s9diag .badge.rv-published{background:var(--blue-bg);color:var(--blue)}
  #s9diag .badge.rv-selling{background:var(--green-bg);color:var(--green)}
  #s9diag .badge.rv-internal{background:var(--soft);color:var(--dim)}
  /* 이용권 회원에게는 가린다: 고질병 등록 · 게시판 글 · 고객 공유 링크 · S9 이름이 찍힌 보고서 */
  #s9diag.s9-member .ki-box, #s9diag.s9-member button[onclick*="shareCase"],
  #s9diag.s9-member button[onclick*="boardFromSaved"], #s9diag.s9-member button[onclick*="printReport"]{display:none !important}
`;
  var st = document.createElement("style"); st.setAttribute("data-s9-diag-start", ""); st.textContent = CSS;
  document.head.appendChild(st);

  /* ───────────── 화면 (원본 마크업) ───────────── */
  var HTML = `
<div id="s9diag">


<div class="top">
  <div class="brand">에스나인 정비 연구소<small>VEHICLE DIAGNOSTIC</small></div>
  <input type="text" id="myName" placeholder="내 이름" style="width:96px;font-size:13px" class="no-print">
</div>
<div class="nav no-print">
  <button id="nav-home" class="on" onclick="S9.home()">진단 목록</button>
  <button id="nav-search" onclick="S9.gotoSearch(false)">사례 검색</button>
</div>


<div id="v-home">
  <div class="eyebrow">LIVE DIAGNOSTIC — 진단 현황</div>
  <div class="h1">차량 진단</div>
  <div class="sub">진단 시작과 동시에 기록이 쌓이고, 완료하면 자동으로 고장사례가 됩니다.</div>
  <button class="btn primary" onclick="S9.show('v-new')">＋ 새 차량 진단 시작</button>
  <div class="chips" style="margin-top:16px">
    <button class="on" data-f="">전체</button>
    <button data-f="open">진단중</button>
    <button data-f="review">자문요청</button>
    <button data-f="done">완료</button>
  </div>
  <div class="card" id="sessList"><div class="hint">불러오는 중…</div></div>
</div>


<div id="v-new" style="display:none">
  <div class="eyebrow">NEW SESSION — 차량 등록</div>
  <div class="h1">사진으로 차량 등록</div>
  <div class="sub">번호판과 차대번호 스티커를 찍으면 AI가 차량정보를 자동 입력합니다.</div>

  <h2><span class="no">01</span>차량 사진 촬영</h2>
  <div class="row">
    <div class="shot" id="shotPlate" onclick="filePlate.click()"><b>① 번호판</b>후면 번호판 촬영</div>
    <div class="shot" id="shotVin" onclick="fileVin.click()"><b>② 차대번호 스티커</b>운전석 도어 옆</div>
  </div>
  <div class="row" style="margin-top:8px">
    <button class="btn" style="padding:9px;font-size:12.5px" onclick="filePlateG.click()">🖼 번호판 — 저장된 사진</button>
    <button class="btn" style="padding:9px;font-size:12.5px" onclick="fileVinG.click()">🖼 차대번호 — 저장된 사진</button>
  </div>
  <input type="file" id="filePlate" accept="image/*" capture="environment" style="display:none">
  <input type="file" id="fileVin"  accept="image/*" capture="environment" style="display:none">
  <input type="file" id="filePlateG" accept="image/*" style="display:none">
  <input type="file" id="fileVinG"  accept="image/*" style="display:none">
  <button class="btn" id="btnRecog" style="margin-top:10px" onclick="S9.recognize()">AI 인식 실행</button>

  <h2><span class="no">02</span>차량 정보 확인<span class="note">인식 결과를 확인·수정하세요</span></h2>
  <div class="card">
    <label>차량번호 *</label><input type="text" id="f_plate" placeholder="예) 123가4567">
    <label>차대번호 (VIN)</label><input type="text" id="f_vin" style="font-family:var(--mono)" maxlength="17" placeholder="예) WVGZZZ5N8PM000526">
    <div class="row">
      <div><label>차명</label><input type="text" id="f_model" placeholder="예) Tiguan Allspace"></div>
      <div><label>최초 제작자</label><input type="text" id="f_maker" placeholder="예) Volkswagen AG"></div>
    </div>
    <div class="row">
      <div><label>제작년월</label><input type="text" id="f_made" placeholder="예) 2022.09"></div>
      <div><label>원동기</label><input type="text" id="f_engine" placeholder="예) N46T"></div>
    </div>
    <label>고객 표현 그대로 *</label><textarea id="f_symptom" placeholder='예) "시동 걸면 차가 떨려요, 계기판에 경고등"'></textarea>
    <label>발생 조건 <span style="font-weight:400;color:var(--dim)">— 해당하는 것 모두 선택</span></label>
    <div class="chips" id="occChips">
      <button type="button" data-v="냉간">냉간</button>
      <button type="button" data-v="열간">열간</button>
      <button type="button" data-v="상시">상시</button>
      <button type="button" data-v="간헐적">간헐적</button>
      <button type="button" data-v="재현 가능">재현 가능</button>
    </div>
    <div class="row">
      <div><label>진단 장비</label><input type="text" id="f_tool" placeholder="예) ISTA, ODIS, XENTRY"></div>
      <div><label>진단 조건</label><input type="text" id="f_dcond" placeholder="예) 냉간 시동 후 재현"></div>
    </div>
    <button class="btn primary" style="margin-top:12px" id="btnStart" onclick="S9.createSession()">진단 시작</button>
  </div>
</div>


<div id="v-sess" style="display:none">
  <div class="plate"><div class="holo">S9 LAB</div><div class="num" id="h_plate">—</div></div>
  <div class="vinline" id="h_vin"></div>
  <div class="meta" id="h_meta"></div>
  <div style="text-align:center;margin:4px 0 10px"><span class="badge open" id="h_status">진단중</span></div>
  <div class="card" id="h_symptom" style="font-size:13.5px"></div>
  <div class="card" id="laterBox" style="display:none;border-color:#BFD5F7;background:#FBFDFF">
    <b style="color:var(--blue);font-size:12px;letter-spacing:1px">추후 수리 포인트</b>
    <div style="font-size:11.5px;color:var(--dim);margin:2px 0 6px">이번 증상과 별개 — 고객 안내·다음 입고 시 점검</div>
    <div id="laterList"></div>
  </div>

  <div class="no-print" id="workArea">
    <h2><span class="no">01</span>고장코드 등록</h2>
    <div class="card">
      <div class="row">
        <button class="btn" onclick="fileDtc.click()">📷 진단기 화면 촬영</button>
        <button class="btn" onclick="fileDtcG.click()">🖼 저장된 사진 업로드</button>
      </div>
      <input type="file" id="fileDtc" accept="image/*" capture="environment" style="display:none">
      <input type="file" id="fileDtcG" accept="image/*" style="display:none">
      <label>또는 고장코드 붙여넣기 <span style="font-weight:400;color:var(--dim)">— 텍스트 또는 진단기 캡처 이미지(Ctrl+V) 모두 가능, 이미지는 AI가 코드를 자동 인식합니다</span></label>
      <textarea id="in_dtc" placeholder="P0301 1번 실린더 실화 감지&#10;P0171 시스템 희박 (Bank 1)"></textarea>
      <button class="btn primary" style="margin-top:8px" onclick="S9.addDtcText()">코드 등록</button>
      <div id="codePanel" style="display:none;margin-top:12px;border-top:1px dashed var(--line);padding-top:10px">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <b style="font-size:12.5px;color:#153D2B">등록된 고장코드 <span id="codeCnt" style="color:var(--dim);font-weight:600"></span></b>
          <button class="btn" style="width:auto;padding:7px 12px;font-size:12.5px" onclick="S9.openCodeEdit()">분류·수정</button>
        </div>
        <div id="codeChips" style="margin-top:6px"></div>
      </div>
    </div>

    <h2><span class="no">02</span>1차 테스트플랜 점검 결과 브리핑</h2>
    <div class="card">
      <div class="row">
        <button class="btn" onclick="fileTest.click()">📷 점검·차량상태 사진 촬영</button>
        <button class="btn" onclick="fileTestG.click()">🖼 저장된 사진 업로드</button>
      </div>
      <input type="file" id="fileTest" accept="image/*" capture="environment" style="display:none">
      <input type="file" id="fileTestG" accept="image/*" style="display:none">
      <label>점검 내용·결과 붙여넣기 (텍스트/캡처 이미지 Ctrl+V)</label>
      <textarea id="in_test" placeholder="예) 1차 점검한 사항 모두 기록&#10;스모그 시험 → 인터쿨러라인 누설 확인&#10;DPF 후단 내시경 → PM 검댕 없음"></textarea>
      <button class="btn primary" style="margin-top:8px" onclick="S9.addEntryFromBox('testplan','in_test')">점검 기록</button>
      <div id="tpPanel" style="display:none;margin-top:12px;border-top:1px dashed var(--line);padding-top:10px">
        <b style="font-size:12.5px;color:#153D2B">1차 점검 기록 <span id="tpCnt" style="color:var(--dim);font-weight:600"></span></b>
        <div id="tpList" style="margin-top:6px"></div>
      </div>
      <label>1차 점검자 소견</label>
      <textarea id="in_op1" style="min-height:60px" placeholder="예) 흡기 누설이 주원인으로 추정, DPF 오염은 부수 증상으로 판단 — 2차 확인 필요"></textarea>
      <button class="btn" style="margin-top:8px" onclick="S9.addEntryFromBox('opinion','in_op1')">소견 기록</button>
    </div>

    <div class="hint" style="margin-top:14px">자문 요청은 필수가 아닙니다 — 방향 제시가 필요할 때만 사용하세요. 요청 시 관리자에게 알림이 전송됩니다.</div>
    <div class="row" style="margin-top:6px">
      <button class="btn blue" id="btnReview" onclick="S9.requestReview()">자문 요청 (필요 시)</button>
      <button class="btn" onclick="S9.gotoSearch(true)">유사사례 찾아 첨부</button>
    </div>
    <button class="btn" style="margin-top:8px" onclick="S9.printReport('p1')">📄 1차 보고서 작성 / PDF</button>

    <h2><span class="no">03</span>자문 · 방향 제시<span class="note">다른 정비사가 작성</span></h2>
    <div class="card" style="border-color:#DCCEF5;background:#FDFCFF">
      <label>점검트리·의견 작성 / 회로도 캡처 붙여넣기(Ctrl+V)</label>
      <textarea id="in_guide" placeholder="예) 점검트리:&#10;1. 코일 상호 교환 후 실화 이동 확인&#10;2. 이동 없으면 압축압력 → 4번 저하 시 누설시험&#10;3. 밸브/피스톤 구분"></textarea>
      <button class="btn" style="margin-top:8px" onclick="S9.addEntryFromBox('guide','in_guide')">방향 제시 기록</button>
    </div>

    <button class="btn gold" id="btnPhase2" style="margin-top:14px" onclick="S9.openPhase2()">2차 점검 진행하기</button>

    <div id="phase2Card" style="display:none">
      <h2><span class="no">04</span>2차 점검 · 고장수리 결과</h2>
      <div class="card">
        <div class="row">
          <button class="btn" onclick="filePh2.click()">📷 수리·검증 사진 촬영</button>
          <button class="btn" onclick="filePh2G.click()">🖼 저장된 사진 업로드</button>
        </div>
        <input type="file" id="filePh2" accept="image/*" capture="environment" style="display:none">
        <input type="file" id="filePh2G" accept="image/*" style="display:none">
        <label>2차 점검·수리 내용 (텍스트/캡처 이미지 Ctrl+V)</label>
        <textarea id="in_ph2" placeholder="예) 인터쿨러 호스 교환 후 스모그 재시험 → 누설 없음&#10;DPF 강제재생 완료, 배압 정상 확인"></textarea>
        <button class="btn primary" style="margin-top:8px" onclick="S9.addEntryFromBox('repair','in_ph2')">수리 결과 기록</button>
      </div>

      <h2><span class="no">05</span>수리 내용 · 품번 · 학습/코딩</h2>
      <div class="card">
        <label>교환 부품 &amp; 품번 <span style="font-weight:400;color:var(--dim)">— 품번은 띄어쓰기 포함 표준 표기</span></label>
        <div id="partsBox"></div>
        <button type="button" class="btn" style="margin-top:6px" onclick="S9.addPartRow()">＋ 부품 추가</button>
        <label>수리 내용</label><textarea id="c_action" style="min-height:60px" placeholder="예) 편심축·센서 교환, 가스켓 신품"></textarea>
        <div class="row">
          <div><label>학습값 초기화</label><input type="text" id="c_learn" placeholder="예) 밸브트로닉 리미트 학습 필수"></div>
          <div><label>코딩 / 프로그래밍</label>
            <select id="c_coding" style="width:100%;padding:11px 12px;border:1.5px solid var(--line);border-radius:10px;font-size:14px;font-family:inherit;background:#fff;color:var(--ink)">
              <option value="불필요">불필요</option><option value="필요">필요</option>
            </select></div>
        </div>
        <label>최종 결과 *</label><input type="text" id="c_result" placeholder="예) 부조 해소, 시운전 30km 재발 없음">
      </div>

      <button class="btn gold" id="btnDone" onclick="S9.openCloseForm()">사례 작성 — AI 초안 적용</button>
    </div>
    <div id="closeCard" style="display:none">
      <h2><span class="no">A</span>최종 원인<span class="note">AI가 전체 기록을 읽고 작성한 초안 — 확인 후 수정</span></h2>
      <div class="card">
        <label>사례 제목 *</label><input type="text" id="c_title" placeholder="예) BMW E90 320i 엔진부조 - 밸브트로닉 편심축 불량">
        <label>최종 원인 (한 문장) *</label><input type="text" id="c_cause" placeholder="예) 편심축 마모로 밸브 리프트 편차 발생 > 1번 실린더 실화">
        <label>판단 근거 — 왜 그렇게 판단했는지</label><textarea id="c_basis" style="min-height:60px" placeholder="예) 편심축 센서 학습값 한계 초과 + 분해 시 캠면 마모 육안 확인"></textarea>
      </div>

      <h2><span class="no">C</span>핵심 요약 &amp; 검색 키워드</h2>
      <div class="card">
        <label>3줄 요약 *</label><textarea id="c_sum3" placeholder="예)&#10;E90 320i 냉간 부조 + 2773 실화 코드&#10;코일·플러그 정상 > 밸브트로닉 편심축 마모가 원인&#10;편심축 교환 후 리미트 학습 필수, 재발 없음"></textarea>
        <label>오진 방지 포인트 — 한 줄</label><input type="text" id="c_pitfall" placeholder="예) 실화 코드만 보고 코일·플러그부터 교환하지 말 것">
        <label>검색 키워드 * <span style="font-weight:400;color:var(--dim)">— 현장 용어 포함, 쉼표로 구분</span></label>
        <input type="text" id="c_keywords" placeholder="예) 엔진부조, 떨림, 실화, 미스파이어, 편심축">
      <div class="ki-box">
        <label style="display:flex;align-items:center;gap:8px;margin:0;cursor:pointer;font-size:13.5px">
          <input type="checkbox" id="c_ki" onchange="S9.kiToggle('c')" style="width:18px;height:18px;accent-color:#1B6B47;margin:0">
          <b>이 세대의 알려진 문제(고질병)로 등록</b>
        </label>
        <div id="c_kiBox" style="display:none;margin-top:10px">
          <label>차종</label>
          <select class="ki-sel" id="c_kiSeries" onchange="S9.kiFillGens('c')"></select>
          <label>세대</label>
          <select class="ki-sel" id="c_kiGen"></select>
          <label>수준</label>
          <select class="ki-sel" id="c_kiLevel">
            <option value="예방">예방</option><option value="주의" selected>주의</option><option value="고장">고장</option>
          </select>
          <div class="hint" style="margin-top:8px">저장하면 초안이 만들어집니다. 제원 페이지에는 검토 후 게시할 때 표시됩니다.</div>
          <div class="hint">이미 초안이 만들어진 사례는 체크를 꺼도 초안이 지워지지 않습니다(관리자가 Supabase에서 정리).</div>
        </div>
      </div>
        <div class="row" style="margin-top:12px">
          <button class="btn ghost" onclick="document.getElementById('closeCard').style.display='none'">취소</button>
          <button class="btn gold" id="btnSaveCase" onclick="S9.saveCase()">사례 저장 · 정비 완료</button>
        </div>
      </div>
    </div>

  </div>

  <h2><span class="no">06</span>진단 기록</h2>
  <div class="card"><div class="tl" id="timeline"><div class="hint">기록이 없습니다.</div></div></div>

  <div class="no-print">
    <div id="doneCard" class="card" style="display:none;border-color:var(--green);background:var(--green-bg)">
      <b style="color:var(--green);font-size:15px">✅ 고장사례가 저장되었습니다</b>
      <div class="hint" style="margin:4px 0 12px">사례 검색에 등록되었습니다. 고객 전달용 문서를 바로 만들 수 있습니다.</div>
      <div class="row">
        <button class="btn primary" onclick="S9.printReport()">📄 최종 보고서 PDF · 인쇄</button>
        <button class="btn gold" onclick="S9.shareCase()">📤 카카오톡 · 공유하기</button>
      </div>
      <button class="btn" style="margin-top:8px" onclick="S9.boardFromSaved()">📝 게시판 글 만들기 — 검색 노출용</button>
    </div>
    <button class="btn ghost" onclick="S9.printReport()">보고서 인쇄 / PDF</button>
  </div>
</div>


<div id="v-search" style="display:none">
  <div class="eyebrow">CASE ARCHIVE — 고장사례</div>
  <div class="h1">고장사례 검색</div>
  <div class="sub">고장코드, 증상, 차종 어느 것으로든 완료된 사례를 찾을 수 있습니다.</div>
  <div class="card">
    <div class="row">
      <input type="text" id="q" placeholder="고장증상 검색 또는 (고장코드 or 차종) 입력">
      <button class="btn primary" style="flex:0 0 76px" onclick="S9.search()">검색</button>
    </div>
    <div class="hint" id="attachHint" style="display:none;color:var(--blue)">
      첨부 모드 — 사례를 열어 "이 사례를 진단에 첨부"를 누르면 진행 중인 진단에 연결됩니다.
    </div>
  </div>
  <div class="card" id="caseList"><div class="hint">코드나 증상으로 검색하면 완료된 정비사례가 표시됩니다.</div></div>
  <button class="btn no-print" onclick="location.href='https://s9a.co.kr/diag_data_backup'">＋ 지난 정비사례 직접 등록 (PPT 자료 이관용)</button>
</div>


<div id="v-newcase" style="display:none">
  <div class="eyebrow">MANUAL CASE — 사례 직접 등록</div>
  <div class="h1">정비사례 직접 등록</div>
  <div class="sub">과거 PPT 사례 등 진단 세션 없이도 아카이브에 바로 등록합니다.</div>

  <h2><span class="no">01</span>기본 정보</h2>
  <div class="card">
    <label>사례 제목 *</label><input type="text" id="d_title" placeholder="예) BMW E90 320i 엔진부조 - 밸브트로닉 편심축 불량">
    <div class="row">
      <div><label>차명</label><input type="text" id="d_model" placeholder="예) E90 320i"></div>
      <div><label>브랜드</label><input type="text" id="d_maker" placeholder="예) BMW"></div>
    </div>
    <label>고장코드 <span style="font-weight:400;color:var(--dim)">— 텍스트로 입력, 여러 개 가능</span></label>
    <textarea id="d_dtc" style="min-height:56px" placeholder="예) 2773 밸브트로닉 편심축 센서&#10;P0301 1번 실린더 실화"></textarea>
    <label>고객 표현 / 핵심 증상</label><textarea id="d_symptom" style="min-height:56px" placeholder='예) "시동 걸면 차가 떨려요" — 냉간 시 엔진부조'></textarea>
    <label>발생 조건</label><input type="text" id="d_occ" placeholder="예) 냉간, 간헐적">
  </div>

  <h2><span class="no">02</span>원인 · 수리</h2>
  <div class="card">
    <label>최종 원인 (한 문장) *</label><input type="text" id="d_cause" placeholder="예) 편심축 마모로 밸브 리프트 편차 발생 > 실화">
    <label>판단 근거</label><textarea id="d_basis" style="min-height:56px" placeholder="예) 편심축 학습값 한계 초과 + 분해 시 캠면 마모 확인"></textarea>
    <label>교환 부품 &amp; 품번</label>
    <div id="partsBox2"></div>
    <button type="button" class="btn" style="margin-top:6px" onclick="S9.addPartRow2()">＋ 부품 추가</button>
    <label>수리 내용</label><textarea id="d_action" style="min-height:56px" placeholder="예) 편심축·센서 교환"></textarea>
    <div class="row">
      <div><label>학습값 초기화</label><input type="text" id="d_learn" placeholder="예) 밸브트로닉 리미트 학습 필수"></div>
      <div><label>코딩 / 프로그래밍</label>
        <select id="d_coding" style="width:100%;padding:11px 12px;border:1.5px solid var(--line);border-radius:10px;font-size:14px;font-family:inherit;background:#fff;color:var(--ink)">
          <option value="불필요">불필요</option><option value="필요">필요</option>
        </select></div>
    </div>
    <label>최종 결과 *</label><input type="text" id="d_result" placeholder="예) 부조 해소, 재발 없음">
  </div>

  <h2><span class="no">03</span>요약 · 키워드</h2>
  <div class="card">
    <label>3줄 요약</label><textarea id="d_sum3" placeholder="증상+코드 / 원인 / 조치+결과"></textarea>
    <label>오진 방지 포인트</label><input type="text" id="d_pitfall" placeholder="예) 실화 코드만 보고 코일부터 교환하지 말 것">
    <label>검색 키워드 <span style="font-weight:400;color:var(--dim)">— 쉼표로 구분</span></label>
    <input type="text" id="d_keywords" placeholder="예) 엔진부조, 떨림, 실화, 편심축">
    <div class="row" style="margin-top:12px">
      <button class="btn ghost" onclick="S9.gotoSearch(false)">취소</button>
      <button class="btn gold" id="btnSaveManual" onclick="S9.saveManualCase()">사례 등록</button>
    </div>
  </div>
</div>


<div id="v-case" style="display:none">
  <div class="eyebrow">FAULT CASE — 정비 사례</div>
  <div class="card summary" id="caseBody"></div>
  <div class="row no-print">
    <button class="btn ghost" onclick="S9.gotoSearch(S9._attach)">← 검색으로</button>
    <button class="btn blue" id="btnAttach" style="display:none" onclick="S9.attachCase()">이 사례를 진단에 첨부</button>
    <button class="btn" id="btnEditCase" style="display:none" onclick="S9.openCaseEdit()">✏ 사례 수정</button>
    <button class="btn" id="btnBoardCase" style="display:none" onclick="S9.boardFromCase()">📝 게시판 글</button>
  </div>
  <h2><span class="no">TL</span>당시 진단 기록</h2>
  <div class="card"><div class="tl" id="caseTl"><div class="hint">—</div></div></div>
  <button class="btn ghost no-print" id="btnAdminMode" style="margin-top:6px;font-size:12.5px"
    onclick="S9.adminLogin()">🔒 관리자</button>
</div>

<div id="v-caseedit" style="display:none">
  <div class="eyebrow">CASE EDIT — 관리자</div>
  <div class="h1" style="font-size:20px">사례 수정</div>

  <h2><span class="no">01</span>기본 정보</h2>
  <div class="card">
    <label>사례 제목 *</label><input type="text" id="e_title">
    <label>차종</label><input type="text" id="e_model">
    <label>고객 표현 / 증상</label><textarea id="e_symptom" style="min-height:56px"></textarea>
    <label>발생 조건</label><input type="text" id="e_occ">
  </div>

  <h2><span class="no">02</span>고장코드 <span class="note">코드·설명 수정, 추가 가능</span></h2>
  <div class="card">
    <div id="eCodes"></div>
    <button type="button" class="btn" style="margin-top:6px" onclick="S9.addCodeRow()">＋ 코드 추가</button>
  </div>

  <h2><span class="no">03</span>사진 <span class="note">설명 수정 · 추가 · 삭제</span></h2>
  <div class="card">
    <div id="eImgs"></div>
    <button type="button" class="btn" style="margin-top:6px" onclick="eImgFile.click()">📷 사진 추가</button>
    <input type="file" id="eImgFile" accept="image/*" multiple style="display:none">
  </div>

  <h2><span class="no">04</span>원인 · 수리</h2>
  <div class="card">
    <label>최종 원인 *</label><input type="text" id="e_cause">
    <label>판단 근거</label><textarea id="e_basis" style="min-height:56px"></textarea>
    <label>교환 부품 &amp; 품번</label>
    <div id="ePartsBox"></div>
    <button type="button" class="btn" style="margin-top:6px" onclick="S9.addPartRowE()">＋ 부품 추가</button>
    <label>수리 내용</label><textarea id="e_action" style="min-height:56px"></textarea>
    <div class="row">
      <div><label>학습값 초기화</label><input type="text" id="e_learn"></div>
      <div><label>코딩 / 프로그래밍</label>
        <select id="e_coding" style="width:100%;padding:11px 12px;border:1.5px solid var(--line);border-radius:10px;font-size:14px;font-family:inherit;background:#fff;color:var(--ink)">
          <option value="불필요">불필요</option><option value="필요">필요</option>
        </select></div>
    </div>
    <label>최종 결과 *</label><input type="text" id="e_result">
  </div>

  <h2><span class="no">05</span>요약 · 키워드</h2>
  <div class="card">
    <label>3줄 요약</label><textarea id="e_sum3"></textarea>
    <label>오진 방지 포인트</label><input type="text" id="e_pitfall">
    <label>검색 키워드 — 쉼표로 구분</label><input type="text" id="e_keywords">
      <div class="ki-box">
        <label style="display:flex;align-items:center;gap:8px;margin:0;cursor:pointer;font-size:13.5px">
          <input type="checkbox" id="e_ki" onchange="S9.kiToggle('e')" style="width:18px;height:18px;accent-color:#1B6B47;margin:0">
          <b>이 세대의 알려진 문제(고질병)로 등록</b>
        </label>
        <div id="e_kiBox" style="display:none;margin-top:10px">
          <label>차종</label>
          <select class="ki-sel" id="e_kiSeries" onchange="S9.kiFillGens('e')"></select>
          <label>세대</label>
          <select class="ki-sel" id="e_kiGen"></select>
          <label>수준</label>
          <select class="ki-sel" id="e_kiLevel">
            <option value="예방">예방</option><option value="주의" selected>주의</option><option value="고장">고장</option>
          </select>
          <div class="hint" style="margin-top:8px">저장하면 초안이 만들어집니다. 제원 페이지에는 검토 후 게시할 때 표시됩니다.</div>
          <div class="hint">이미 초안이 만들어진 사례는 체크를 꺼도 초안이 지워지지 않습니다(관리자가 Supabase에서 정리).</div>
        </div>
      </div>
    <div class="row" style="margin-top:12px">
      <button class="btn ghost" onclick="S9.backFromEdit()">취소</button>
      <button class="btn gold" id="btnSaveEdit" onclick="S9.saveCaseEdit()">수정 저장</button>
    </div>
  </div>
</div>

<div id="rptRoot" class="rpt"></div>

<div class="ovl" id="imgModal" style="display:none">
  <div class="sheet">
    <h3>사진 설명 입력</h3>
    <img class="prev" id="imgPrev" alt="">
    <label>이 사진이 무엇인지 한 줄로 <span style="font-weight:400;color:var(--dim)">— 검색·AI 요약에 반영됩니다</span></label>
    <input type="text" id="imgCaption" placeholder="예) 흡기 인터쿨러라인 누설 확인">
    <div class="row" style="margin-top:12px">
      <button class="btn ghost" onclick="S9.cancelImg()">취소</button>
      <button class="btn primary" id="btnSaveImg" onclick="S9.saveImg()">사진 기록</button>
    </div>
  </div>
</div>

<div class="ovl" id="dtcModal" style="display:none">
  <div class="sheet">
    <h3>고장코드 분류·수정 <span style="font-weight:400;font-size:12px;color:var(--dim)">— OCR 오타는 직접 고치세요</span></h3>
    <div style="font-size:12px;color:var(--dim);margin-bottom:6px">
      <b style="color:#8A6414">관련</b> 이번 진단 대상 ·
      <b style="color:var(--blue)">추후</b> 별개 증상, 추후 수리 포인트 ·
      <b style="color:#9CA3AF">제외</b> 기록에서 삭제</div>
    <div id="dtcRows"></div>
    <div class="row" style="margin-top:12px">
      <button class="btn ghost" onclick="S9.cancelDtc()">취소</button>
      <button class="btn primary" id="btnSaveDtc" onclick="S9.saveCodeEdit()">분류·수정 저장</button>
    </div>
  </div>
</div>

<div id="boardModal">
  <div class="bm-sheet">
    <h3>📝 게시판 글 — 검색 노출용</h3>
    <div class="bm-hint" style="margin:0 0 4px">아임웹 게시판에 제목·본문을 붙여넣으면 네이버·구글 검색에 노출됩니다. 글 안에 사례 링크(구독 회원 전용)가 포함되어 있습니다.</div>
    <label>글 제목</label>
    <input type="text" id="bp_title">
    <button class="bm-btn" onclick="S9.copyBoard('bp_title','제목')">제목 복사</button>
    <label>글 본문</label>
    <textarea id="bp_body"></textarea>
    <div class="bm-row">
      <button class="bm-btn ghost" onclick="S9.closeBoard()">닫기</button>
      <button class="bm-btn gold" onclick="S9.copyBoard('bp_body','본문')">본문 복사</button>
    </div>
    <div class="bm-hint" id="bp_catInfo" style="display:none"></div>
    <button class="bm-btn primary" id="btnBoardOpen" style="display:none" onclick="S9.openBoardUrl()">게시판 열기 — 글쓰기</button>
    <div class="bm-hint">게시판이 열리면 글쓰기를 눌러 제목·본문을 붙여넣어 등록하세요.</div>
  </div>
</div>

<div class="ovl" id="adminModal" style="display:none">
  <div class="sheet" style="max-width:420px">
    <h3>🔒 관리자 확인</h3>
    <label>관리자 비밀번호를 입력하세요 — 인증하면 사례 수정·게시판 글 기능이 열립니다</label>
    <input type="password" id="admPw" inputmode="numeric" placeholder="비밀번호"
      onkeydown="if(event.key==='Enter')S9.confirmAdmin()">
    <div class="row" style="margin-top:12px">
      <button class="btn ghost" onclick="S9.cancelAdmin()">취소</button>
      <button class="btn primary" onclick="S9.confirmAdmin()">확인</button>
    </div>
  </div>
</div>

<div class="toast" id="toast"></div>
</div>
`;
  root.innerHTML = HTML;

  /* ───────────── 동작 (원본 <script>) ───────────── */
  function main() {
  /* ===================== CONFIG =====================
     Supabase 대시보드 → Settings → API 에서 복사:
     - Project URL  → SUPABASE_URL  (반드시 https://xxxx.supabase.co 형태.
       supabase.com/dashboard/... 주소가 아닙니다!)
     - anon public  → SUPABASE_ANON
     두 값을 바꾸지 않으면 "Failed to fetch" 오류가 발생합니다. */
  const SUPABASE_URL  = "https://sdzcpjogqvhqkrbvzoxx.supabase.co";
  const SUPABASE_ANON = "sb_publishable_LyJzLPc51UEWHtPtLJqqIg_ugA1D_78";
  const FN_ANALYZE    = SUPABASE_URL + "/functions/v1/analyze-image";
  // 고객 공유용 공개 보고서 페이지 주소 (구독자 전용 페이지와 분리)
  const SHARE_PAGE    = "https://s9a.co.kr/diag_viewer";
  // 관리자 비밀번호는 이 저장소(공개)에 없습니다 — 아임웹 코드 위젯의 자리 div data-cfg 또는 window.S9_CFG 의 diagAdminPw 에서 읽음
  const adminPw = () => {
    let c = window.S9_CFG || {};
    try { const r = document.getElementById("s9-diag_start"), v = r && r.getAttribute("data-cfg");
      if (v) c = Object.assign({}, c, JSON.parse(v)); } catch (_) {}
    return String(c.diagAdminPw || "");
  };
  // 게시판 글에 넣는 사례 링크 (구독 회원 전용 페이지)
  const DIAG_PAGE     = "https://s9a.co.kr/diag_start";
  /* ================================================== */

  /* ── [v17] S9 회원 로그인 — 내 기여 카드 · 자료 올리기 · 정비사례 화면과 같은 계정, 같은 저장 자리(s9_member_session_v1) ──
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
  const STATUS = {open:"진단중", review:"자문요청", done:"완료"};
  const KIND = {dtc:"고장코드",testplan:"1차 점검·테스트플랜",opinion:"1차 점검 소견",
                circuit:"회로도·자료",guide:"자문·방향제시",repair:"2차 점검·수리",
                note:"메모",case_ref:"유사사례"};
  let cur = { session:null, vehicle:null, imgs:{plate:null,vin:null}, filter:"", curCase:null };

  const toast = m => { const t=$("toast");
    t.textContent=String(m).replace(/new row violates row-level security policy.*|permission denied for.*/i,
      "권한이 없어요 — S9 로그인 상태와 이용권을 확인해 주세요");   // [v17] DB 가 거절한 저장
    t.classList.add("on"); setTimeout(()=>t.classList.remove("on"), 2400); };
  const who = () => $("myName").value.trim() || "미기입";
  $("myName").value = localStorage.getItem("s9name")||"";
  $("myName").onchange = ()=>localStorage.setItem("s9name", $("myName").value.trim());

  const fileToB64 = f => new Promise((res,rej)=>{ const r=new FileReader();
    r.onload=()=>res({media_type:f.type||"image/jpeg", data:r.result.split(",")[1]});
    r.onerror=rej; r.readAsDataURL(f); });

  async function uploadImage(fileOrBlob, prefix){
    const name = prefix+"/"+Date.now()+"-"+Math.random().toString(36).slice(2)+".jpg";
    const { error } = await sb.storage.from("diag-photos").upload(name, fileOrBlob,
      { contentType: fileOrBlob.type||"image/jpeg" });
    if (error) throw error;
    return sb.storage.from("diag-photos").getPublicUrl(name).data.publicUrl;
  }

  async function callFn(body){
    const r = await fetch(FN_ANALYZE, {
      method:"POST",
      headers:{ "content-type":"application/json", "apikey":SUPABASE_ANON,
                "authorization":"Bearer "+SUPABASE_ANON },
      body: JSON.stringify(body)
    });
    const j = await r.json();
    if (j.error) throw new Error(j.error);
    return j;
  }

  /* ── 증상 분류 (s9d_categories) ── */
  let CATS = [];
  async function loadCats(){
    if(CATS.length) return;
    try{
      const { data } = await sb.from("s9d_categories").select("*").order("sort_no");
      CATS = data||[];
    }catch(_){ CATS=[]; }
  }
  async function classifyCase(fields){
    await loadCats();
    if(!CATS.length) return null;
    try{
      const r=await callFn({mode:"classify", fields,
        categories:CATS.map(c=>({code:c.code,area:c.area,system:c.system,name:c.name,keywords:c.keywords}))});
      return CATS.find(c=>c.code===(r.best||{}).code)||null;
    }catch(_){ return null; }
  }

  /* ── 고질병(알려진 문제) — catalog_generations 읽기 (트리거는 배포되어 있음) ── */
  let GENS=[];
  async function loadGens(){
    if(GENS.length) return;
    try{
      const { data } = await sb.from("catalog_generations")
        .select("series,generation_key,title,year_label")
        .order("series").order("sort_order");
      GENS=data||[];
    }catch(_){ GENS=[]; }
  }
  const KI_INTERNAL=/^(series:|gen:|level:)/;
  const KI_ALIAS={porsche:"포르쉐",cayenne:"카이엔",panamera:"파나메라",macan:"마칸",
    taycan:"타이칸",boxster:"박스터",cayman:"카이맨",mini:"미니",benz:"벤츠",
    mercedes:"벤츠",audi:"아우디",volkswagen:"폭스바겐",golf:"골프",tiguan:"티구안",
    landrover:"랜드로버",jaguar:"재규어",volvo:"볼보",ford:"포드",lincoln:"링컨"};
  function kiGuessSeries(text){
    text=(text||"").toLowerCase();
    if(!text) return "";
    let best="",score=0;
    [...new Set(GENS.map(g=>g.series))].forEach(sr=>{
      const words=sr.toLowerCase().split(/[_\-]+/).filter(w=>w.length>=3);
      const sc=words.filter(w=>text.includes(w)||(KI_ALIAS[w]&&text.includes(KI_ALIAS[w]))).length;
      if(sc>score){score=sc;best=sr;}
    });
    return best;
  }

  function nav(active){
    $("nav-home").classList.toggle("on", active==="home");
    $("nav-search").classList.toggle("on", active==="search");
  }

  const S9 = window.S9 = {
    _attach:false,
    show(v){ ["v-home","v-new","v-sess","v-search","v-case","v-newcase","v-caseedit"]
      .forEach(x=>$(x).style.display = x===v?"":"none"); },
    home(){ nav("home"); S9.show("v-home"); loadSessions(); loadReview(); },
    gotoSearch(attach){
      S9._attach = !!attach && !!cur.session;
      $("attachHint").style.display = S9._attach ? "" : "none";
      nav("search"); S9.show("v-search");
      if(ME.mode==="member") loadMine();
    },

    async recognize(){
      if (!cur.imgs.plate && !cur.imgs.vin) return toast("먼저 사진을 촬영하세요");
      const b=$("btnRecog"); b.disabled=true; b.innerHTML='<span class="spin" style="border-color:#0002;border-top-color:#1B6B47"></span>AI 인식 중…';
      try{
        const imgs=[];
        if (cur.imgs.plate) imgs.push(await fileToB64(cur.imgs.plate));
        if (cur.imgs.vin)   imgs.push(await fileToB64(cur.imgs.vin));
        const r = await callFn({images:imgs, mode:"vehicle"});
        if (r.plate_no) $("f_plate").value=r.plate_no;
        if (r.vin) $("f_vin").value=r.vin;
        if (r.model) $("f_model").value=r.model;
        if (r.maker) $("f_maker").value=r.maker;
        if (r.made_date) $("f_made").value=r.made_date;
        toast("인식 완료 — 내용을 확인하세요");
      }catch(e){ toast("인식 실패: "+e.message); }
      b.disabled=false; b.textContent="AI 인식 실행";
    },

    async createSession(){
      const plate=$("f_plate").value.trim();
      if (!plate && !$("f_vin").value.trim()) return toast("차량번호 또는 VIN이 필요합니다");
      const b=$("btnStart"); b.disabled=true;
      try{
        const { data:veh, error:e1 } = await sb.from("s9d_vehicles").insert({
          plate_no:plate, vin:$("f_vin").value.trim().toUpperCase(),
          model:$("f_model").value.trim(), maker:$("f_maker").value.trim(),
          made_date:$("f_made").value.trim(), engine:$("f_engine").value.trim()
        }).select().single();
        if (e1) throw e1;
        const occ=[...document.querySelectorAll("#occChips button.on")].map(b=>b.dataset.v).join(", ");
        const { data:ses, error:e2 } = await sb.from("s9d_sessions").insert({
          vehicle_id:veh.id, symptom:$("f_symptom").value.trim(),
          occur_cond:occ, diag_tool:$("f_tool").value.trim(), diag_cond:$("f_dcond").value.trim()
        }).select().single();
        if (e2) throw e2;
        openSession(ses, veh);
      }catch(e){ toast("저장 실패: "+e.message); }
      b.disabled=false;
    },

    parseDtc(text){
      const found=[], re=/\b([PCBU]\d{4})\b\s*[-:.\t ]*\s*([^\n\r]*)/gi; let m;
      while((m=re.exec(text))) found.push({code:m[1].toUpperCase(), desc:m[2].trim()});
      return found;
    },
    async addDtcText(){
      const raw=$("in_dtc").value.trim(); if(!raw) return toast("내용을 입력하세요");
      const codes=S9.parseDtc(raw).map(c=>({code:c.code,desc:c.desc||"",status:"main"}));
      $("in_dtc").value="";
      await addEntry({kind:"dtc", content:raw, codes:codes.length?codes:null});
    },
    async addEntryFromBox(kind, boxId){
      const raw=$(boxId).value.trim(); if(!raw) return toast("내용을 입력하세요");
      await addEntry({kind, content:raw});
      $(boxId).value="";
      if(kind==="guide" && cur.session.status==="review"){
        await sb.from("s9d_sessions").update({status:"open"}).eq("id",cur.session.id);
        cur.session.status="open"; renderStatus();
        toast("방향 제시 완료 — 상태가 진단중으로 전환되었습니다");
      }
    },

    async requestReview(){
      await sb.from("s9d_sessions").update({status:"review"}).eq("id",cur.session.id);
      cur.session.status="review"; renderStatus();
      const msg=[cur.vehicle.plate_no,cur.vehicle.model].filter(Boolean).join(" ")
        +" — "+(cur.session.symptom||"");
      sb.from("s9d_notifications").insert({session_id:cur.session.id,
        type:"review_request", message:msg, author:who()}).then(()=>{});
      fetch(SUPABASE_URL+"/functions/v1/notify-review",{method:"POST",
        headers:{"content-type":"application/json","apikey":SUPABASE_ANON,
          "authorization":"Bearer "+SUPABASE_ANON},
        body:JSON.stringify({plate:cur.vehicle.plate_no, model:cur.vehicle.model,
          symptom:cur.session.symptom, author:who()})}).catch(()=>{});
      toast("자문 요청됨 — 관리자에게 알림을 보냈습니다");
    },

    partRow(name="", pn=""){
      const d=document.createElement("div"); d.className="row"; d.style.marginBottom="6px";
      d.innerHTML='<input type="text" class="p-name" placeholder="부품명 — 예) 편심축" value="'+name.replace(/"/g,"&quot;")+'">'+
        '<input type="text" class="p-pn" style="font-family:var(--mono)" placeholder="품번 — 예) 11 37 7 000 000" value="'+pn.replace(/"/g,"&quot;")+'">'+
        '<button type="button" class="btn" style="flex:0 0 44px" onclick="this.parentNode.remove()">✕</button>';
      return d;
    },
    addPartRow(name="", pn=""){ $("partsBox").appendChild(S9.partRow(name,pn)); },

    async openCloseForm(){
      if(!cur.session) return;
      const b=$("btnDone"); b.disabled=true; b.innerHTML='<span class="spin"></span>AI 초안 작성 중…';
      let sum={};
      try{
        const { data:entries } = await sb.from("s9d_entries").select("*")
          .eq("session_id",cur.session.id).order("created_at");
        cur._entries = entries||[];
        sum = await callFn({mode:"summarize", record:{
          vehicle:{model:cur.vehicle.model, maker:cur.vehicle.maker, made:cur.vehicle.made_date},
          symptom:cur.session.symptom, occur_cond:cur.session.occur_cond,
          diag_tool:cur.session.diag_tool, diag_cond:cur.session.diag_cond,
          entries:cur._entries.map(e=>({kind:e.kind,author:e.author,
            content:e.content,codes:e.codes,at:e.created_at}))
        }});
      }catch(_){ toast("AI 초안 생성 실패 — 직접 입력해 주세요"); }
      $("c_title").value   = sum.title||((cur.vehicle.maker||"")+" "+(cur.vehicle.model||"")+" "+(cur.session.symptom||"")).trim();
      $("c_cause").value   = sum.cause||"";
      $("c_basis").value   = sum.cause_basis||"";
      if(!$("c_action").value.trim()) $("c_action").value = sum.action||"";
      if(!$("c_result").value.trim()) $("c_result").value = sum.result||"";
      $("c_sum3").value    = sum.summary3||"";
      $("c_pitfall").value = sum.pitfall||"";
      $("c_keywords").value= (sum.keywords||[]).join(", ");
      cur._tags = sum.tags||[];
      if(!$("partsBox").children.length) S9.addPartRow();
      $("closeCard").style.display="";
      $("closeCard").scrollIntoView({behavior:"smooth"});
      b.disabled=false; b.textContent="정비 완료 → 사례 작성";
    },

    async saveCase(){
      if(!$("c_title").value.trim() || !$("c_cause").value.trim() || !$("c_result").value.trim())
        return toast("제목·최종 원인·최종 결과는 필수입니다");
      { const codesNow=[...new Set((cur._entries||[]).flatMap(e=>(e.codes||[])
          .filter(c=>c.status!=="later").map(c=>c.code)))];
        if(!S9.kiValidate("c", codesNow.length>0||!!(cur.session.symptom||"").trim(),
          $("c_cause").value.trim(), $("c_action").value.trim())) return; }
      const b=$("btnSaveCase"); b.disabled=true; b.innerHTML='<span class="spin"></span>저장 중…';
      try{
        const allCodes=[...new Set((cur._entries||[]).flatMap(e=>(e.codes||[])
          .filter(c=>c.status!=="later").map(c=>c.code)))];
        const followups=[...new Map((cur._entries||[]).flatMap(e=>(e.codes||[])
          .filter(c=>c.status==="later")).map(c=>[c.code,{code:c.code,desc:c.desc||""}])).values()];
        const parts=[...document.querySelectorAll("#partsBox .row")].map(r=>({
          name:r.querySelector(".p-name").value.trim(), pn:r.querySelector(".p-pn").value.trim()
        })).filter(p=>p.name||p.pn);
        const keywords=$("c_keywords").value.split(",").map(s=>s.trim()).filter(Boolean);
        const search_text=[$("c_title").value, cur.vehicle.model, cur.vehicle.maker, cur.vehicle.plate_no,
          cur.session.symptom, cur.session.occur_cond, allCodes.join(" "),
          $("c_cause").value, $("c_basis").value, $("c_action").value, $("c_result").value,
          $("c_sum3").value, $("c_pitfall").value, keywords.join(" "),
          parts.map(p=>p.name+" "+p.pn).join(" "), (cur._tags||[]).join(" "),
          followups.map(f=>f.code+" "+f.desc).join(" ")]
          .filter(Boolean).join(" ");

        // AI 증상 분류 — 분류별 게시판 연동
        b.innerHTML='<span class="spin"></span>AI 증상 분류 중…';
        const cat = await classifyCase({
          title:$("c_title").value.trim(), maker:cur.vehicle.maker||"",
          model:cur.vehicle.model||"", symptom:cur.session.symptom||"",
          occur_cond:cur.session.occur_cond||"", dtc_text:allCodes.join(", "),
          cause:$("c_cause").value.trim(), cause_basis:$("c_basis").value.trim(),
          action:$("c_action").value.trim(), result:$("c_result").value.trim(),
          summary3:$("c_sum3").value.trim(), pitfall:$("c_pitfall").value.trim(),
          keywords:keywords.join(", ")});
        b.innerHTML='<span class="spin"></span>저장 중…';

        const row={
          session_id:cur.session.id, vehicle_id:cur.vehicle.id,
          title:$("c_title").value.trim(), dtc_codes:allCodes,
          symptom:cur.session.symptom, occur_cond:cur.session.occur_cond,
          cause:$("c_cause").value.trim(), cause_basis:$("c_basis").value.trim(),
          action:$("c_action").value.trim(), result:$("c_result").value.trim(),
          parts:parts.length?parts:null, learn_reset:$("c_learn").value.trim(),
          coding:$("c_coding").value, summary3:$("c_sum3").value.trim(),
          pitfall:$("c_pitfall").value.trim(), keywords,
          followups:followups.length?followups:null,
          tags:S9.kiCollectTags("c", [...(cur._tags||[]), ...(cat?[cat.area,cat.name]:[])]),
          model:cur.vehicle.model||"",
          search_text: search_text+(cat?" "+cat.area+" "+cat.system+" "+cat.name:"")
        };
        if(cat){ row.category_code=cat.code; row.category_name=cat.name; row.category_url=cat.url; }
        let { data:ins, error } = await sb.from("s9d_cases").insert(row).select("id").single();
        if(error && /category/i.test(error.message)){
          // category 컬럼 추가 SQL 미실행 시에도 저장은 되도록
          delete row.category_code; delete row.category_name; delete row.category_url;
          ({ data:ins, error } = await sb.from("s9d_cases").insert(row).select("id").single());
        }
        if (error) throw error;
        await sb.from("s9d_sessions").update({status:"done",
          closed_at:new Date().toISOString()}).eq("id",cur.session.id);
        cur.session.status="done"; renderStatus();
        $("closeCard").style.display="none";
        cur.savedCase={id:ins.id, title:$("c_title").value.trim(), cause:$("c_cause").value.trim(),
          summary3:$("c_sum3").value.trim(), result:$("c_result").value.trim(),
          model:[cur.vehicle.maker,cur.vehicle.model].filter(Boolean).join(" "),
          symptom:cur.session.symptom||"", occur_cond:cur.session.occur_cond||"",
          dtc_details:allCodes.map(x=>({code:x,desc:""})),
          action:$("c_action").value.trim(), cause_basis:$("c_basis").value.trim(),
          pitfall:$("c_pitfall").value.trim(), parts, keywords,
          category_code:cat?cat.code:null, category_name:cat?cat.name:null,
          category_url:cat?cat.url:null, category_area:cat?cat.area:null};
        $("doneCard").style.display="";
        $("doneCard").scrollIntoView({behavior:"smooth"});
        toast(ME.mode==="member"?"사례가 접수되었습니다 — 관리자 검수 뒤 정비사례로 등록됩니다"
          :$("c_ki").checked
          ?"알려진 문제 초안이 만들어졌습니다 — Supabase catalog_known_issues에서 검토 후 게시"
          :"고장사례로 저장되었습니다 — 검색에서 찾을 수 있습니다");
        if(ME.mode==="member") loadMine();
      }catch(e){ toast("사례 저장 실패: "+e.message); }
      b.disabled=false; b.textContent="사례 저장 · 정비 완료";
    },

    addPartRow2(name="", pn=""){ $("partsBox2").appendChild(S9.partRow(name,pn)); },

    async saveManualCase(){
      if(!$("d_title").value.trim() || !$("d_cause").value.trim() || !$("d_result").value.trim())
        return toast("제목·최종 원인·최종 결과는 필수입니다");
      const b=$("btnSaveManual"); b.disabled=true; b.innerHTML='<span class="spin"></span>저장 중…';
      try{
        const codes=S9.parseDtc($("d_dtc").value);
        const allCodes=[...new Set(codes.map(c=>c.code))];
        // P 접두 없는 제조사 코드(예: 2773)도 수집
        ($("d_dtc").value.match(/\b\d{4,5}\b/g)||[]).forEach(c=>{
          if(!allCodes.includes(c)) allCodes.push(c); });
        const parts=[...document.querySelectorAll("#partsBox2 .row")].map(r=>({
          name:r.querySelector(".p-name").value.trim(), pn:r.querySelector(".p-pn").value.trim()
        })).filter(p=>p.name||p.pn);
        const keywords=$("d_keywords").value.split(",").map(s=>s.trim()).filter(Boolean);
        const search_text=[$("d_title").value, $("d_model").value, $("d_maker").value,
          $("d_symptom").value, $("d_occ").value, $("d_dtc").value,
          $("d_cause").value, $("d_basis").value, $("d_action").value, $("d_result").value,
          $("d_sum3").value, $("d_pitfall").value, keywords.join(" "),
          parts.map(p=>p.name+" "+p.pn).join(" ")].filter(Boolean).join(" ");

        const { error } = await sb.from("s9d_cases").insert({
          title:$("d_title").value.trim(), dtc_codes:allCodes,
          symptom:$("d_symptom").value.trim(), occur_cond:$("d_occ").value.trim(),
          cause:$("d_cause").value.trim(), cause_basis:$("d_basis").value.trim(),
          action:$("d_action").value.trim(), result:$("d_result").value.trim(),
          parts:parts.length?parts:null, learn_reset:$("d_learn").value.trim(),
          coding:$("d_coding").value, summary3:$("d_sum3").value.trim(),
          pitfall:$("d_pitfall").value.trim(), keywords, tags:[],
          model:($("d_maker").value.trim()+" "+$("d_model").value.trim()).trim(), search_text
        });
        if (error) throw error;
        toast(ME.mode==="member"?"사례가 접수되었습니다 — 관리자 검수 뒤 정비사례로 등록됩니다":"사례가 등록되었습니다 — 검색에서 확인하세요");
        ["d_title","d_model","d_maker","d_dtc","d_symptom","d_occ","d_cause","d_basis",
         "d_action","d_learn","d_result","d_sum3","d_pitfall","d_keywords"]
          .forEach(id=>$(id).value="");
        $("partsBox2").innerHTML="";
        S9.gotoSearch(false);
      }catch(e){ toast("등록 실패: "+e.message); }
      b.disabled=false; b.textContent="사례 등록";
    },

    /* ── 사진 설명 플로우 ── */
    openImg(file, kind){
      cur.pendImg={file, kind};
      $("imgPrev").src=URL.createObjectURL(file);
      $("imgCaption").value="";
      $("imgModal").style.display="flex";
      setTimeout(()=>$("imgCaption").focus(),100);
    },
    cancelImg(){ $("imgModal").style.display="none"; cur.pendImg=null; },
    async saveImg(){
      const p=cur.pendImg; if(!p) return;
      const cap=$("imgCaption").value.trim();
      if(!cap) return toast("사진 설명을 입력해 주세요 — 검색에 꼭 필요합니다");
      const b=$("btnSaveImg"); b.disabled=true; b.innerHTML='<span class="spin"></span>업로드 중…';
      try{
        const url=await uploadImage(p.file, p.kind);
        await addEntry({kind:p.kind, content:cap, image_url:url});
        $("imgModal").style.display="none"; cur.pendImg=null;
      }catch(e){ toast("업로드 실패: "+e.message); }
      b.disabled=false; b.textContent="사진 기록";
    },

    /* ── 고장코드 분류·수정 (저장된 코드 편집 — 자문자/사례 작성 시) ── */
    async openCodeEdit(){
      if(!cur.session) return;
      const { data:ents } = await sb.from("s9d_entries").select("id,codes")
        .eq("session_id",cur.session.id).not("codes","is",null).order("created_at");
      const rows=(ents||[]).flatMap(e=>(e.codes||[]).map((c,i)=>({eid:e.id,i,c})));
      if(!rows.length) return toast("등록된 고장코드가 없습니다");
      $("dtcRows").innerHTML=rows.map(r=>`
        <div class="drow" data-eid="${r.eid}" data-i="${r.i}" data-st="${r.c.status||"main"}">
          <input class="cd-in" value="${esc(r.c.code)}">
          <input class="ds-in" value="${esc(r.c.desc||"")}" placeholder="코드 의미">
          <span class="seg">
            <button type="button" class="${(r.c.status||"main")==="main"?"on-main":""}" onclick="S9.setSt(this,'main')">관련</button>
            <button type="button" class="${r.c.status==="later"?"on-later":""}" onclick="S9.setSt(this,'later')">추후</button>
            <button type="button" onclick="S9.setSt(this,'skip')">제외</button>
          </span>
        </div>`).join("");
      $("dtcModal").style.display="flex";
    },
    setSt(btn, st){
      const row=btn.closest(".drow"); row.dataset.st=st;
      row.querySelectorAll(".seg button").forEach(b=>b.className="");
      btn.className="on-"+st;
    },
    cancelDtc(){ $("dtcModal").style.display="none"; },
    async saveCodeEdit(){
      const rows=[...document.querySelectorAll("#dtcRows .drow")];
      const byEntry={};
      rows.forEach(r=>{
        const eid=r.dataset.eid;
        (byEntry[eid]=byEntry[eid]||[]).push({
          st:r.dataset.st,
          code:r.querySelector(".cd-in").value.trim().toUpperCase(),
          desc:r.querySelector(".ds-in").value.trim()
        });
      });
      const b=$("btnSaveDtc"); b.disabled=true; b.innerHTML='<span class="spin"></span>저장 중…';
      try{
        for(const eid of Object.keys(byEntry)){
          const codes=byEntry[eid].filter(x=>x.st!=="skip"&&x.code)
            .map(x=>({code:x.code,desc:x.desc,status:x.st}));
          const { error } = await sb.from("s9d_entries")
            .update({codes:codes.length?codes:null}).eq("id",eid);
          if(error) throw error;
        }
        $("dtcModal").style.display="none";
        toast("고장코드가 정리되었습니다");
        loadTimeline("timeline",cur.session.id,true);
      }catch(e){ toast("저장 실패: "+e.message); }
      b.disabled=false; b.textContent="분류·수정 저장";
    },

    openPhase2(){
      if(!$("partsBox").children.length) S9.addPartRow();
      $("phase2Card").style.display="";
      $("btnPhase2").style.display="none";
      $("phase2Card").scrollIntoView({behavior:"smooth"});
    },

    /* ── 관리자 모드 (사례 하단 관리자 버튼 → 인증 후 수정 기능 표시) ── */
    isAdmin(){ return ME.role==="admin" || sessionStorage.getItem("s9admin")==="1"; },
    updateAdminUi(){
      const on=S9.isAdmin(), mem=ME.mode==="member";
      $("btnEditCase").style.display = (mem ? caseMineEditable(cur.curCase) : on)?"":"none";
      $("btnBoardCase").style.display = (on&&!mem)?"":"none";
      $("btnAdminMode").style.display = (on||mem)?"none":"";
    },
    adminLogin(){
      if(S9.isAdmin()) return S9.updateAdminUi();
      S9._adminIntent="reveal";
      $("admPw").value="";
      $("adminModal").style.display="flex";
      setTimeout(()=>$("admPw").focus(),100);
    },

    /* ── 고질병(알려진 문제) 등록 UI ── */
    async kiToggle(p){
      const on=$(p+"_ki").checked;
      $(p+"_kiBox").style.display=on?"":"none";
      if(on&&!$(p+"_kiSeries").options.length){
        await loadGens();
        if(!GENS.length) toast("차종·세대 목록을 불러오지 못했습니다 — 태그 없이도 저장은 됩니다");
        const guessText=p==="c"
          ?[(cur.vehicle||{}).maker,(cur.vehicle||{}).model].filter(Boolean).join(" ")
          :((cur.curCase||{}).model||"");
        S9.kiFillSeries(p, kiGuessSeries(guessText));
      }
    },
    kiFillSeries(p, sel){
      const el=$(p+"_kiSeries"); el.innerHTML="";
      el.appendChild(new Option("차종 선택",""));
      [...new Set(GENS.map(g=>g.series))].forEach(sr=>el.appendChild(new Option(sr,sr)));
      if(sel){ el.value=sel; if(el.value!==sel) el.value=""; }
      S9.kiFillGens(p);
    },
    kiFillGens(p, selGen){
      const sr=$(p+"_kiSeries").value, g=$(p+"_kiGen"); g.innerHTML="";
      g.appendChild(new Option("세대 선택",""));
      GENS.filter(x=>!sr||x.series===sr).forEach(x=>
        g.appendChild(new Option(x.title+(x.year_label?" ("+x.year_label+")":""),x.generation_key)));
      if(selGen){ g.value=selGen; if(g.value!==selGen) g.value=""; }
    },
    kiCollectTags(p, tags){
      tags=(tags||[]).filter(t=>t!=="고질병"&&!KI_INTERNAL.test(t));
      if($(p+"_ki").checked){
        tags.push("고질병");
        const gen=$(p+"_kiGen").value, sr=$(p+"_kiSeries").value, lv=$(p+"_kiLevel").value||"주의";
        if(gen) tags.push("gen:"+gen);
        if(sr) tags.push("series:"+sr);
        tags.push("level:"+lv);
      }
      return [...new Set(tags)];
    },
    kiValidate(p, hasCodeOrSymptom, cause, action){
      if(!$(p+"_ki").checked) return true;
      const miss=[];
      if(!hasCodeOrSymptom) miss.push("고장코드 또는 증상");
      if(!cause) miss.push("최종 원인");
      if(!action) miss.push("수리 내용(조치)");
      if(!miss.length) return true;
      return confirm("고질병 초안에 들어갈 항목이 비어 있습니다:\n· "+miss.join("\n· ")
        +"\n\n초안이 이 값들로 만들어집니다. 그대로 저장할까요?");
    },
    async kiRestore(p, tags, modelText){
      const has=(tags||[]).includes("고질병");
      $(p+"_ki").checked=has;
      $(p+"_kiBox").style.display=has?"":"none";
      if(!has) return;
      await loadGens();
      const pick=k=>{const x=(tags||[]).find(v=>v.startsWith(k)); return x?x.slice(k.length):"";};
      let sr=pick("series:"), gen=pick("gen:"), lv=pick("level:")||"주의";
      if(!sr&&gen){ const g=GENS.find(x=>x.generation_key===gen); if(g) sr=g.series; }
      if(!sr) sr=kiGuessSeries(modelText);
      S9.kiFillSeries(p,sr); S9.kiFillGens(p,gen);
      $(p+"_kiLevel").value=(lv==="예방"||lv==="고장")?lv:"주의";
    },

    /* ── 게시판 글 자동 생성 (원본 buildPost 양식 · 증상분류 게시판 연동) ── */
    async makeBoardPost(c){
      const codes=(c.dtc_details&&c.dtc_details.length)?c.dtc_details
        :(c.dtc_codes||[]).map(x=>({code:x,desc:""}));
      const codeList=codes.map(x=>x.code).filter(Boolean);
      const codeStr=codeList.slice(0,3).join(", ");
      const car=c.model||"";
      // 분류 확보: 저장된 값 → 없으면 즉석 AI 분류
      let cat=null;
      if(c.category_code){ await loadCats();
        cat=CATS.find(x=>x.code===c.category_code)
          ||{code:c.category_code,name:c.category_name,url:c.category_url,area:c.category_area||""}; }
      if(!cat){
        toast("AI 증상 분류 중…");
        cat=await classifyCase({title:c.title,model:car,symptom:c.symptom||"",
          occur_cond:c.occur_cond||"",dtc_text:codeList.join(", "),cause:c.cause||"",
          cause_basis:c.cause_basis||"",action:c.action||"",result:c.result||"",
          summary3:c.summary3||"",pitfall:c.pitfall||"",
          keywords:(c.keywords||[]).join(", ")});
      }
      $("bp_title").value="[정비사례] "+(car?car+" ":"")
        +(c.symptom?c.symptom.split("\n")[0].replace(/["\u201C\u201D]/g,"").slice(0,30)+" — ":"")
        +(c.cause||"").slice(0,40)+(codeStr?" ("+codeStr+")":"");
      const lines=[];
      lines.push("■ 차량: "+(car||"—"));
      lines.push("■ 증상: "+(c.symptom||"—")+(c.occur_cond?" (발생 조건: "+c.occur_cond+")":""));
      if(codes.length) lines.push("■ 고장코드:\n"
        +codes.map(x=>x.code+(x.desc?" — "+x.desc:"")).join("\n"));
      lines.push("■ 최종 원인: "+(c.cause||"—"));
      if(c.cause_basis) lines.push("■ 판단 근거: "+c.cause_basis);
      if(c.action) lines.push("■ 수리 내용: "+c.action);
      if((c.parts||[]).length) lines.push("■ 교환 부품: "
        +c.parts.map(p=>p.name+(p.pn?" ("+p.pn+")":"")).join(", "));
      lines.push("■ 결과: "+(c.result||"—"));
      if(c.pitfall) lines.push("■ 오진 방지 포인트: "+c.pitfall);
      if(c.summary3) lines.push("\n"+c.summary3);
      lines.push("\n▶ 전체 진단 기록·사진 보기 (구독 회원 전용):\n"+DIAG_PAGE+"?case="+c.id);
      if(cat) lines.push("\n에스나인정비연구소 — "+(cat.area?cat.area+" > ":"")+cat.name+" 정비사례");
      else lines.push("\n에스나인정비연구소 정비사례");
      const kw=[...(c.keywords||[]),...((c.tags||[]).filter(t=>!KI_INTERNAL.test(t)))];
      if(kw.length) lines.push("\n"+kw.map(t=>"#"+String(t).replace(/\s+/g,"")).join(" "));
      $("bp_body").value=lines.join("\n");
      // 증상 분류별 게시판 주소 버튼
      const btn=$("btnBoardOpen"), info=$("bp_catInfo");
      if(cat&&cat.url){
        btn.dataset.url=cat.url; btn.textContent="게시판 열기 — "+cat.name; btn.style.display="";
        info.innerHTML="🤖 증상 분류: <b style='color:#1B6B47'>"
          +esc((cat.area?cat.area+" > ":"")+cat.name)+"</b> — 아래 버튼으로 해당 분류 게시판이 열립니다.";
        info.style.display="";
      }else{
        btn.style.display="none";
        info.innerHTML=cat?"분류: "+esc(cat.name)+" (게시판 주소 미등록)":"증상 분류를 찾지 못했습니다 — 글은 그대로 사용 가능합니다.";
        info.style.display="";
      }
      const bm=$("boardModal");
      if(bm.parentNode!==document.body) document.body.appendChild(bm);
      bm.style.display="flex";
      bm.scrollTop=0; bm.querySelector(".bm-sheet").scrollTop=0;
    },
    closeBoard(){ $("boardModal").style.display="none"; },
    openBoardUrl(){
      const url=$("btnBoardOpen").dataset.url;
      if(url) window.open(url,"_blank");
      else toast("이 분류의 게시판 주소가 없습니다");
    },
    boardFromSaved(){
      if(!cur.savedCase||!cur.savedCase.id) return toast("먼저 사례를 저장하세요");
      S9.makeBoardPost(cur.savedCase);
    },
    boardFromCase(){
      if(!cur.curCase) return toast("사례를 먼저 여세요");
      S9.makeBoardPost(cur.curCase);
    },
    async copyBoard(fid,label){
      try{ await navigator.clipboard.writeText($(fid).value);
        toast(label+"이(가) 복사되었습니다 — 게시판에 붙여넣으세요"); }
      catch(_){ $(fid).select(); document.execCommand("copy");
        toast(label+" 복사됨"); }
    },

    async shareCase(){
      const sc=cur.savedCase, v=cur.vehicle||{};
      if(!sc||!sc.id) return toast("먼저 사례를 저장하세요");
      const url=SHARE_PAGE+"?case="+sc.id;
      const text="[에스나인 정비 연구소] 정비 결과 안내\n"
        +"차량: "+[v.plate_no,v.model].filter(Boolean).join(" ")+"\n"
        +sc.title+"\n\n"
        +"아래 링크에서 정비 보고서 전체를 확인하실 수 있습니다.\n"+url;
      if(navigator.share){
        try{ await navigator.share({title:"에스나인 정비 결과 안내", text, url}); }catch(_){}
      } else {
        try{ await navigator.clipboard.writeText(text);
          toast("보고서 링크가 복사되었습니다 — 카카오톡 대화창에 붙여넣어 전송하세요"); }
        catch(_){ toast("복사에 실패했습니다"); }
      }
    },

    /* 공유 링크로 접속한 고객용 보고서 화면 */
    async openSharedCase(id){
      const { data:c } = await sb.from("s9d_cases").select("*").eq("id",id).maybeSingle();
      if(!c){ toast("사례를 찾을 수 없습니다"); loadSessions(); return; }
      let ses=null, veh=null;
      if(c.session_id){
        const r1=await sb.from("s9d_sessions").select("*").eq("id",c.session_id).maybeSingle();
        ses=r1.data;
        if(ses&&ses.vehicle_id){
          const r2=await sb.from("s9d_vehicles").select("*").eq("id",ses.vehicle_id).maybeSingle();
          veh=r2.data;
        }
      }
      cur.session=ses||{id:null, symptom:c.symptom, occur_cond:c.occur_cond, status:"done"};
      cur.vehicle=veh||{model:c.model||"", plate_no:"", maker:"", vin:"", made_date:"", engine:""};
      cur.sharedCase=c;
      S9.printReport(null, true);
    },

    /* ── 사례 수정 (관리자) — 비밀번호 게이트 ── */
    openCaseEdit(){
      if(!cur.curCase) return toast("사례를 먼저 여세요");
      if(ME.mode==="member"){ if(caseMineEditable(cur.curCase)) return S9._editReal(); return toast("등록된 뒤에는 직접 고칠 수 없어요 — 보강 요청으로 알려 주세요"); }
      if(S9.isAdmin()) return S9._editReal();
      S9._adminIntent="edit";
      $("admPw").value="";
      $("adminModal").style.display="flex";
      setTimeout(()=>$("admPw").focus(),100);
    },
    confirmAdmin(){
      const pw=adminPw();
      if(!pw){ toast("관리자 비밀번호 설정이 없습니다 — 아임웹 코드 위젯의 설정 줄(diagAdminPw)을 확인하세요"); return; }
      if($("admPw").value.trim()===pw){
        sessionStorage.setItem("s9admin","1");
        $("adminModal").style.display="none";
        toast("관리자 모드 — 이 브라우저 탭에서 유지됩니다");
        S9.updateAdminUi();
        if(S9._adminIntent==="edit") S9._editReal();
        S9._adminIntent=null;
      } else {
        toast("비밀번호가 올바르지 않습니다");
        $("admPw").value=""; $("admPw").focus();
      }
    },
    cancelAdmin(){ $("adminModal").style.display="none"; },
    _editReal(){
      const c=cur.curCase; if(!c) return toast("사례를 먼저 여세요");
      $("e_title").value=c.title||""; $("e_model").value=c.model||"";
      $("e_symptom").value=c.symptom||""; $("e_occ").value=c.occur_cond||"";
      $("e_cause").value=c.cause||""; $("e_basis").value=c.cause_basis||"";
      $("e_action").value=c.action||""; $("e_learn").value=c.learn_reset||"";
      $("e_coding").value=c.coding||"불필요";
      $("e_result").value=c.result||""; $("e_sum3").value=c.summary3||"";
      $("e_pitfall").value=c.pitfall||"";
      $("e_keywords").value=(c.keywords||[]).join(", ");
      $("eCodes").innerHTML="";
      const dts=(c.dtc_details&&c.dtc_details.length)?c.dtc_details
        :(c.dtc_codes||[]).map(x=>({code:x,desc:""}));
      if(dts.length) dts.forEach(d=>S9.addCodeRow(d.code,d.desc||"")); else S9.addCodeRow();
      $("ePartsBox").innerHTML="";
      ((c.parts&&c.parts.length)?c.parts:[{name:"",pn:""}])
        .forEach(p=>S9.addPartRowE(p.name,p.pn));
      cur.editImgs=(c.images||[]).map(x=>typeof x==="string"
        ?{url:x,caption:""}:{url:x.url,caption:x.caption||""});
      S9.renderEImgs();
      S9.kiRestore("e", c.tags||[], c.model||"");
      S9.show("v-caseedit"); window.scrollTo({top:0});
    },
    addCodeRow(code="",desc=""){
      const d=document.createElement("div"); d.className="row"; d.style.marginBottom="6px";
      d.innerHTML='<input type="text" class="ec-code" style="flex:0 0 110px;font-family:var(--mono);font-weight:700;color:#8A6414" placeholder="코드" value="'+esc(code)+'">'
        +'<input type="text" class="ec-desc" placeholder="코드 설명" value="'+esc(desc)+'">'
        +'<button type="button" class="btn" style="flex:0 0 44px" onclick="this.parentNode.remove()">✕</button>';
      $("eCodes").appendChild(d);
    },
    addPartRowE(name="",pn=""){
      const d=document.createElement("div"); d.className="row"; d.style.marginBottom="6px";
      d.innerHTML='<input type="text" class="ep-name" placeholder="부품명" value="'+esc(name)+'">'
        +'<input type="text" class="ep-pn" style="font-family:var(--mono)" placeholder="품번" value="'+esc(pn)+'">'
        +'<button type="button" class="btn" style="flex:0 0 44px" onclick="this.parentNode.remove()">✕</button>';
      $("ePartsBox").appendChild(d);
    },
    renderEImgs(){
      $("eImgs").innerHTML=(cur.editImgs||[]).map((im,i)=>
        '<div class="eimg"><img src="'+im.url+'">'
        +'<input type="text" class="ei-cap" data-i="'+i+'" placeholder="사진 설명 — 검색에 반영됩니다" value="'+esc(im.caption||"")+'">'
        +'<button type="button" class="btn" style="flex:0 0 44px" onclick="S9.removeEImg('+i+')">✕</button></div>'
      ).join("")||'<div class="hint">등록된 사진이 없습니다 — 아래에서 추가하세요.</div>';
    },
    removeEImg(i){
      document.querySelectorAll("#eImgs .ei-cap").forEach(inp=>{
        if(cur.editImgs[+inp.dataset.i]) cur.editImgs[+inp.dataset.i].caption=inp.value; });
      cur.editImgs.splice(i,1); S9.renderEImgs();
    },
    backFromEdit(){ if(cur.curCase) openCase(cur.curCase); else S9.gotoSearch(); },
    async saveCaseEdit(){
      const c=cur.curCase; if(!c) return;
      if(!$("e_title").value.trim()||!$("e_cause").value.trim()||!$("e_result").value.trim())
        return toast("제목·최종 원인·최종 결과는 필수입니다");
      { const codeCnt=[...document.querySelectorAll("#eCodes .ec-code")]
          .filter(i=>i.value.trim()).length;
        if(!S9.kiValidate("e", codeCnt>0||!!$("e_symptom").value.trim(),
          $("e_cause").value.trim(), $("e_action").value.trim())) return; }
      document.querySelectorAll("#eImgs .ei-cap").forEach(inp=>{
        if(cur.editImgs[+inp.dataset.i]) cur.editImgs[+inp.dataset.i].caption=inp.value.trim(); });
      const details=[...document.querySelectorAll("#eCodes .row")].map(r=>({
        code:r.querySelector(".ec-code").value.trim().toUpperCase(),
        desc:r.querySelector(".ec-desc").value.trim()})).filter(x=>x.code);
      const parts=[...document.querySelectorAll("#ePartsBox .row")].map(r=>({
        name:r.querySelector(".ep-name").value.trim(),
        pn:r.querySelector(".ep-pn").value.trim()})).filter(p=>p.name||p.pn);
      const keywords=$("e_keywords").value.split(",").map(s=>s.trim()).filter(Boolean);
      const upd={
        title:$("e_title").value.trim(), model:$("e_model").value.trim(),
        symptom:$("e_symptom").value.trim(), occur_cond:$("e_occ").value.trim(),
        cause:$("e_cause").value.trim(), cause_basis:$("e_basis").value.trim(),
        action:$("e_action").value.trim(), learn_reset:$("e_learn").value.trim(),
        coding:$("e_coding").value, result:$("e_result").value.trim(),
        summary3:$("e_sum3").value.trim(), pitfall:$("e_pitfall").value.trim(),
        keywords, dtc_codes:details.map(d=>d.code),
        dtc_details:details.length?details:null,
        parts:parts.length?parts:null,
        images:(cur.editImgs&&cur.editImgs.length)?cur.editImgs:null,
        tags:S9.kiCollectTags("e", c.tags||[])
      };
      upd.search_text=[upd.title,upd.model,upd.symptom,upd.occur_cond,
        details.map(d=>d.code+" "+d.desc).join(" "),
        upd.cause,upd.cause_basis,upd.action,upd.result,upd.summary3,upd.pitfall,
        keywords.join(" "),parts.map(p=>p.name+" "+p.pn).join(" "),
        (cur.editImgs||[]).map(i=>i.caption).join(" "),
        ((c.followups)||[]).map(f=>f.code+" "+(f.desc||"")).join(" "),
        (upd.tags||[]).join(" ")].filter(Boolean).join(" ");
      const b=$("btnSaveEdit"); b.disabled=true; b.innerHTML='<span class="spin"></span>저장 중…';
      try{
        let { error } = await sb.from("s9d_cases").update(upd).eq("id",c.id);
        if(error && /dtc_details/i.test(error.message)){
          delete upd.dtc_details;
          ({ error } = await sb.from("s9d_cases").update(upd).eq("id",c.id));
          if(!error) toast("저장됨 — 코드 설명은 45번 SQL 실행 후 저장됩니다");
        } else if(!error) toast($("e_ki").checked
          ?"수정 저장됨 — 알려진 문제 초안이 만들어졌습니다 (catalog_known_issues에서 검토 후 게시)"
          :"사례가 수정되었습니다");
        if(error) throw error;
        Object.assign(c, upd);
        openCase(c);
      }catch(e){ toast("저장 실패: "+e.message); }
      b.disabled=false; b.textContent="수정 저장";
    },

    async printReport(phase, viewOnly){
      if(!cur.session) return;
      const isP1 = phase==="p1";
      if(!viewOnly) toast((isP1?"1차 ":"")+"보고서 준비 중…");
      const v=cur.vehicle, s=cur.session;
      let entries=[];
      if(s.id){
        const r=await sb.from("s9d_entries").select("*")
          .eq("session_id",s.id).order("created_at");
        entries=r.data||[];
      }
      if(isP1) entries=entries.filter(e=>["dtc","testplan","opinion","note","circuit"].includes(e.kind));
      let c=null;
      if(!isP1){
        if(cur.sharedCase){ c=cur.sharedCase; cur.sharedCase=null; }
        else if(s.id){
          const r=await sb.from("s9d_cases").select("*").eq("session_id",s.id).limit(1);
          c=(r.data&&r.data[0])||null;
        }
      }
      const KIND2={dtc:"고장코드",testplan:"1차 점검·테스트플랜",opinion:"1차 점검 소견",
        circuit:"회로도·자료",guide:"자문·방향제시",repair:"2차 점검·수리",
        note:"메모",case_ref:"유사사례"};
      const dt=x=>new Date(x).toLocaleString("ko-KR",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"});
      const today=new Date().toLocaleDateString("ko-KR",{year:"numeric",month:"long",day:"numeric"});

      const allCodes=[...new Map(entries.flatMap(e=>e.codes||[]).map(x=>[x.code,x])).values()];
      let mainCodes=allCodes.filter(x=>x.status!=="later");
      let laterCodes=allCodes.filter(x=>x.status==="later");
      if(!mainCodes.length && c){
        if((c.dtc_details||[]).length) mainCodes=c.dtc_details;
        else if((c.dtc_codes||[]).length) mainCodes=c.dtc_codes.map(x=>({code:x,desc:""}));
      }
      if(!laterCodes.length && c && (c.followups||[]).length)
        laterCodes=c.followups.map(x=>typeof x==="string"?{code:x,desc:""}:x);
      const codeTable=(list,blue)=>`<table class="rp-list${blue?" bl":""}">
        <tr><th style="width:30mm">코드</th><th>내용</th></tr>`+
        list.map(x=>`<tr><td><span class="rp-code${blue?" bl":""}">${esc(x.code)}</span></td><td>${esc(x.desc||"")}</td></tr>`).join("")+`</table>`;

      const tests=entries.filter(e=>e.kind!=="dtc"&&e.kind!=="opinion");
      const ops=entries.filter(e=>e.kind==="opinion");
      const photoCards=tests.filter(e=>e.image_url).map(e=>`
        <div class="rp-ph"><img src="${e.image_url}">
          <div class="rp-cap">${esc(e.content||"점검 사진")}</div>
          <div class="rp-tm">${esc(e.author||"")} · ${dt(e.created_at)}</div></div>`).join("");
      const textLines=tests.filter(e=>!e.image_url&&e.content).map(e=>`
        <div class="rp-tl">· ${esc(e.content)} <span class="rp-tm">${dt(e.created_at)}</span></div>`).join("");
      const opsHtml=ops.map(e=>`
        <div class="rp-op"><div class="rp-tm" style="margin-bottom:2px">${esc(e.author||"미기입")} · ${dt(e.created_at)}</div>${esc(e.content||"")}</div>`).join("");

      const evHtml=entries.map(e=>{
        let body="";
        if(e.kind==="case_ref"){ body=`<div class="rp-txt">📎 유사사례: ${esc((e.content||"|").split("|")[0])}</div>`; }
        else{
          if(e.codes?.length) body+=`<div class="rp-chips">`+e.codes.map(x=>
            `<span class="rp-chip${x.status==='later'?' cl':''}"><b>${esc(x.code)}</b>${x.desc?" "+esc(x.desc):""}</span>`).join("")+`</div>`;
          else if(e.content) body+=`<div class="rp-txt">${esc(e.content)}</div>`;
          if(e.image_url) body+=`<img src="${e.image_url}">`;
        }
        return `<div class="rp-ev"><div class="rp-evh"><span class="rp-k ${e.kind}">${KIND2[e.kind]||e.kind}</span>
          <span class="rp-w">${esc(e.author||"미기입")}</span><span class="rp-t">${dt(e.created_at)}</span></div>${body}</div>`;
      }).join("");

      const partRows=((c&&c.parts)||[]).map(p=>
        `<tr><td>${esc(p.name)}</td><td class="rp-mono">${esc(p.pn)}</td></tr>`).join("");
      const caseHtml = c ? `
        <h2><span>04.</span>사례 요약</h2>
        ${c.summary3?`<div class="rp-sum">${esc(c.summary3)}</div>`:""}
        <table class="rp-info">
          <tr><th>최종 원인</th><td>${esc(c.cause||"—")}</td></tr>
          ${c.cause_basis?`<tr><th>판단 근거</th><td>${esc(c.cause_basis)}</td></tr>`:""}
          <tr><th>수리 내용</th><td>${esc(c.action||"—")}</td></tr>
          ${c.learn_reset?`<tr><th>학습값 초기화</th><td>${esc(c.learn_reset)}</td></tr>`:""}
          ${c.coding?`<tr><th>코딩/프로그래밍</th><td>${esc(c.coding)}</td></tr>`:""}
          <tr><th>최종 결과</th><td>${esc(c.result||"—")}</td></tr>
        </table>
        ${partRows?`<h3>교환 부품 · 품번</h3><table class="rp-list"><tr><th>부품명</th><th>품번</th></tr>${partRows}</table>`:""}
        ${c.pitfall?`<div class="rp-pit">⚠ 오진 방지 포인트 — ${esc(c.pitfall)}</div>`:""}
        ${(c.followups||[]).length?`<h3>추후 수리 포인트 (고객 안내)</h3><table class="rp-list bl"><tr><th style="width:30mm">코드</th><th>내용</th></tr>${c.followups.map(f=>`<tr><td><span class="rp-code bl">${esc(f.code)}</span></td><td>${esc(f.desc||"")}</td></tr>`).join("")}</table>`:""}` : "";

      const custBox=`<div class="rp-cust"><span class="rp-cq">“</span><div>
        <div class="rp-cl">고객님께서 말씀해 주신 증상</div>
        <div class="rp-ct">${esc(s.symptom||"—")}</div>
        ${s.occur_cond?`<div class="rp-cc">발생 조건 · ${esc(s.occur_cond)}</div>`:""}</div></div>`;

      const infoRows=`
        <tr><th>차명</th><td>${esc(v.model||"—")}</td></tr>
        <tr><th>최초 제작자</th><td>${esc(v.maker||"—")}</td></tr>
        <tr><th>제작년월 / 원동기</th><td>${esc([v.made_date,v.engine].filter(Boolean).join(" / ")||"—")}</td></tr>
        ${(s.diag_tool||s.diag_cond)?`<tr><th>진단 장비/조건</th><td>${esc([s.diag_tool,s.diag_cond].filter(Boolean).join(" · "))}</td></tr>`:""}`;

      const body = isP1 ? `
        ${custBox}
        <h2><span>01.</span>차량 정보</h2>
        <table class="rp-info">${infoRows}</table>
        <h2><span>02.</span>고장코드 진단 결과</h2>
        ${mainCodes.length?`<div class="rp-sub">이번 증상 관련 고장코드 · ${mainCodes.length}건</div>${codeTable(mainCodes,false)}`:`<div class="rp-tl">관련 고장코드 없음</div>`}
        ${laterCodes.length?`<div class="rp-sub bl">추후 수리 포인트 · ${laterCodes.length}건</div>
        <div class="rp-note">아래 항목은 이번 증상·수리 범위와 별개로 확인된 사항입니다. 향후 점검·수리를 권장드립니다.</div>
        ${codeTable(laterCodes,true)}`:""}
        <h2><span>03.</span>1차 점검 내용</h2>
        ${textLines||""}
        ${photoCards?`<div class="rp-grid">${photoCards}</div>`:""}
        ${(!textLines&&!photoCards)?`<div class="rp-tl">점검 기록 없음</div>`:""}
        <h2><span>04.</span>1차 점검 소견</h2>
        ${opsHtml||`<div class="rp-tl">소견 기록 없음</div>`}` : `
        <h2><span>01.</span>차량 · 진단 개요</h2>
        <table class="rp-info">${infoRows}
          <tr><th>고객 표현</th><td>${esc(s.symptom||"—")}</td></tr>
          ${s.occur_cond?`<tr><th>발생 조건</th><td>${esc(s.occur_cond)}</td></tr>`:""}
        </table>
        <h2><span>02.</span>고장코드 (${mainCodes.length+laterCodes.length}건)</h2>
        ${mainCodes.length?codeTable(mainCodes,false):""}
        ${laterCodes.length?`<div class="rp-sub bl">추후 수리 포인트</div>${codeTable(laterCodes,true)}`:""}
        ${entries.length?`<h2><span>03.</span>진단 기록</h2>${evHtml}`:""}
        ${(!entries.length && c && (c.images||[]).length)?`<h2><span>03.</span>점검 · 수리 사진</h2>
        <div class="rp-grid">${(c.images||[]).map(x=>typeof x==="string"?{url:x}:x).map(im=>
          `<div class="rp-ph"><img src="${im.url}"><div class="rp-cap">${esc(im.caption||"점검 사진")}</div></div>`).join("")}</div>`:""}
        ${caseHtml}`;

      $("rptRoot").innerHTML=`
        <div class="rp-band">
          <div><div class="rp-eye">S9 AUTOMOTIVE RESEARCH LAB</div>
          <div class="rp-tit">에스나인 정비 연구소</div></div>
          <div class="rp-doc"><b>${isP1?"1차 진단 보고서":"차량 진단 보고서"}</b>
          <span>발행일 ${today}${isP1?"":" · 상태 "+(STATUS[s.status]||s.status)}</span></div>
        </div>
        <div class="rp-plate"><div class="h">S9 LAB</div><div class="n">${esc(v.plate_no||"—")}</div></div>
        <div class="rp-vin">${v.vin?"VIN "+esc(v.vin):""}</div>
        ${body}
        <div class="rp-foot"><span>에스나인 정비 연구소 · Vehicle Diagnostic Record</span>
          <span>${esc(v.plate_no||"")} · ${today}</span></div>`;

      const rpt=document.getElementById("rptRoot");
      if(rpt.parentNode!==document.body) document.body.appendChild(rpt);
      window.onafterprint=()=>document.body.classList.remove("s9printing");
      const imgs=[...rpt.querySelectorAll("img")];
      await Promise.all(imgs.map(im=>im.complete?Promise.resolve():new Promise(r=>{im.onload=im.onerror=r;})));
      if(viewOnly){
        rpt.classList.add("view");
        try{
          document.body.prepend(rpt);
          [...document.body.children].forEach(el=>{
            if(el!==rpt && !["SCRIPT","STYLE","LINK"].includes(el.tagName))
              el.style.setProperty("display","none","important");
          });
          document.body.style.background="#fff";
        }catch(_){}
        if(!rpt.querySelector(".rp-actions"))
          rpt.insertAdjacentHTML("afterbegin",
            `<div class="rp-actions"><button onclick="document.body.classList.add('s9printing');window.print()">📄 PDF 저장 · 인쇄</button></div>`);
        window.scrollTo(0,0);
        return;
      }
      document.body.classList.add("s9printing");
      toast("인쇄 창에서 '배경 그래픽'을 체크하면 컬러가 완벽하게 담깁니다");
      setTimeout(()=>window.print(), 300);
    },

    async search(){
      const q=$("q").value.trim(); if(!q) return toast("검색어를 입력하세요");
      const box=$("caseList"); box.innerHTML='<div class="hint">검색 중…</div>';
      const { data, error } = await sb.from("s9d_cases").select("*")
        .ilike("search_text","%"+q+"%")
        .order("created_at",{ascending:false}).limit(30);
      if(error){ box.innerHTML='<div class="hint">검색 실패: '+esc(error.message)+'</div>'; return; }
      if(!data.length){ box.innerHTML='<div class="hint">일치하는 사례가 없습니다. 코드 표기(P0301)나 다른 증상 표현으로 다시 검색해 보세요.</div>'; return; }
      box.innerHTML=data.map(c=>`
        <div class="sess" data-id="${c.id}">
          <div><div style="font-weight:800;font-size:14px;color:#153D2B">${esc(c.title)}</div>
          <div class="s">${esc(c.model||"")} · ${(c.dtc_codes||[]).slice(0,4).join(" ")} · ${new Date(c.created_at).toLocaleDateString("ko-KR")}</div></div>
          <span class="badge done">사례</span>
        </div>`).join("");
      box.querySelectorAll(".sess").forEach(el=>el.onclick=()=>{
        openCase(data.find(x=>x.id===el.dataset.id));
      });
    },

    async attachCase(){
      const c=cur.curCase; if(!c || !cur.session) return;
      await addEntry({kind:"case_ref", content:c.title+"|"+c.id});
      S9._attach=false; $("btnAttach").style.display="none";
      S9.show("v-sess"); toast("유사사례가 진단 기록에 첨부되었습니다");
    }
  };

  async function addEntry(row){
    if(!cur.session) return toast("먼저 진단을 시작하세요");
    row.session_id=cur.session.id; row.author=who();
    const { error } = await sb.from("s9d_entries").insert(row);
    if (error) return toast("기록 실패: "+error.message);
    toast(row.author==="미기입"
      ?"기록되었습니다 — 상단 '내 이름'을 입력하면 작성자가 표시됩니다"
      :"기록되었습니다");
    loadTimeline("timeline", cur.session.id, true);
  }

  function renderStatus(){
    const s=cur.session.status;
    const b=$("h_status"); b.className="badge "+s; b.textContent=STATUS[s]||s;
    $("btnDone").style.display   = s==="done"?"none":"";
    $("btnReview").style.display = s==="open"?"":"none";
    if(s==="done"){ $("btnPhase2").style.display="none"; $("phase2Card").style.display="none"; }
    else { $("btnPhase2").style.display = $("phase2Card").style.display===""?"none":""; }
  }
  function openSession(ses, veh){
    cur.session=ses; cur.vehicle=veh;
    $("h_plate").textContent = veh.plate_no||"번호 미상";
    $("h_vin").textContent   = veh.vin?"VIN "+veh.vin:"";
    $("h_meta").innerHTML    = [veh.model,veh.maker,veh.made_date,veh.engine]
      .filter(Boolean).map(x=>"<span>"+esc(x)+"</span>").join("");
    $("h_symptom").innerHTML =
      "<b style='color:var(--green);font-size:12px;letter-spacing:1px'>고객 표현</b><br>"+
      esc(ses.symptom||"기재 없음")+
      (ses.occur_cond? "<div style='margin-top:6px;font-size:12.5px;color:var(--dim)'>발생 조건: "+esc(ses.occur_cond)+"</div>":"")+
      ((ses.diag_tool||ses.diag_cond)? "<div style='font-size:12.5px;color:var(--dim)'>진단: "+esc([ses.diag_tool,ses.diag_cond].filter(Boolean).join(" · "))+"</div>":"");
    renderStatus();
    $("doneCard").style.display="none"; cur.savedCase=null;
    if(ses.status==="done"){
      sb.from("s9d_cases").select("id,title,cause,summary3,result")
        .eq("session_id",ses.id).order("created_at",{ascending:false}).limit(1)
        .then(({data})=>{ if(data&&data[0]){ cur.savedCase=data[0]; $("doneCard").style.display=""; }});
    }
    S9.show("v-sess"); loadTimeline("timeline", ses.id, true);
  }

  async function loadTimeline(boxId, sessionId, clickable){
    const { data } = await sb.from("s9d_entries").select("*")
      .eq("session_id",sessionId).order("created_at");
    const box=$(boxId);
    if(!data?.length){ box.innerHTML='<div class="hint">기록이 없습니다.</div>'; return; }
    box.innerHTML=data.map(e=>{
      const t=new Date(e.created_at).toLocaleString("ko-KR",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"});
      let body="";
      if(e.kind==="case_ref"){
        const [title,id]=(e.content||"|").split("|");
        body=`<span class="caselink" data-case="${esc(id)}">📎 ${esc(title)}</span>`;
      } else {
        if(e.codes?.length) body+=e.codes.map(c=>
          `<span class="dtc${c.status==='later'?' later':''}"><code>${esc(c.code)}</code>${c.desc?`<i>${esc(c.desc)}</i>`:""}${c.status==='later'?`<i style="font-weight:700">· 추후</i>`:""}</span>`).join("");
        else if(e.content) body+=`<div class="body">${esc(e.content)}</div>`;
        if(e.image_url) body+=`<img src="${e.image_url}" loading="lazy">`;
      }
      return `<div class="ev k-${e.kind}">
        <span class="when">${t}</span><span class="who">${esc(e.author||"미기입")}</span><br>
        <span class="tag">${KIND[e.kind]||e.kind}</span>${body}</div>`;
    }).join("");
    if(boxId==="timeline"){
      const tps=data.filter(e=>e.kind==="testplan"||e.kind==="opinion");
      if(tps.length){
        $("tpCnt").textContent="("+tps.length+"건)";
        $("tpList").innerHTML=tps.map(e=>`
          <div style="font-size:12.5px;color:#374151;padding:4px 0;border-bottom:1px solid var(--soft);display:flex;gap:6px;align-items:baseline">
            <span style="flex:0 0 auto;color:${e.kind==='opinion'?'#0D9488':'var(--blue)'};font-weight:800;font-size:10.5px">${e.kind==='opinion'?'소견':'점검'}</span>
            <span style="flex:1">${e.image_url?'📷 ':''}${esc((e.content||'사진 기록').slice(0,70))}</span>
            <span style="flex:0 0 auto;font-size:10px;color:#9AA3AB;font-family:var(--mono)">${new Date(e.created_at).toLocaleTimeString("ko-KR",{hour:"2-digit",minute:"2-digit"})}</span>
          </div>`).join("");
        $("tpPanel").style.display="";
      } else $("tpPanel").style.display="none";
      const all=[...new Map(data.flatMap(e=>e.codes||[]).map(c=>[c.code,c])).values()];
      if(all.length){
        $("codeCnt").textContent="("+all.length+"건)";
        $("codeChips").innerHTML=all.map(c=>
          `<span class="dtc${c.status==='later'?' later':''}"><code>${esc(c.code)}</code>${c.desc?`<i>${esc(c.desc)}</i>`:""}</span>`).join("");
        $("codePanel").style.display="";
      } else $("codePanel").style.display="none";
      const later=[...new Map(data.flatMap(e=>(e.codes||[]).filter(c=>c.status==="later"))
        .map(c=>[c.code,c])).values()];
      cur._later=later;
      if(later.length){
        $("laterList").innerHTML=later.map(c=>
          `<span class="dtc later"><code>${esc(c.code)}</code>${c.desc?`<i>${esc(c.desc)}</i>`:""}</span>`).join("");
        $("laterBox").style.display="";
      } else $("laterBox").style.display="none";
    }
    if(clickable) box.querySelectorAll(".caselink").forEach(el=>el.onclick=async ()=>{
      const { data:c } = await sb.from("s9d_cases").select("*").eq("id",el.dataset.case).single();
      if(c) openCase(c);
    });
  }

  function openCase(c){
    cur.curCase=c;
    const partsHtml=(c.parts||[]).map(p=>
      `<div style="font-size:13.5px">· ${esc(p.name)} <code style="font-family:var(--mono);color:#8A6414">${esc(p.pn)}</code></div>`).join("");
    const dts=(c.dtc_details&&c.dtc_details.length)?c.dtc_details
      :(c.dtc_codes||[]).map(x=>({code:x}));
    const cimgs=(c.images||[]).map(x=>typeof x==="string"?{url:x}:x);
    const imgsHtml=cimgs.length?`<b>사진</b><div class="cimgs">${cimgs.map(im=>
      `<figure><img src="${im.url}" loading="lazy">${im.caption?`<figcaption>${esc(im.caption)}</figcaption>`:""}</figure>`).join("")}</div>`:"";
    $("caseBody").innerHTML=`
      <div style="font-weight:800;font-size:17px;color:#153D2B;margin-bottom:6px">${esc(c.title)}</div>
      <div>${dts.map(d=>`<span class="dtc"><code>${esc(d.code)}</code>${d.desc?`<i>${esc(d.desc)}</i>`:""}</span>`).join("")}</div>
      ${c.summary3?`<div style="background:var(--green-bg);border-radius:10px;padding:10px 12px;margin-top:8px;font-size:13.5px;white-space:pre-wrap">${esc(c.summary3)}</div>`:""}
      <b>차종</b>${esc(c.model||"—")}
      <b>고객 표현</b>${esc(c.symptom||"—")}
      ${c.occur_cond?`<b>발생 조건</b>${esc(c.occur_cond)}`:""}
      <b>최종 원인</b>${esc(c.cause||"—")}
      ${c.cause_basis?`<b>판단 근거</b>${esc(c.cause_basis)}`:""}
      ${partsHtml?`<b>교환 부품 · 품번</b>${partsHtml}`:""}
      <b>수리 내용</b>${esc(c.action||"—")}
      ${c.learn_reset?`<b>학습값 초기화</b>${esc(c.learn_reset)}`:""}
      ${c.coding?`<b>코딩/프로그래밍</b>${esc(c.coding)}`:""}
      <b>최종 결과</b>${esc(c.result||"—")}
      ${c.pitfall?`<b>오진 방지 포인트</b><span style="color:#B4540A">${esc(c.pitfall)}</span>`:""}
      ${(c.followups||[]).length?`<b>추후 수리 포인트</b>${c.followups.map(f=>`<span class="dtc later"><code>${esc(f.code)}</code>${f.desc?`<i>${esc(f.desc)}</i>`:""}</span>`).join("")}`:""}
      ${imgsHtml}
      <div class="tags" style="margin-top:10px">${[...(c.keywords||[]),...((c.tags||[]).filter(t=>!KI_INTERNAL.test(t)))].map(t=>`<span>#${esc(t)}</span>`).join("")}</div>`;
    $("btnAttach").style.display = S9._attach ? "" : "none";
    S9.updateAdminUi();
    caseState(c);
    S9.show("v-case");
    if(c.session_id) loadTimeline("caseTl", c.session_id, false);
    else $("caseTl").innerHTML='<div class="hint">연결된 진단 기록이 없습니다.</div>';
  }

  document.querySelectorAll("#v-home .chips button").forEach(b=>b.onclick=()=>{
    document.querySelectorAll("#v-home .chips button").forEach(x=>x.classList.remove("on"));
    b.classList.add("on"); cur.filter=b.dataset.f; loadSessions();
  });
  async function loadSessions(){
    let q=sb.from("s9d_sessions").select("*, s9d_vehicles(*)")
      .order("created_at",{ascending:false}).limit(30);
    if(cur.filter) q=q.eq("status",cur.filter);
    const { data }=await q;
    const box=$("sessList");
    if(!data?.length){ box.innerHTML='<div class="hint">해당하는 진단이 없습니다. 새 진단을 시작해 보세요.</div>'; return; }
    box.innerHTML=data.map(s=>{
      const v=s.s9d_vehicles||{};
      return `<div class="sess" data-id="${s.id}">
        <div><div class="p">${esc(v.plate_no||"번호 미상")}</div>
        <div class="s">${esc(v.model||"")} · ${esc((s.symptom||"").slice(0,20))} · ${new Date(s.created_at).toLocaleDateString("ko-KR")}</div></div>
        <span class="badge ${s.status}">${STATUS[s.status]||s.status}</span></div>`;
    }).join("");
    box.querySelectorAll(".sess").forEach(el=>el.onclick=()=>{
      const s=data.find(x=>x.id===el.dataset.id); openSession(s, s.s9d_vehicles);
    });
  }

  $("filePlate").onchange=e=>{ cur.imgs.plate=e.target.files[0];
    $("shotPlate").classList.add("done"); $("shotPlate").innerHTML="<b>✓ 번호판</b>촬영 완료"; };
  $("fileVin").onchange=e=>{ cur.imgs.vin=e.target.files[0];
    $("shotVin").classList.add("done"); $("shotVin").innerHTML="<b>✓ 차대번호</b>촬영 완료"; };
  $("fileDtc").onchange=async e=>{
    const f=e.target.files[0]; if(!f) return;
    toast("고장코드 인식 중…");
    try{
      const url=await uploadImage(f,"dtc");
      const r=await callFn({images:[await fileToB64(f)], mode:"dtc"});
      const cds=(r.codes||[]).map(c=>({code:c.code,desc:c.desc||"",status:"main"}));
      await addEntry({kind:"dtc", content:r.raw_text||null,
        codes:cds.length?cds:null, image_url:url});
    }catch(err){ toast("인식 실패: "+err.message); }
    e.target.value="";
  };
  $("eImgFile").onchange=async e=>{
    const files=[...e.target.files]; if(!files.length) return;
    toast("사진 업로드 중…");
    for(const f of files){
      try{ const url=await uploadImage(f,"case");
        (cur.editImgs=cur.editImgs||[]).push({url,caption:""}); }
      catch(err){ toast("업로드 실패: "+err.message); }
    }
    S9.renderEImgs(); e.target.value="";
    toast("사진이 추가되었습니다 — 설명을 입력해 주세요");
  };
  $("filePh2").onchange=e=>{
    const f=e.target.files[0]; if(!f) return;
    if(!cur.session) return toast("먼저 진단을 시작하세요");
    S9.openImg(f,"repair"); e.target.value="";
  };
  $("fileTest").onchange=e=>{
    const f=e.target.files[0]; if(!f) return;
    if(!cur.session) return toast("먼저 진단을 시작하세요");
    S9.openImg(f,"testplan"); e.target.value="";
  };
  // 🖼 앨범(저장된 사진) 입력 — 촬영 입력과 동일하게 처리
  [["filePlate","filePlateG"],["fileVin","fileVinG"],["fileDtc","fileDtcG"],
   ["fileTest","fileTestG"],["filePh2","filePh2G"]].forEach(([cam,gal])=>{
    $(gal).onchange = e => $(cam).onchange(e);
  });
  // 고장코드 칸: 진단기 캡처 이미지 붙여넣기 → AI 코드 인식 (촬영과 동일)
  $("in_dtc").addEventListener("paste", async ev=>{
    const item=[...(ev.clipboardData?.items||[])].find(i=>i.type.startsWith("image/"));
    if(!item) return;                 // 텍스트 붙여넣기는 그대로
    ev.preventDefault();
    if(!cur.session) return toast("먼저 진단을 시작하세요");
    toast("고장코드 인식 중…");
    try{
      const f=item.getAsFile();
      const url=await uploadImage(f,"dtc");
      const r=await callFn({images:[await fileToB64(f)], mode:"dtc"});
      $("in_dtc").value="";
      const cds=(r.codes||[]).map(c=>({code:c.code,desc:c.desc||"",status:"main"}));
      await addEntry({kind:"dtc", content:r.raw_text||null,
        codes:cds.length?cds:null, image_url:url});
    }catch(err){ toast("인식 실패: "+err.message); }
  });

  [["in_test","testplan"],["in_guide","guide"],["in_ph2","repair"]].forEach(([id,kind])=>{
    $(id).addEventListener("paste", async ev=>{
      const item=[...(ev.clipboardData?.items||[])].find(i=>i.type.startsWith("image/"));
      if(!item) return;
      ev.preventDefault();
      if(!cur.session) return toast("먼저 진단을 시작하세요");
      const boxTxt=$(id).value.trim();
      S9.openImg(item.getAsFile(), kind);
      if(boxTxt){ $("imgCaption").value=boxTxt; $(id).value=""; }
    });
  });
  $("q").addEventListener("keydown", e=>{ if(e.key==="Enter") S9.search(); });

  const esc=s=>String(s??"").replace(/[&<>"']/g,
    c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

  document.querySelectorAll("#occChips button").forEach(b=>b.onclick=()=>b.classList.toggle("on"));

  /* ── 사진 확대 보기 (라이트박스) — body 직속 + 높은 z-index (아임웹 transform 회피) ── */
  let lbEl=null, lbList=[], lbIdx=0;
  function lbEnsure(){
    if(lbEl) return;
    lbEl=document.createElement("div");
    lbEl.id="s9Lightbox";
    lbEl.style.cssText="position:fixed;inset:0;z-index:2147483100;background:rgba(10,18,14,.93);"
      +"display:none;flex-direction:column;align-items:center;justify-content:center;"
      +"padding:18px;box-sizing:border-box;font-family:Pretendard,-apple-system,sans-serif";
    lbEl.innerHTML='<button data-x style="position:absolute;top:14px;right:14px;width:42px;height:42px;border-radius:50%;border:0;background:rgba(255,255,255,.16);color:#fff;font-size:19px;cursor:pointer;font-weight:700">✕</button>'
      +'<button data-p style="position:absolute;left:6px;top:50%;transform:translateY(-50%);width:40px;height:64px;border:0;border-radius:10px;background:rgba(255,255,255,.13);color:#fff;font-size:24px;cursor:pointer">‹</button>'
      +'<button data-n style="position:absolute;right:6px;top:50%;transform:translateY(-50%);width:40px;height:64px;border:0;border-radius:10px;background:rgba(255,255,255,.13);color:#fff;font-size:24px;cursor:pointer">›</button>'
      +'<img style="max-width:94vw;max-height:76vh;object-fit:contain;border-radius:10px;box-shadow:0 10px 40px rgba(0,0,0,.5)">'
      +'<div data-c style="color:#fff;font-size:14.5px;font-weight:700;margin-top:12px;text-align:center;max-width:90vw;line-height:1.5"></div>'
      +'<div data-i style="color:#ffffff99;font-size:12px;margin-top:4px;font-family:monospace"></div>';
    document.body.appendChild(lbEl);
    lbEl.addEventListener("click",e=>{
      if(e.target.hasAttribute("data-x")||e.target===lbEl) lbClose();
      else if(e.target.hasAttribute("data-p")) lbMove(-1);
      else if(e.target.hasAttribute("data-n")) lbMove(1);
    });
    document.addEventListener("keydown",e=>{
      if(!lbEl||lbEl.style.display==="none") return;
      if(e.key==="Escape") lbClose();
      else if(e.key==="ArrowLeft") lbMove(-1);
      else if(e.key==="ArrowRight") lbMove(1);
    });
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
  function lbMove(d){ if(!lbList.length) return; lbIdx=(lbIdx+d+lbList.length)%lbList.length; lbShow(); }
  function lbClose(){ if(lbEl) lbEl.style.display="none"; }
  function lbOpen(list, idx){ lbEnsure(); lbList=list; lbIdx=Math.max(0,idx); lbShow(); lbEl.style.display="flex"; }
  function lbCapOf(im){
    const f=im.closest("figure"); if(f){const c=f.querySelector("figcaption"); if(c) return c.textContent.trim();}
    const ph=im.closest(".rp-ph"); if(ph){const c=ph.querySelector(".rp-cap"); if(c) return c.textContent.trim();}
    const ev=im.closest(".rp-ev"); if(ev){const t=ev.querySelector(".rp-txt"); if(t) return t.textContent.trim().slice(0,140);}
    const tv=im.closest(".ev"); if(tv){const t=tv.querySelector(".body"); if(t) return t.textContent.trim().slice(0,140);}
    return im.alt||"";
  }
  document.addEventListener("click", e=>{
    const img=e.target.closest&&e.target.closest("#rptRoot img, #caseBody .cimgs img, #s9diag .ev img");
    if(!img) return;
    const scope=img.closest(".rp-grid")||img.closest(".cimgs")||img.closest("#rptRoot")||img.closest("#caseBody")||img.parentNode;
    const imgs=[...scope.querySelectorAll("img")];
    lbOpen(imgs.map(im=>({url:im.src, caption:lbCapOf(im)})), imgs.indexOf(img));
  });

  /* ── [v17] 역할에 따른 화면: S9 로그인 문 · 내가 올린 사례 · 관리자 검수 (정비사례 유료 구독 설계 · 2027-01-02) ──
     · 이용권 회원(무제한 · 열람권): 자기가 올린 진단 · 사례만 보고, 저장한 사례는 검수 대기로 들어간다.
     · S9지점 · 현황판 직원: 지금처럼 S9 자체 자료를 본다(회원이 올린 것은 보이지 않는다).
     · 검수 관리자: 전부 보고, 회원이 올린 사례를 「정비사례로 등록」하거나 사유를 적어 「반려」한다.
     · 화면이 가리는 것은 보기 편하게 하는 것일 뿐이다. 무엇을 읽고 쓸 수 있는지는 DB(행 보안 정책)가 로그인 토큰의 주인으로 정한다. */
  const URL_PAY="https://s9a.co.kr/1532/?idx=440", URL_CASES="https://s9a.co.kr/cases";
  const RV_STATE={ wait:"검수 대기", rejected:"반려", registered:"등록 · 정리 중", published:"게시됨", selling:"판매 중", internal:"내부 자료" };
  let MY=new Map(), RV=new Map(), gateView="", seenSig="";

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
      ME={ mode:"legacy", role:"none", why:"", pass:"", locked:false };      // 서버에 역할 함수가 아직 없다 → v16 과 똑같이 동작
    } else ME={ mode:"gate", role:"none", why:"err", pass:"", locked:true };
    seenSig=G.sig();
    return ME;
  }

  function buildRoleUi(){
    $("s9diag").insertAdjacentHTML("afterbegin",
      '<div id="s9-diag-page" class="no-print"><div id="s9who" style="display:none"></div><div id="s9gate" style="display:none"></div></div>');
    $("v-home").querySelector(".chips").insertAdjacentHTML("beforebegin", '<div class="card" id="rvPanel" style="display:none;margin-top:12px"></div>');   // 진단 목록의 거르기 단추 위에
    $("q").closest(".card").insertAdjacentHTML("beforebegin", '<div class="card" id="myCases" style="display:none"></div>');
    $("caseBody").insertAdjacentHTML("beforebegin", '<div class="card" id="caseState" style="display:none"></div>');
  }

  function whoBar(note){
    const box=$("s9who"), x=G.sess();
    if(ME.mode==="legacy"||ME.mode==="gate"){ box.style.display="none"; box.innerHTML=""; return; }
    const tag = ME.role==="admin"?"검수 관리자":ME.role==="staff"?"S9지점"
      :ME.role==="member"?("이용권 회원 · "+(ME.pass==="full"?"무제한":"열람권"))
      :ME.why==="pw"?"처음 비밀번호를 아직 바꾸지 않았어요":ME.why==="pass"?"이용권 없음":ME.why==="member"?"S9 회원 계정이 아니에요":"";
    let h="";
    if(x) h='<div class="s9g-line"><span>S9 로그인 <b>'+esc(x.m||"")+'</b>'+(tag?' <span class="s9g-tag" data-role="'+esc(ME.role)+'">'+esc(tag)+'</span>':'')+'</span>'
      +'<button type="button" class="s9g-lk" onclick="S9.gateLogout()">로그아웃</button></div>';
    else h='<div class="s9g-line"><span>S9 로그인을 하면 저장하는 진단 · 사례에 올린 사람이 기록돼요. 곧 S9 로그인 뒤에만 열리게 바뀝니다.</span>'
      +'<button type="button" class="s9g-lk" data-s9-login onclick="S9.gateOpen()">S9 로그인</button></div>';
    if(ME.mode==="member") h+='<div class="s9g-sub">내가 올린 진단 · 사례만 보여요. 저장한 사례는 관리자 검수 뒤 정비사례로 등록되고, 판매가 승인되면 내 기여로 잡혀요.</div>';
    if(note) h+='<div class="s9g-sub s9g-warn">'+esc(note)+' <button type="button" class="s9g-lk" onclick="location.reload()">새로고침</button></div>';
    box.innerHTML=h; box.style.display="";
  }

  function gateShow(kind, msg){
    gateView=kind;
    const box=$("s9gate"), x=G.sess(), mail=(x&&x.m)||"";
    const er='<div class="s9g-er" id="gateErr" role="alert">'+esc(msg||"")+'</div>';
    const close = ME.mode==="gate" ? "" : '<button type="button" class="btn ghost" onclick="S9.gateClose()">닫기</button>';
    let h="";
    if(kind==="login") h='<b class="s9g-t">S9 로그인</b>'
      +'<div class="hint" style="margin:2px 0 6px">정비 진단실은 S9 회원 로그인 뒤에 열려요. 내 기여 카드 · 자료 올리기와 같은 계정이에요(사이트 로그인과는 따로예요).</div>'
      +'<label>아이디(이메일)</label><input type="email" id="gateMail" autocomplete="username">'
      +'<label>비밀번호</label><input type="password" id="gatePw" autocomplete="current-password" onkeydown="if(event.key===\'Enter\')S9.gateLogin()">'
      +er+'<div class="row" style="margin-top:10px">'+close+'<button type="button" class="btn primary" id="btnGate" onclick="S9.gateLogin()">로그인</button></div>'
      +'<div class="hint">이용권(열람권 · 정기 구독) 회원과 S9지점에 열려 있어요. 비밀번호를 잊었으면 PC 화면 왼쪽 「S9 회원」 카드에서 다시 정할 수 있어요.</div>';
    else if(kind==="pw") h='<b class="s9g-t">비밀번호를 먼저 바꿔 주세요</b>'
      +'<div class="hint" style="margin:2px 0 6px"><b>'+esc(mail)+'</b> 계정이 처음 비밀번호 상태예요. 새 비밀번호(6자 이상)를 정하면 바로 이어져요.</div>'
      +'<label>새 비밀번호</label><input type="password" id="gatePw" autocomplete="new-password">'
      +'<label>한 번 더</label><input type="password" id="gatePw2" autocomplete="new-password" onkeydown="if(event.key===\'Enter\')S9.gateSetPw()">'
      +er+'<div class="row" style="margin-top:10px"><button type="button" class="btn ghost" onclick="S9.gateLogout()">다른 계정으로</button>'
      +'<button type="button" class="btn primary" id="btnGate" onclick="S9.gateSetPw()">비밀번호 바꾸기</button></div>';
    else if(kind==="pass") h='<b class="s9g-t">정비 진단실은 이용권이 있는 회원과 S9지점에 열려 있어요.</b>'
      +'<div class="hint" style="margin:2px 0 6px">지금 로그인한 계정(<b>'+esc(mail)+'</b>)에는 이용권이 없어요. 열람권이나 정기 구독이 있으면 진단을 기록하고 정비사례를 올릴 수 있어요.</div>'
      +'<div class="row" style="margin-top:10px"><button type="button" class="btn ghost" onclick="S9.gateLogout()">다른 계정으로</button>'
      +'<a class="btn primary s9g-a" href="'+URL_PAY+'" target="_blank" rel="noopener">열람권 결제하기</a></div>'
      +'<button type="button" class="btn" style="margin-top:8px" onclick="location.reload()">다시 확인</button>';
    else if(kind==="member") h='<b class="s9g-t">이 로그인은 S9 회원 계정이 아니에요.</b>'
      +'<div class="hint" style="margin:2px 0 6px">지금 로그인한 계정: <b>'+esc(mail||"-")+'</b>. S9 회원 계정으로 다시 로그인해 주세요.</div>'
      +'<div class="row" style="margin-top:10px"><button type="button" class="btn primary" onclick="S9.gateLogout()">다른 계정으로</button></div>';
    else h='<b class="s9g-t">서버에 닿지 못했어요.</b><div class="hint" style="margin:2px 0 6px">잠시 뒤에 다시 눌러 주세요.</div>'
      +'<div class="row" style="margin-top:10px"><button type="button" class="btn primary" onclick="location.reload()">다시 시도</button></div>';
    box.innerHTML='<div class="card s9g" data-gate="'+esc(kind)+'">'+h+'</div>'; box.style.display="";
    $("s9diag").classList.toggle("s9-gated", ME.mode==="gate");
    const f=box.querySelector(kind==="login"?"#gateMail":"#gatePw"); if(f){ try{ f.focus({preventScroll:true}); }catch(_){} }
  }
  function gateErr(msg, busy){ const el=$("gateErr"); if(el) el.textContent=msg||""; const b=$("btnGate"); if(b) b.disabled=!!busy; }

  Object.assign(S9, {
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
    gateLogout(){ G.drop(); location.reload(); },

    /* 내가 올린 사례 (회원) */
    async openMine(id){
      const { data:c } = await sb.from("s9d_cases").select("*").eq("id",id).maybeSingle();
      if(!c) return toast("사례를 열 수 없어요");
      openCase(c);
    },
    async resubmit(){
      const c=cur.curCase; if(!c) return;
      const b=$("btnResubmit"); if(b) b.disabled=true;
      const { data, error } = await sb.rpc("s9d_case_resubmit",{ p_case_id:c.id });
      if(error||!data||!data.ok){ if(b) b.disabled=false;
        return toast(data&&data.why==="state"?"이미 검수 대기 중이거나 등록된 사례예요":data&&data.why==="pass"?"이용권이 있어야 다시 낼 수 있어요":"다시 내지 못했어요 — 잠시 뒤에 다시 해 주세요"); }
      await loadMine(); caseState(c);                       // 화면을 먼저 고친 뒤에 알린다
      toast("다시 냈어요 — 관리자가 확인합니다");
    },

    /* 관리자 검수: 정비사례로 등록 · 반려(사유) · 검수 대기로 되돌림 */
    rvReject(){ const f=$("rvForm"); if(f){ f.style.display=""; const t=$("rvReason"); if(t) t.focus(); } },
    async rvAct(action){
      const c=cur.curCase; if(!c) return;
      let reason=null;
      if(action==="reject"){
        reason=($("rvReason").value||"").trim();
        if(reason.length<2) return toast("반려 사유를 적어 주세요 — 올린 회원에게 보입니다");
      }
      const { data, error } = await sb.rpc("s9d_case_review",{ p_case_id:c.id, p_action:action, p_reason:reason });
      if(error||!data||!data.ok){
        const w=data&&data.why;
        await loadReview(); caseState(c);
        toast(w==="selling"?"판매 중인 사례예요 — 먼저 정비사례 화면에서 판매를 끈 뒤에 바꿀 수 있어요"
          :w==="state"?"이미 처리된 사례예요 — 목록을 다시 불러왔어요":w==="admin"?"검수 관리자 계정만 할 수 있어요"
          :w==="reason"?"반려 사유를 2자 이상 적어 주세요":"처리하지 못했어요 — 잠시 뒤에 다시 해 주세요");
        return;
      }
      await loadReview(); caseState(c);                     // 화면을 먼저 고친 뒤에 알린다
      toast(action==="register"?"정비사례로 등록했어요 — 공개 글 정리와 판매 승인은 정비사례 검수에서 이어집니다"
        :action==="reject"?"반려했어요 — 올린 회원에게 사유가 보입니다":"검수 대기로 되돌렸어요");
    }
  });

  async function loadMine(){
    MY=new Map();
    const box=$("myCases");
    if(ME.mode!=="member"){ box.style.display="none"; return; }
    const { data, error } = await sb.rpc("s9d_my_cases",{ p_limit:100 });
    const list=(!error&&data&&data.ok&&Array.isArray(data.list))?data.list:[];
    list.forEach(x=>MY.set(x.id, x));
    const n=k=>list.filter(x=>x.state===k).length;
    box.innerHTML='<div class="s9g-h"><b>내가 올린 사례 '+list.length+'건</b>'
      +(list.length?'<span>검수 대기 '+n("wait")+' · 반려 '+n("rejected")+' · 등록 '+(n("registered")+n("published"))+' · 판매 중 '+n("selling")+'</span>':'')+'</div>'
      +(list.length?list.map(x=>'<div class="sess" data-id="'+esc(x.id)+'"><div>'
          +'<div style="font-weight:800;font-size:14px;color:#153D2B">'+esc(x.title||"(제목 없음)")+'</div>'
          +'<div class="s">'+esc(x.model||"")+' · '+new Date(x.created_at).toLocaleDateString("ko-KR")
          +(x.state==="rejected"&&x.reason?' · 사유: '+esc(x.reason):'')+(x.credited?' · 내 기여로 인정':'')+(x.requests?' · 보강 요청 '+x.requests+'건':'')+'</div></div>'
          +'<span class="badge rv-'+esc(x.state)+'">'+esc(RV_STATE[x.state]||x.state)+(x.resubmitted?' · 다시 냄':'')+'</span></div>').join("")
        :'<div class="hint">아직 올린 사례가 없어요. 「진단 목록」에서 새 진단을 시작하거나 아래 단추로 정리해 둔 자료(PPT · PDF · 사진)를 올릴 수 있어요.</div>')
      +'<div class="hint" style="margin-top:10px">검수를 마친 다른 정비사례는 <a href="'+URL_CASES+'" target="_blank" rel="noopener">정비사례 검색</a>에서 볼 수 있어요.</div>';
    box.style.display="";
    box.querySelectorAll(".sess").forEach(el=>el.onclick=()=>S9.openMine(el.dataset.id));
  }

  async function loadReview(){
    RV=new Map();
    const box=$("rvPanel");
    if(ME.role!=="admin"){ box.style.display="none"; return; }
    const { data, error } = await sb.rpc("s9d_review_queue",{ p_state:null, p_limit:300 });
    const list=(!error&&data&&data.ok&&Array.isArray(data.list))?data.list:[];
    list.forEach(x=>RV.set(x.id, x));
    const wait=list.filter(x=>x.state==="wait");
    if(!list.length){ box.style.display="none"; box.innerHTML=""; return; }
    box.innerHTML='<div class="s9g-h"><b>회원이 올린 사례 · 검수 대기 '+wait.length+'건</b><span>등록 '+list.filter(x=>x.state==="registered").length
      +' · 반려 '+list.filter(x=>x.state==="rejected").length+'</span></div>'
      +(wait.length?wait.map(x=>'<div class="sess" data-id="'+esc(x.id)+'"><div>'
          +'<div style="font-weight:800;font-size:14px;color:#153D2B">'+esc(x.title||"(제목 없음)")+'</div>'
          +'<div class="s">'+esc(x.model||"")+' · 올린 회원 '+esc(x.uploader||"-")+' · '+new Date(x.created_at).toLocaleDateString("ko-KR")
          +' · 기록 '+(x.entries||0)+' · 사진 '+(x.photos||0)+(x.resubmitted&&x.reason?' · 지난 반려 사유: '+esc(x.reason):'')+'</div></div>'
          +'<span class="badge rv-wait">'+(x.resubmitted?'다시 냄':'검수 대기')+'</span></div>').join("")
        :'<div class="hint">검수를 기다리는 사례가 없어요.</div>');
    box.style.display="";
    box.querySelectorAll(".sess").forEach(el=>el.onclick=()=>S9.openMine(el.dataset.id));
  }

  /* 사례를 열었을 때 맨 위의 상태 칸: 회원에게는 검수 상태, 관리자에게는 검수 단추 */
  function caseState(c){
    const box=$("caseState"); box.style.display="none"; box.innerHTML="";
    if(!c) return;
    if(ME.mode==="member"){
      const x=MY.get(c.id); if(!x) return;
      const say={ wait:"관리자가 확인하고 있어요. 그동안 내용을 고칠 수 있어요.",
        rejected:"아래 사유를 보고 내용을 고친 뒤 「다시 내기」를 눌러 주세요.",
        registered:"검수를 통과했어요. 공개 글과 회원 전용 내용을 정리하고 있어요.",
        published:"공개 요약이 게시됐어요. 판매 승인을 기다리고 있어요.",
        selling:"회원 전용 내용이 판매 중이에요."+(x.credited?" 내 기여로 인정됐어요.":""),
        internal:"" }[x.state]||"";
      box.innerHTML='<div class="s9g-h"><b>내가 올린 사례</b><span class="badge rv-'+esc(x.state)+'">'+esc(RV_STATE[x.state]||x.state)+(x.resubmitted?' · 다시 냄':'')+'</span></div>'
        +'<div class="hint" style="margin-top:4px">'+esc(say)+'</div>'
        +(x.state==="rejected"?'<div class="s9g-reason"><b>반려 사유</b>'+esc(x.reason||"")+'</div>'
          +'<button type="button" class="btn primary" id="btnResubmit" style="margin-top:10px" onclick="S9.resubmit()">고쳤어요 — 다시 내기</button>':'');
      box.style.display=""; return;
    }
    if(ME.role==="admin"){
      const x=RV.get(c.id); if(!x) return;
      const st=x.state, sell=x.sellable===true;
      box.innerHTML='<div class="s9g-h"><b>회원이 올린 사례 · 검수</b><span class="badge rv-'+esc(st)+'">'+esc(RV_STATE[st]||st)+(x.resubmitted?' · 다시 냄':'')+'</span></div>'
        +'<div class="hint" style="margin-top:4px">올린 회원 '+esc(x.uploader||"-")+(x.decided_name?' · 마지막 처리 '+esc(x.decided_name):'')
        +(x.pub?' · 정비사례 '+esc(x.pub==="published"?"게시":x.pub==="hold"?"제외":"초안")+(sell?' · 판매 중':''):'')+(x.credited?' · 기여 인정됨':'')+'</div>'
        +(x.reason?'<div class="s9g-reason"><b>'+(st==="rejected"?"반려 사유":"지난 반려 사유")+'</b>'+esc(x.reason)+'</div>':'')
        +'<div class="hint">차량번호 · 차대번호 · 고객 정보는 이 화면(내부)에서만 보입니다. 정비사례로 정리할 때 공개 · 회원 전용 내용에서 뺍니다.</div>'
        +'<div class="row" style="margin-top:10px">'
        +(st==="wait"?'<button type="button" class="btn" onclick="S9.rvReject()">반려</button><button type="button" class="btn primary" onclick="S9.rvAct(\'register\')">정비사례로 등록</button>'
          :st==="registered"?'<button type="button" class="btn" onclick="S9.rvAct(\'reopen\')">검수 대기로 되돌림</button><button type="button" class="btn" onclick="S9.rvReject()">반려</button>'
          :'<button type="button" class="btn" onclick="S9.rvAct(\'reopen\')">검수 대기로 되돌림</button>')+'</div>'
        +'<div id="rvForm" style="display:none;margin-top:8px"><label>반려 사유 — 올린 회원에게 그대로 보입니다</label>'
        +'<textarea id="rvReason" style="min-height:60px" maxlength="500" placeholder="예) 점검 사진과 작업 후 확인 결과가 없어 판단하기 어렵습니다. 사진을 더해 다시 내 주세요."></textarea>'
        +'<button type="button" class="btn primary" style="margin-top:8px" onclick="S9.rvAct(\'reject\')">이 사유로 반려</button></div>';
      box.style.display="";
    }
  }
  const caseMineEditable = c => { const x=c&&MY.get(c.id); return ME.mode==="member" && !!x && (x.state==="wait"||x.state==="rejected"); };

  /* 회원에게 맞지 않는 것(게시판 글 · 고객 공유 링크 · 고질병 등록 · 관리자 비밀번호)을 가리고 문구를 바꾼다 */
  function applyRole(){
    const mem=ME.mode==="member";
    $("s9diag").classList.toggle("s9-member", mem);
    if(mem){
      $("nav-search").textContent="내가 올린 사례";
      const v=$("v-search"), set=(sel,t)=>{ const e=v.querySelector(sel); if(e) e.textContent=t; };
      set(".eyebrow","MY CASES — 내가 올린 사례"); set(".h1","내가 올린 사례");
      set(".sub","내가 올린 사례와 검수 상태예요. 아래 검색은 내가 올린 사례 안에서 찾습니다.");
      const hint=$("caseList").querySelector(".hint"); if(hint) hint.textContent="코드나 증상으로 내가 올린 사례를 찾을 수 있어요.";
      const up=v.querySelector("button[onclick*='diag_data_backup']"); if(up) up.textContent="＋ 정리해 둔 자료로 정비사례 올리기 (PPT · PDF · 사진)";
      const hs=$("v-home").querySelector(".sub"); if(hs) hs.textContent="진단을 시작하면 기록이 쌓이고, 완료하면 사례가 됩니다. 저장한 사례는 관리자 검수 뒤 정비사례로 등록돼요.";
      const dc=$("doneCard"), db=dc.querySelector("b"), dh=dc.querySelector(".hint");
      if(db) db.textContent="✅ 사례가 접수되었습니다"; if(dh) dh.textContent="관리자 검수 뒤 정비사례로 등록됩니다. 검수 상태는 「내가 올린 사례」에서 볼 수 있어요.";
      const ee=$("v-caseedit").querySelector(".eyebrow"); if(ee) ee.textContent="CASE EDIT — 내가 올린 사례";
      $("v-new").querySelector(".sub").insertAdjacentHTML("afterend",
        '<div class="hint s9g-priv">차량번호 · 차대번호는 본인과 S9 검수 관리자만 볼 수 있고, 정비사례로 등록될 때는 빠집니다. 사진에 고객의 이름 · 연락처가 보이면 가리고 올려 주세요.</div>');
    }
    whoBar();
  }

  /* 다른 곳(내 기여 카드 · 다른 탭)에서 로그인 · 로그아웃했을 때: 막힌 화면이면 바로 다시 열고, 작업 중인 화면이면 알리기만 한다(적던 내용을 지우지 않는다) */
  function watchLogin(){
    const s=G.sig(); if(s===seenSig) return; seenSig=s;
    if(ME.mode==="legacy") return;
    if(ME.mode==="gate") return location.reload();
    whoBar("로그인 상태가 바뀌었어요. 저장하기 전에 새로고침해 주세요.");
  }
  setInterval(watchLogin, 1500);
  window.addEventListener("storage", e=>{ if(!e||e.key==="s9_member_session_v1"||e.key===null) watchLogin(); });

  async function boot(){
    buildRoleUi();
    await whoAmI();
    $("s9diag").setAttribute("data-s9-mode", ME.mode);
    if(ME.mode==="gate"){ whoBar(); return gateShow(ME.why==="pw"?"pw":ME.why==="pass"?"pass":ME.why==="member"?"member":ME.why==="err"?"err":"login"); }
    applyRole();
    // ?case= 접속 시 보고서 미리보기 (내부 확인용 — 고객 공유는 SHARE_PAGE 사용)
    const qs=new URLSearchParams(location.search), caseParam=qs.get("case");
    if(caseParam&&ME.mode!=="member") return S9.openSharedCase(caseParam);
    loadSessions(); loadCats(); loadReview();
    if(ME.mode==="member"){
      await loadMine();
      if(caseParam) S9.openMine(caseParam);                 // 회원: 고객용 보고서 대신 자기 사례 화면으로 연다
      else if(qs.get("view")==="mine") S9.gotoSearch(false);
    }
  }
  boot();
  }

  /* supabase-js 가 없으면 먼저 불러온 뒤 main 실행 */
  function fail(msg) {
    var w = document.createElement("div");
    w.setAttribute("style", "max-width:640px;margin:12px auto;padding:12px 16px;border:1px solid #fca5a5;border-radius:8px;background:#fef2f2;color:#991b1b;font-size:14px;line-height:1.5");
    w.textContent = msg; root.insertBefore(w, root.firstChild);
  }
  function start() {
    try { main(); }
    catch (e) { fail("정비 진단실을 시작하지 못했습니다: " + (e && e.message || e)); if (window.console) console.error(e); }
  }
  if (window.supabase && window.supabase.createClient) return start();
  var s = document.createElement("script");
  s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
  s.onload = start;
  s.onerror = function () { fail("서버 연결 모듈(supabase-js)을 불러오지 못했습니다. 새로고침해 주세요."); };
  document.head.appendChild(s);
})();

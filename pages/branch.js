/* S9 지점 전용 페이지 — jsDelivr 로더용 (원본 s9 지점전용 페이지_s9team_2612 · 옮김 2026-12-15)
   아임웹 코드 위젯에는 아래 2줄만 둡니다. (2026-12-28 부터 커밋 고정 — @main 은 jsDelivr 퍼지 뒤에도 갱신이 늦어 배지 반영이 안 됐음)
     <div id="s9-branch" data-branch=""></div>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@<커밋 해시>/pages/branch.js"></script>
   · 반영: git push → 위젯 src 의 커밋 해시를 새 해시로 바꿔 게시 (CSS 는 같은 커밋에서 자동으로 따라옴)
   · data-branch 에 지점명(예: "강남점")을 넣으면 헤더에 표시, 비우면 "지점 전용 페이지"
   · 접근 제한은 아임웹 회원 등급(페이지 접근 권한)으로 처리합니다. 이 파일 자체에는 잠금이 없습니다.
   · 링크를 추가·수정하려면 아래 MARKUP 의 <ul class="bay"> 안 <li> 를 복사해 고치면 됩니다.
   · 회원 기여 현황(운영진 전용 · 2027-01-01): /s9team?view=contrib 로 열면 메뉴 대신 그 화면을 보입니다. 화면은 같은 커밋의 branch-contrib.js.
   (예전 방식: @main + purge.jsdelivr.net — 더 쓰지 않음) */
(function () {
  'use strict';
  var cs = document.currentScript;
  var base = (cs && cs.src) ? cs.src.replace(/[^\/?#]*([?#].*)?$/, '') : 'https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/';

  var root = document.getElementById('s9-branch');
  if (!root) {
    root = document.createElement('div'); root.id = 's9-branch';
    (cs && cs.parentNode ? cs.parentNode : document.body).insertBefore(root, cs || null);
  }

  if (!document.querySelector('link[data-s9-branch-css]')) {
    var link = document.createElement('link');
    var ver = ((cs && cs.src || '').match(/[?&]v=([^&#]+)/) || [])[1] || '';   // 위젯 src 의 ?v= 를 CSS 에도 붙여 함께 새로 고침
    link.rel = 'stylesheet'; link.href = base + 'branch.css' + (ver ? '?v=' + ver : ''); link.setAttribute('data-s9-branch-css', '');
    document.head.appendChild(link);
  }

  var MARKUP = `<main class="hub">
  <header class="top">
    <h1>S9 지점</h1>
    <p class="sub"><span id="s9Branch">지점 전용 페이지</span><span class="date" id="s9Date"></span></p>
  </header>

  <h2>근태</h2>
  <ul class="bay">
    <li>
      <a href="https://s9a.co.kr/pit_stop">
        <span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><rect x="7" y="13" width="3" height="3" rx=".6" fill="currentColor" stroke="none"/></svg></span>
        <span class="txt"><span class="t">연차 작성</span><span class="d">연차 신청과 잔여 연차 확인</span></span>
        <span class="chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></span>
      </a>
    </li>
    <li>
      <a href="https://s9a.co.kr/worklog">
        <span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v4.8l3 1.8"/></svg></span>
        <span class="txt"><span class="t">작업시간 기록</span><span class="d">작업 시작과 종료 시간 기록</span></span>
        <span class="chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></span>
      </a>
    </li>
  </ul>

  <h2>가격표</h2>
  <ul class="bay">
    <li>
      <a href="https://s9a.co.kr/315">
        <span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9-9-9z"/><circle cx="7.5" cy="7.5" r="1.4"/></svg></span>
        <span class="txt"><span class="t">범용 가격표</span><span class="d">전 지점 공통 정비 가격</span></span>
        <span class="chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></span>
      </a>
    </li>
    <li>
      <a href="https://s9a.co.kr/s9price">
        <span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 3h15l1.5 4H3z"/><path d="M3 7a3 3 0 0 0 6 0a3 3 0 0 0 6 0a3 3 0 0 0 6 0"/><path d="M5 10.5V20h14v-9.5"/><path d="M10 20v-5h4v5"/></svg></span>
        <span class="txt"><span class="t">지점별 가격표</span><span class="d">지점마다 다른 가격 확인</span></span>
        <span class="chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></span>
      </a>
    </li>
  </ul>

  <h2>운영</h2>
  <ul class="bay">
    <li>
      <a href="https://s9a.co.kr/s9am_admin">
        <span class="ic admin"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="15" r="4.5"/><path d="M11.2 11.8L20 3M16.5 6.5l2.5 2.5M14 9l2 2"/></svg></span>
        <span class="txt"><span class="t">이용권 관리자</span><span class="d"><span class="badge">관리자</span>회원별 이용권 부여와 끄기</span></span>
        <span class="chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></span>
      </a>
    </li>
    <li>
      <a href="https://s9a.co.kr/s9pic">
        <span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.7"/><path d="M21 16l-5-5-8 8"/></svg></span>
        <span class="txt"><span class="t">운영 정보 이미지 저장</span><span class="d">사이트 운영에 쓰는 이미지 보관</span></span>
        <span class="chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></span>
      </a>
    </li>
    <li>
      <a href="https://s9a.co.kr/video_manual">
        <span class="ic admin"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M8 5v4M16 5v4"/><path d="M10.5 11.5v5l4-2.5z" fill="currentColor" stroke="none"/></svg></span>
        <span class="txt"><span class="t">작업영상 관리자</span><span class="d"><span class="badge">관리자</span>작업 영상 등록과 관리</span></span>
        <span class="chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></span>
      </a>
    </li>
    <li>
      <a href="https://s9a.co.kr/s9review">
        <span class="ic admin"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v12H8l-4 4z"/><path d="M8.5 11l2.5 2.5 4.5-5"/></svg></span>
        <span class="txt"><span class="t">데이터 검수함<span class="cnt" id="s9ReviewCnt" hidden></span></span><span class="d"><span class="badge">관리자</span>회원 제안·AI 질문 등록 · 작업시간 변경요청 승인</span></span>
        <span class="chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></span>
      </a>
    </li>
    <li>
      <a href="https://s9a.co.kr/s9team?view=contrib">
        <span class="ic admin"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8.5" cy="8" r="3.2"/><path d="M2.5 19.5c0-3.2 2.7-5.3 6-5.3s6 2.1 6 5.3"/><path d="M17.5 19.5v-5M21 19.5v-9"/></svg></span>
        <span class="txt"><span class="t">회원 기여 현황</span><span class="d"><span class="badge">운영진</span>S9지점·회원별 기여와 XIO 이수 확인</span></span>
        <span class="chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></span>
      </a>
    </li>
  </ul>

  <h2>경영 보고</h2>
  <ul class="bay">
    <li>
      <a href="https://s9a.co.kr/s9_cfo_daily">
        <span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18"/><path d="M8 3v4M16 3v4"/><path d="M9 15l2 2 4-4"/></svg></span>
        <span class="txt"><span class="t">일일결산 입력</span><span class="d">매일 마감 · 담당 항목 입력 (직접·붙여넣기·사진)</span></span>
        <span class="chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></span>
      </a>
    </li>
    <li>
      <a href="https://s9a.co.kr/s9_cfo">
        <span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 17.5V20a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-2.5"/><path d="M12 15V4"/><path d="M8 8l4-4 4 4"/><path d="M7 12h10"/></svg></span>
        <span class="txt"><span class="t">CFO 보고 업로드</span><span class="d">주간 현금 · 월말 결산 파일 올리기</span></span>
        <span class="chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></span>
      </a>
    </li>
    <li>
      <a href="https://s9a.co.kr/s9_cfo_admin">
        <span class="ic admin"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 15.5v-3M12 15.5v-6M17 15.5v-9"/></svg></span>
        <span class="txt"><span class="t">CFO 관리자</span><span class="d"><span class="badge">관리자</span>일일·주간·월말 확인 · 월간 리뷰 · KPI</span></span>
        <span class="chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></span>
      </a>
    </li>
  </ul>

  <footer class="foot">
    <p>이 페이지 주소는 지점 외부에 공유하지 마세요.</p>
  </footer>
</main>`;
  root.innerHTML = MARKUP;

  var branchName = (root.getAttribute('data-branch') || window.S9_BRANCH_NAME || '').trim();
  document.getElementById('s9Branch').textContent = branchName || '지점 전용 페이지';
  try {
    document.getElementById('s9Date').textContent =
      new Intl.DateTimeFormat('ko-KR', { month: 'long', day: 'numeric', weekday: 'long' }).format(new Date());
  } catch (e) {}

  var S9SB = 'https://sdzcpjogqvhqkrbvzoxx.supabase.co', S9KEY = 'sb_publishable_LyJzLPc51UEWHtPtLJqqIg_ugA1D_78';   // Supabase 주소와 공개 키 — 아래 검수함 배지와 회원 기여 현황 화면이 함께 쓴다

  /* 회원 기여 현황 (2027-01-01) — 운영진 전용 화면
     · 주소 /s9team?view=contrib 로 열면 메뉴 대신 이 화면을 보인다 (「운영」 목록의 회원 기여 현황 줄이 이 주소).
     · 화면은 같은 커밋의 branch-contrib.js 가 그린다. 로그인(S9 회원 로그인)과 운영진 확인은 그 파일과 서버(member-profile)가 한다.
     · 여기서는 자리(#s9-contrib)를 만들고 파일을 부르기만 한다. 파일을 못 불러와도 「지점 메뉴로」 링크는 남는다. */
  (function () {
    var view = ''; try { view = new URLSearchParams(location.search).get('view') || ''; } catch (e) {}
    if (view !== 'contrib') return;
    var hub = root.querySelector('.hub'), top = hub && hub.querySelector('.top'); if (!top) return;
    while (top.nextSibling) hub.removeChild(top.nextSibling);
    hub.classList.add('slim');
    var back = document.createElement('p'); back.className = 'back';
    back.innerHTML = '<a href="https://s9a.co.kr/s9team">\u2190 지점 메뉴로</a>';
    hub.appendChild(back);
    var box = document.createElement('section'); box.id = 's9-contrib'; box.textContent = '불러오는 중…';
    root.appendChild(box);
    var v = ((cs && cs.src || '').match(/[?&]v=([^&#]+)/) || [])[1] || '';
    var sc = document.createElement('script');
    sc.src = base + 'branch-contrib.js' + (v ? '?v=' + v : '');
    sc.setAttribute('data-s9-contrib', ''); sc.setAttribute('data-sb', S9SB); sc.setAttribute('data-key', S9KEY);
    sc.onerror = function () { box.textContent = '화면 파일을 불러오지 못했어요. 새로 고침해 주세요.'; };
    document.head.appendChild(sc);
  })();

  /* 데이터 검수함 대기 건수 배지 (2026-12-28)
     · 검수함(/s9review)에서 S9 회원 로그인을 한 직원 계정이 이 브라우저에 남아 있을 때만 표시 — 같은 저장 키(s9_member_session_v1)
     · 직원이 아니거나 로그인이 없으면 조용히 생략. 실패해도 메뉴에는 영향 없음 */
  (function () {
    var SB = S9SB, KEY = S9KEY, LS = 's9_member_session_v1';
    var el = document.getElementById('s9ReviewCnt'); if (!el) return;
    var x = null; try { x = JSON.parse(localStorage.getItem(LS) || 'null'); } catch (e) {}
    if (!x || !x.a) return;
    function session() {
      if (x.e - 60 > Date.now() / 1000) return Promise.resolve(x.a);
      if (!x.r) return Promise.resolve('');
      return fetch(SB + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: { 'Content-Type': 'application/json', 'apikey': KEY }, body: JSON.stringify({ refresh_token: x.r }) })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (!j || !j.access_token) return '';
          var y = { a: j.access_token, r: j.refresh_token, e: Math.floor(Date.now() / 1000) + (j.expires_in || 3600), m: (j.user && j.user.email) || x.m || '' };
          try { localStorage.setItem(LS, JSON.stringify(y)); } catch (e) {}
          return y.a;
        }).catch(function () { return ''; });
    }
    session().then(function (t) {
      if (!t) return;
      return fetch(SB + '/functions/v1/review', { method: 'POST', headers: { 'Content-Type': 'application/json', 'apikey': KEY }, body: JSON.stringify({ action: 'count', session: t }) })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (!j || !j.ok) return;
          var n = (j.pending | 0), c = (j.changes | 0), m = (j.member | 0);
          var parts = [];
          if (n) parts.push('대기 ' + n + (m ? ' · 회원 ' + m : ''));
          if (c) parts.push('변경요청 ' + c);
          el.textContent = parts.length ? parts.join(' · ') : '대기 없음';
          el.className = 'cnt' + ((n || c) ? ' hot' : '');
          el.hidden = false;
          if (n || c) { var a = el.closest('a'); if (a) a.setAttribute('href', 'https://s9a.co.kr/s9review' + (!n && c ? '?tab=changes' : '')); }
        });
    }).catch(function () {});
  })();
})();

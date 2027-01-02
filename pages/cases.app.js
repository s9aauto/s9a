/* 고장코드별 정비사례(/cases) — 게시글 아래 "회원 전용 전체 내용" 칸 (로더 cases.js 가 이 파일을 부름)
   · 공개 글(게시판 본문)은 그대로 두고, 그 아래에 회원 전용 내용을 서버 함수 case-view 에서 받아 그립니다.
   · 유료 내용은 서버가 회원과 열람권을 확인한 뒤에만 줍니다. 이 파일은 받은 것만 그립니다(화면에서 숨기는 방식이 아님).
   · 로그인은 정비제원 페이지와 같은 S9 회원 계정을 씁니다(브라우저 저장 키가 같아 한 번 로그인하면 함께 통합니다).
     정기구독 회원은 구독자만 열리는 페이지(/s9_sub)의 키로 확인하고 따로 로그인하지 않습니다.
   · 주소: /cases/?bmode=view&idx=(게시글 번호) 에서 동작합니다. /cases/?s9case=(번호) 는 게시글 없이 한 건을 보는 확인용입니다.
   · 이 파일에 비밀값은 없습니다(KEY 는 공개용 키).
   · 고친 뒤: push → 5분쯤 뒤 https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/cases.app.js
   v1 2026-12-27 · v1.1 같은 날: 확인용 주소의 공개 항목 제목 크기 고침 · v1.2: 확인용 주소에서 내려갈 때 상단 메뉴에 가리지 않게
   v1.3 2027-01-01: 직원용 보강 칸. 직원 계정으로 로그인하면 "검수 중" 사례 아래에 빠진 내용을 채우는 칸이 나옵니다.
     직원인지는 서버 함수 case-fix 가 로그인 토큰으로 확인합니다. 직원이 적은 내용은 회원에게 바로 나가지 않습니다.
     /cases/?s9fix=list 는 보강할 사례 목록(직원만), 주소 끝의 &s9fix=1 은 판매 중인 사례에서도 보강 칸을 엽니다.
     보강 칸 맨 위의 「차량 확인용」에는 그 사례의 차량번호·차대번호가 나옵니다(직원에게만, 서버가 직원 확인 뒤에만 보냄. 화면은 저장하지 않음).
     직원이 아닌 사람에게 달라지는 것은 "검수 중" 글 아래의 「직원 로그인」 한 줄뿐입니다. 바꾼 곳은 [v1.3] 으로 표시했습니다.
   v1.4 2027-01-01: (대표 지시) ① "직원"을 "관리자"로 — 보강 칸은 검수함에 들어가는 관리자 계정에만 나옵니다(확인은 서버 함수 case-fix).
     ② 복사한 사진을 글 칸에서 Ctrl+V 로 붙이기 ③ 붙인 사진 지우기(「삭제」를 두 번 누르면 파일까지 지움)
     ④ 이 사례에 저장된 사진을 답에 연결(사진과 답의 연결고리). 바꾼 곳은 [v1.4] 로 표시했습니다.
   v1.5 2027-01-01: (대표 지시) 정비사례로 부족한 사례를 관리자가 반려하거나 제외할 수 있습니다(되돌릴 수 있음).
     제외한 사례는 회원과 방문자에게 보이지 않고, 관리자는 보강 목록에서 열어 되살립니다. 바꾼 곳은 [v1.5] 로 표시했습니다.
   v1.6 2027-01-01: (대표 지시) 확인용 주소의 「증상별 페이지 보기」 링크를 본문과 다른 색으로 그리고, 누르면 새 창에서 엽니다.
     바꾼 곳은 [v1.6] 으로 표시했습니다.
   v1.7 2027-01-01: (대표 지시) ① 사진 위치: 관리자가 보강 칸의 「사진 위치와 설명」에서 사진마다 넣을 칸과 설명을 정하면
     회원 전용 내용의 그 칸 안에 사진이 나옵니다(저장은 서버 함수 case-fix 가 관리자 확인 뒤에 함).
     ② 사진을 누르면 새 창 대신 이 화면 위에 크게 띄웁니다. ③ 확인용 주소와 보강 목록에서는 이 쪽의 게시판 목록을 가립니다(지우지 않음).
     바꾼 곳은 [v1.7] 로 표시했습니다.
   v1.8 2027-01-01: (대표 알림 22:46) 판매 중인 사례에서도 관리자로 로그인하면 보강 칸이 열립니다(주소에 &s9fix=1 이 없어도).
     관리자가 아닌 계정은 한 번 확인한 뒤 이 창에서는 다시 묻지 않습니다. 내용이 열린 화면에 로그인이 안 돼 있으면 맨 아래에 「관리자 로그인」이 나옵니다.
     바꾼 곳은 [v1.8] 로 표시했습니다.
   v1.9 2027-01-02: (대표 지시 12:24) 판매 중인 사례의 잠긴 화면(로그인 안내)에도 「관리자 로그인」이 나옵니다. 바꾼 곳은 [v1.9] 로 표시했습니다.
   v2.0 2027-01-02: (대표 지정 14:02) 잠긴 화면을 열람권·정기구독 두 상자로 나눴습니다. 정기구독은 상품 317 페이지로 갑니다.
     상자마다 그 상품에 쓰는 로그인(S9 로그인 · 사이트 로그인)이 있습니다. 바꾼 곳은 [v2.0] 로 표시했습니다.
   v2.1 2027-01-02: (대표 지시 21:23) 두 상자의 「S9 로그인」·「사이트 로그인」 글자를 키웠습니다. 「관리자 로그인」은 칸의 오른쪽 아래 끝으로 옮기고 흐리게 했습니다
     (보강 목록 화면의 단추는 그대로). 바꾼 곳은 [v2.1] 로 표시했습니다. */
(function () {
  'use strict';
  if (window.__s9casesLoaded) return;
  window.__s9casesLoaded = true;

  var SB = 'https://sdzcpjogqvhqkrbvzoxx.supabase.co';
  var KEY = 'sb_publishable_LyJzLPc51UEWHtPtLJqqIg_ugA1D_78';
  var FN = SB + '/functions/v1/case-view';
  var FIX = SB + '/functions/v1/case-fix';                // [v1.3] 직원용 보강
  var PAY_CHECK_URL = SB + '/functions/v1/s9-pay';       // 결제 확인 (정비제원 페이지와 같은 함수)
  var PAY_URL = 'https://s9a.co.kr/1532/?idx=440';       // 열람권 결제 페이지 (정비제원 페이지와 같은 주소)
  var SUB_URL = 'https://s9a.co.kr/335/?idx=317';        // [v2.0] 정기구독 신청 페이지 (대표 지정 2027-01-02 14:02)
  var PLAN_PRICE_ON = false;                              // [v2.0] 잠긴 화면의 두 상자에 금액 줄을 보일지. 대표 결정 전이라 꺼 둠
  var PLAN_PRICE = { credit: '33,000원 · 30건 · 30일', sub: '월 99,000원 · 30일마다 자동 갱신' };   // 결제 페이지의 금액과 서버 설정(30건·30일), 정기구독 상품 페이지의 값(2027-01-02 확인). 상품 값이나 설정을 바꾸면 여기도 바꾼다
  var ASK_URL = 'https://pf.kakao.com/_xnmmjxj/chat';    // 카카오톡 문의
  var XIO_URL = 'https://s9a.co.kr/xio_members';         // XIO 자격 과정 이수자 확인 화면
  var XIO_ON = false;                                     // "전문가를 찾는다면" 칸. XIO 업체 동의 확인 전이라 꺼 둠(대표 결정 뒤 true)
  var LS = 's9_member_session_v1';                        // 정비제원 페이지와 같은 저장 키

  // ── 어떤 사례를 볼지: 게시글 보기 화면이거나, 확인용 주소일 때만 동작 ──
  var P;
  try { P = new URLSearchParams(location.search); } catch (e) { return; }
  var idx = '', mode = '';
  if (P.get('bmode') === 'view' && /^\d{1,15}$/.test(P.get('idx') || '')) { idx = P.get('idx'); mode = 'post'; }
  else if (/^\d{1,15}$/.test(P.get('s9case') || '')) { idx = P.get('s9case'); mode = 'alone'; }
  else if (P.get('s9fix') === 'list') { mode = 'fixlist'; }   // [v1.3] 보강할 사례 목록 (직원만)
  if (!idx && mode !== 'fixlist') return;
  var FIXQ = P.get('s9fix') === '1';                          // [v1.3] 판매 중인 사례에서도 보강 칸 열기

  var esc = function (s) { return (s == null ? '' : String(s)).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var br = function (s) { return esc(s).replace(/\r?\n/g, '<br>'); };

  // ── 정기구독 회원 확인 (정비제원 페이지의 S9Sub 와 같은 방식) ──
  if (!window.S9Sub) (function () {
    var SUB_PAGE = '/s9_sub', NO = 's9_sub_no', key = '', p = null;
    function siteIn() { try { if (window.IS_GUEST === false) return true; if (window.IS_GUEST === true) return false; return !!document.querySelector('a[href*="logout.cm"]'); } catch (e) { return false; } }
    function recentNo() { try { var t = +sessionStorage.getItem(NO) || 0; return t > 0 && Date.now() - t < 600000; } catch (e) { return false; } }
    function setNo(v) { try { if (v) sessionStorage.setItem(NO, String(Date.now())); else sessionStorage.removeItem(NO); } catch (e) { /* 저장 못 해도 계속 */ } }
    async function ask() {
      try {
        var res = await fetch(SUB_PAGE, { credentials: 'same-origin', cache: 'no-store' });
        var path = ''; try { path = new URL(res.url, location.origin).pathname.replace(/\/+$/, ''); } catch (e) { /* 그대로 */ }
        if (!res.ok || path !== SUB_PAGE) return '';   // 그룹 회원이 아니면 아임웹이 로그인 화면으로 넘김
        var t = await res.text();
        var m = t.match(/id=["']s9-sub-key["'][^>]*\sdata-k=["']([A-Za-z0-9_\-]{24,120})["']/) || t.match(/data-k=["']([A-Za-z0-9_\-]{24,120})["'][^>]*\sid=["']s9-sub-key["']/);
        return m ? m[1] : '';
      } catch (e) { return ''; }
    }
    window.S9Sub = {
      key: function () { return key; },
      active: function () { return !!key; },
      load: function () { if (p) return p; p = (async function () { if (!siteIn() || recentNo()) return ''; key = await ask(); setNo(!key); return key; })(); return p; },
      recheck: async function () { if (!siteIn()) return ''; setNo(false); key = await ask(); setNo(!key); p = Promise.resolve(key); return key; },
      drop: function () { key = ''; setNo(true); p = Promise.resolve(''); }
    };
  })();

  // ── S9 회원 로그인 (정비제원 페이지의 S9Member 와 같은 방식, 같은 저장 키) ──
  if (!window.S9Member) (function () {
    function load() { try { return JSON.parse(localStorage.getItem(LS) || 'null'); } catch (e) { return null; } }
    function save(x) { try { if (x) localStorage.setItem(LS, JSON.stringify(x)); else localStorage.removeItem(LS); } catch (e) { /* 저장 못 해도 계속 */ } }
    function keep(j) { if (!j || !j.access_token) return null; var x = { a: j.access_token, r: j.refresh_token, e: Math.floor(Date.now() / 1000) + (j.expires_in || 3600), m: (j.user && j.user.email) || '' }; save(x); return x; }
    async function auth(path, body) {
      var res = await fetch(SB + '/auth/v1/' + path, { method: 'POST', headers: { 'Content-Type': 'application/json', 'apikey': KEY }, body: JSON.stringify(body) });
      var j = {}; try { j = await res.json(); } catch (e) { /* 빈 응답 */ }
      return { ok: res.ok, j: j, st: res.status };
    }
    var busy = null;
    async function token() {
      var x = load(); if (!x || !x.a) return '';
      if (x.e - 60 > Date.now() / 1000) return x.a;
      if (!busy) busy = (async function () { var r = await auth('token?grant_type=refresh_token', { refresh_token: x.r }); busy = null; if (r.ok) { var y = keep(r.j); if (y && !y.m) { y.m = x.m; save(y); } return y ? y.a : ''; } save(null); return ''; })();
      return busy;
    }
    window.S9Member = {
      token: token,
      email: function () { var x = load(); return x && x.m || ''; },
      signedIn: function () { var x = load(); return !!(x && x.a); },
      mustChange: function () { try { return !!load() && localStorage.getItem('s9_member_mustpw') === '1'; } catch (e) { return false; } },
      login: async function (email, pw) {
        var r = await auth('token?grant_type=password', { email: String(email || '').trim().toLowerCase(), password: String(pw || '') });
        if (r.ok && keep(r.j)) { try { if (String(pw) === '1234') localStorage.setItem('s9_member_mustpw', '1'); else localStorage.removeItem('s9_member_mustpw'); } catch (e) { /* 계속 */ } return { ok: true }; }
        return { ok: false, msg: (r.j && (r.j.error_code === 'email_not_confirmed')) ? '메일 인증이 아직 안 됐어요. 받은 메일의 링크를 먼저 눌러 주세요.' : '아이디(이메일) 또는 비밀번호가 맞지 않아요.' };
      },
      setPassword: async function (pw) {
        var t = await token(); if (!t) return { ok: false, msg: '로그인이 만료됐어요. 다시 로그인해 주세요.' };
        var res = await fetch(SB + '/auth/v1/user', { method: 'PUT', headers: { 'Content-Type': 'application/json', 'apikey': KEY, 'Authorization': 'Bearer ' + t }, body: JSON.stringify({ password: String(pw || '') }) });
        var j = {}; try { j = await res.json(); } catch (e) { /* 빈 응답 */ }
        if (res.ok) { try { localStorage.removeItem('s9_member_mustpw'); } catch (e) { /* 계속 */ } return { ok: true }; }
        return { ok: false, msg: (j && j.error_code === 'same_password') ? '지금 비밀번호와 달라야 해요.' : (j && j.error_code === 'weak_password') ? '더 어려운 비밀번호로 정해 주세요.' : '비밀번호를 바꾸지 못했어요. 잠시 후 다시 해 주세요.' };
      },
      recover: async function (email) {
        var r = await auth('recover', { email: String(email || '').trim().toLowerCase() }); if (r.ok) return { ok: true };
        var c = String((r.j && (r.j.error_code || r.j.code)) || '');
        return { ok: false, code: c, msg: (c === 'email_address_not_authorized') ? '지금은 이 주소로 메일을 보낼 수 없어요. 카카오톡으로 문의해 주세요.' : (r.st === 429 || /rate_limit/.test(c)) ? '메일을 너무 자주 요청했어요. 잠시 후 다시 해 주세요.' : '메일을 보내지 못했어요. 잠시 후 다시 해 주세요.' };
      },
      verifyCode: async function (email, code) {
        var r = await auth('verify', { type: 'recovery', email: String(email || '').trim().toLowerCase(), token: String(code || '').replace(/\D/g, '') });
        if (r.ok && keep(r.j)) return { ok: true };
        return { ok: false, msg: '인증번호가 맞지 않거나 시간이 지났어요. 다시 확인하거나 새로 받아 주세요.' };
      },
      logout: async function () {
        var x = load(); save(null); try { localStorage.removeItem('s9_member_mustpw'); } catch (e) { /* 계속 */ }
        if (x && x.a) { try { await fetch(SB + '/auth/v1/logout', { method: 'POST', headers: { 'apikey': KEY, 'Authorization': 'Bearer ' + x.a } }); } catch (e) { /* 계속 */ } }
      }
    };
  })();
  var M = window.S9Member, SUB = window.S9Sub;

  // ── 모양 ──
  var CSS = ''
    + '#s9cv{margin:28px 0 8px;font-size:15px;line-height:1.7;color:#1a1a1a;word-break:keep-all;overflow-wrap:anywhere;scroll-margin-top:200px}'
    + '#s9cv *{box-sizing:border-box}'
    + '#s9cv .s9cv-card{border:1px solid #d9dde3;border-radius:10px;background:#fff;overflow:hidden}'
    + '#s9cv .s9cv-head{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;padding:14px 18px;background:#f4f6f8;border-bottom:1px solid #d9dde3}'
    + '#s9cv .s9cv-head b{font-size:16px}'
    + '#s9cv .s9cv-tag{font-size:12px;padding:2px 8px;border-radius:999px;background:#1a1a1a;color:#fff}'
    + '#s9cv .s9cv-tag.open{background:#0b7a3b}'
    + '#s9cv .s9cv-who{margin-left:auto;font-size:13px;color:#555}'
    + '#s9cv .s9cv-who button{border:0;background:none;color:#555;text-decoration:underline;cursor:pointer;font-size:13px;padding:0 0 0 8px}'
    + '#s9cv .s9cv-body{padding:16px 18px 18px}'
    + '#s9cv h4{margin:18px 0 6px;padding:0;font-size:15px;font-weight:700;line-height:1.5;color:#1a1a1a}'
    + '#s9cv .s9cv-body h4:first-child{margin-top:0}'
    + '#s9cv p{margin:0 0 8px}'
    + '#s9cv .s9cv-sub{font-size:13px;color:#555;font-weight:400}'
    + '#s9cv ul.s9cv-toc{margin:8px 0 14px;padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:6px}'
    + '#s9cv ul.s9cv-toc li{font-size:13px;padding:3px 10px;border:1px solid #d9dde3;border-radius:999px;background:#fafbfc}'
    + '#s9cv ul.s9cv-parts{margin:0 0 8px;padding-left:20px;list-style:disc}'
    + '#s9cv ol.s9cv-parts{margin:0 0 8px;padding-left:22px;list-style:decimal}'
    + '#s9cv .s9cv-parts li{list-style:inherit;margin:0 0 2px}'
    + '#s9cv .s9cv-btns{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 6px}'
    + '#s9cv .s9cv-btn,.s9cv-modal .s9cv-btn{display:inline-block;padding:10px 16px;border-radius:8px;border:1px solid #1a1a1a;background:#1a1a1a;color:#fff;font-size:14px;font-weight:600;cursor:pointer;text-decoration:none;line-height:1.3}'
    + '#s9cv .s9cv-btn.line,.s9cv-modal .s9cv-btn.line{background:#fff;color:#1a1a1a}'
    + '#s9cv .s9cv-btn[disabled],.s9cv-modal .s9cv-btn[disabled]{opacity:.55;cursor:default}'
    + '#s9cv .s9cv-msg{font-size:13px;color:#0b5cad;min-height:1em;margin:6px 0 0}'
    + '#s9cv .s9cv-note{font-size:13px;color:#666;margin:8px 0 0}'
    + '#s9cv .s9cv-plans{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px;margin:12px 0 4px}'   // [v2.0] 잠긴 화면의 두 상자(좁은 화면에서는 위아래로)
    + '#s9cv .s9cv-plan{display:flex;flex-direction:column;align-items:flex-start;gap:8px;padding:14px 16px;border:1px solid #d9dde3;border-radius:10px;background:#fafbfc}'
    + '#s9cv .s9cv-plan p{margin:0;font-size:14px}'
    + '#s9cv .s9cv-plan-h b{font-size:16px}'
    + '#s9cv .s9cv-plan-h span{margin-left:8px;font-size:13px;color:#666}'
    + '#s9cv .s9cv-plan p.s9cv-plan-p{font-size:13px;font-weight:600;color:#444}'
    + '#s9cv .s9cv-plan p.s9cv-plan-f{margin-top:auto;font-size:13px;color:#555}'
    + '#s9cv .s9cv-lnk,#s9cv a.s9cv-lnk:visited{border:0;background:none;padding:0;font:inherit;font-weight:600;color:#0b5cad;text-decoration:underline;text-underline-offset:2px;cursor:pointer}'
    + '#s9cv .s9cv-lnk:hover,#s9cv .s9cv-lnk:focus{color:#083f78}'
    + '#s9cv .s9cv-paid{align-items:center}'
    + '#s9cv .s9cv-nw{white-space:nowrap}'
    + '#s9cv .s9cv-note a{color:#666;text-decoration:underline}'
    + '#s9cv .s9cv-plan p.s9cv-plan-f.go{font-size:14px;color:#444}'   // [v2.1] 로그인으로 가는 줄은 크게
    + '#s9cv .s9cv-plan-f.go .s9cv-lnk{font-size:16px;font-weight:700}'
    + '#s9cv .s9cv-adm{margin:12px 0 0;text-align:right}'   // [v2.1] 관리자 로그인: 칸의 오른쪽 아래 끝, 흐리게
    + '#s9cv .s9cv-adm .s9fx-link{padding:2px 0 2px 8px;font-size:11px;color:#c4c4c4;text-decoration:none}'
    + '#s9cv .s9cv-adm .s9fx-link:hover,#s9cv .s9cv-adm .s9fx-link:focus{color:#555;text-decoration:underline}'
    + '#s9cv a.s9cv-go,#s9cv a.s9cv-go:visited{color:#0b5cad;font-weight:600;text-decoration:underline;text-underline-offset:2px}'   // [v1.6] 다른 쪽으로 가는 링크는 본문과 다른 색
    + '#s9cv a.s9cv-go:hover,#s9cv a.s9cv-go:focus{color:#083f78}'
    // [v1.7] 칸 안에 넣은 사진, 사진 위치와 설명(관리자), 사진 크게 보기
    + '#s9cv .s9cv-photos.in{margin:8px 0 2px}'
    + '#s9cv a[data-zoom]{display:block;cursor:zoom-in}'
    + '#s9cv .s9fx-posbox{margin:12px 0 0;padding:12px 14px;border:1px solid #d9dde3;border-radius:8px;background:#fff}'
    + '#s9cv .s9fx-pos{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px;margin:0 0 8px}'
    + '#s9cv .s9fx-pos figure{margin:0;border:1px solid #d9dde3;border-radius:8px;overflow:hidden;background:#fff}'
    + '#s9cv .s9fx-pos img{display:block;width:100%;height:150px;object-fit:cover;background:#f1f3f5}'
    + '#s9cv .s9fx-posf{padding:8px 10px 2px}'
    + '#s9cv .s9fx-posf b{display:block;font-size:13px;margin:0 0 6px}'
    + '#s9cv .s9fx-posf label{display:block;font-size:12px;color:#555;margin:0}'
    + '#s9cv #s9fx .s9fx-posf select,#s9cv #s9fx .s9fx-posf input[type=text]{margin:2px 0 8px}'
    + '.s9cv-zoom{position:fixed;left:0;top:0;right:0;bottom:0;z-index:100000;background:rgba(0,0,0,.86);display:flex;align-items:center;justify-content:center;padding:44px 56px 40px;box-sizing:border-box}'
    + '.s9cv-zoom figure{margin:0;max-width:100%;max-height:100%;display:flex;flex-direction:column;align-items:center}'
    + '.s9cv-zoom img{display:block;max-width:100%;max-height:calc(100vh - 140px);width:auto;height:auto;background:#fff;border-radius:4px}'
    + '.s9cv-zoom figcaption{color:#fff;font-size:14px;line-height:1.5;margin:10px 0 0;text-align:center;max-width:900px;word-break:keep-all}'
    + '.s9cv-zoom button{position:absolute;border:0;background:rgba(255,255,255,.16);color:#fff;cursor:pointer;border-radius:999px;width:44px;height:44px;font-size:26px;line-height:44px;padding:0;text-align:center}'
    + '.s9cv-zoom button:hover,.s9cv-zoom button:focus{background:rgba(255,255,255,.32)}'
    + '.s9cv-zoom .s9cv-zx{top:10px;right:12px}'
    + '.s9cv-zoom .s9cv-zn.prev{left:8px;top:50%;margin-top:-22px}'
    + '.s9cv-zoom .s9cv-zn.next{right:8px;top:50%;margin-top:-22px}'
    + '.s9cv-zoom .s9cv-zc{position:absolute;left:0;right:0;bottom:10px;margin:0;color:#ddd;font-size:13px;text-align:center}'
    + '@media (max-width:640px){.s9cv-zoom{padding:50px 8px 56px}.s9cv-zoom .s9cv-zn.prev,.s9cv-zoom .s9cv-zn.next{top:auto;bottom:6px;margin-top:0}}'
    + '#s9cv .s9cv-test{margin:0 0 10px;padding:8px 12px;border-radius:8px;background:#fff4d6;border:1px solid #e6c766;font-size:13px}'
    + '#s9cv .s9cv-photos{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px;margin:6px 0 0}'
    + '#s9cv .s9cv-photos figure{margin:0;border:1px solid #d9dde3;border-radius:8px;overflow:hidden;background:#fafbfc}'
    + '#s9cv .s9cv-photos img{display:block;width:100%;height:auto}'
    + '#s9cv .s9cv-photos figcaption{font-size:12px;color:#555;padding:6px 8px}'
    + '#s9cv .s9cv-xio{margin:14px 0 0;padding:14px 18px;border:1px solid #d9dde3;border-radius:10px;background:#fafbfc;font-size:14px}'
    + '#s9cv .s9cv-xio a{font-weight:600;text-decoration:underline;color:#1a1a1a}'
    + '#s9cv .s9cv-pub{margin:0 0 14px;padding:16px 18px;border:1px solid #d9dde3;border-radius:10px;background:#fff}'
    + '#s9cv .s9cv-pub h3{margin:0 0 10px;padding:0;font-size:18px;font-weight:700;line-height:1.4;color:#1a1a1a}'
    + '#s9cv .s9cv-pub h3 + h4{margin-top:0}'
    + '.s9cv-modal{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px;font-size:15px;line-height:1.6;color:#1a1a1a}'
    + '.s9cv-modal[hidden]{display:none}'
    + '.s9cv-modal *{box-sizing:border-box}'
    + '.s9cv-modal form,.s9cv-modal .s9cv-mbox{width:100%;max-width:420px;max-height:92vh;overflow:auto;background:#fff;border-radius:12px;padding:22px 20px 18px}'
    + '.s9cv-modal b.h{display:block;font-size:17px;margin:0 0 8px}'
    + '.s9cv-modal p{margin:0 0 12px;font-size:14px;color:#444}'
    + '.s9cv-modal label{display:block;font-size:13px;color:#444;margin:0 0 10px}'
    + '.s9cv-modal input{display:block;width:100%;margin-top:4px;padding:10px 12px;border:1px solid #c5cad1;border-radius:8px;font-size:15px}'
    + '.s9cv-modal .err{min-height:1.2em;font-size:13px;color:#c62828;margin:2px 0 8px}'
    + '.s9cv-modal .btns{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 10px}'
    + '.s9cv-modal .help{font-size:13px;color:#666;margin:0}'
    + '.s9cv-modal .help a,.s9cv-modal .help button{color:#666;text-decoration:underline;border:0;background:none;padding:0;font-size:13px;cursor:pointer}'
    /* [v1.3] 직원용 보강 칸 */
    + '#s9cv #s9fx{margin:14px 0 0}'
    + '#s9cv .s9fx-card{border-color:#d8c27a}'
    + '#s9cv .s9fx-card .s9cv-head{background:#fff8e1;border-bottom-color:#e6d28a}'
    + '#s9cv .s9fx-card .s9cv-who a{color:#555;text-decoration:underline}'
    + '#s9cv .s9fx-item{margin:12px 0 0;padding:12px 14px;border:1px solid #d9dde3;border-radius:8px;background:#fafbfc}'
    + '#s9cv .s9fx-item.answered{border-color:#9cc7a8;background:#f4fbf6}'
    + '#s9cv .s9fx-item.merged{opacity:.75}'
    + '#s9cv .s9fx-q{margin:0 0 8px}'
    + '#s9cv .s9fx-chip{display:inline-block;font-size:12px;padding:1px 8px;border-radius:999px;background:#1a1a1a;color:#fff;margin-right:4px}'
    + '#s9cv #s9fx textarea,#s9cv #s9fx input[type=text],#s9cv #s9fx select{display:block;width:100%;margin:0 0 8px;padding:9px 11px;border:1px solid #c5cad1;border-radius:8px;font:inherit;font-size:14px;line-height:1.6;background:#fff;color:#1a1a1a}'
    + '#s9cv #s9fx select{width:auto;max-width:100%}'
    + '#s9cv .s9fx-ph{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin:0 0 8px}'
    + '#s9cv .s9fx-ph figure{margin:0;border:1px solid #d9dde3;border-radius:8px;overflow:hidden;background:#fff;padding:0 0 6px;text-align:right}'
    + '#s9cv .s9fx-ph img{display:block;width:100%;height:110px;object-fit:cover}'
    + '#s9cv #s9fx .s9fx-ph input[type=text]{margin:6px;width:calc(100% - 12px);font-size:12px;padding:5px 7px}'
    + '#s9cv .s9fx-link{border:0;background:none;padding:0 6px;color:#666;text-decoration:underline;cursor:pointer;font-size:13px}'
    + '#s9cv .s9fx-file{cursor:pointer;margin:0}'
    + '#s9cv ul.s9fx-miss li{background:#fff4d6;border-color:#e6c766}'
    + '#s9cv details.s9fx-paid{margin:10px 0 4px;border:1px solid #d9dde3;border-radius:8px;background:#fff}'
    + '#s9cv details.s9fx-paid summary{cursor:pointer;padding:10px 14px;font-weight:600}'
    + '#s9cv .s9fx-paidin{padding:10px 14px 12px;border-top:1px solid #d9dde3}'
    + '#s9cv ul.s9fx-list{margin:8px 0 0;padding:0;list-style:none}'
    + '#s9cv ul.s9fx-list>li{padding:10px 0;border-top:1px solid #e5e8ec;list-style:none}'
    + '#s9cv ul.s9fx-list a{color:#1a1a1a;text-decoration:underline}'
    + '#s9cv .s9fx-id{margin:10px 0 14px;padding:10px 14px 12px;border:1px solid #d8c27a;border-radius:8px;background:#fffdf3}'
    + '#s9cv .s9fx-idrow{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 14px;margin:8px 0 0}'
    + '#s9cv .s9fx-idk{flex:0 0 64px;font-size:13px;color:#555}'
    + '#s9cv .s9fx-idv{font-size:17px;font-weight:700;letter-spacing:.03em;word-break:break-all;-webkit-user-select:all;user-select:all}'
    + '#s9cv .s9fx-id p{margin:8px 0 0}'
    + '#s9cv .s9fx-id .s9cv-photos{margin-top:10px}'
    /* 사이트 공통 모양이 덮어써도 깨지지 않게(운영 화면에서 확인): 파일 고르기 칸은 숨기고 「사진 붙이기」는 버튼 크기로, 접힌 미리보기에는 화살표 */
    + '#s9cv #s9fx input[type=file]{display:none!important}'
    + '#s9cv #s9fx label.s9fx-file{display:inline-block;width:auto!important;max-width:100%;flex:0 0 auto;margin:0;cursor:pointer}'
    + '#s9cv details.s9fx-paid summary{list-style:none}'
    + '#s9cv details.s9fx-paid summary::-webkit-details-marker{display:none}'
    + '#s9cv details.s9fx-paid summary::before{content:"▸ "}'
    + '#s9cv details.s9fx-paid[open] summary::before{content:"▾ "}'
    /* [v1.4] 연결한 사진 표시, 삭제 확인, 저장된 사진 고르는 칸, 미리보기의 연결 표시 */
    + '#s9cv .s9fx-ph figure,#s9cv .s9fx-pkg figure{position:relative}'
    + '#s9cv .s9fx-badge{position:absolute;left:6px;top:6px;font-size:11px;line-height:1.6;padding:0 7px;border-radius:999px;background:#1a1a1a;color:#fff;pointer-events:none}'
    + '#s9cv .s9fx-ph figure.linked{border-color:#c9b25f;background:#fffdf3}'
    + '#s9cv .s9fx-link.warn{color:#b42318;font-weight:700}'
    + '#s9cv .s9fx-hint{align-self:center}'
    + '#s9cv .s9fx-pick{margin:0 0 8px;padding:10px 12px;border:1px dashed #c5cad1;border-radius:8px;background:#fff}'
    + '#s9cv .s9fx-pkg{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin:6px 0 0}'
    + '#s9cv .s9fx-pkg figure{margin:0;border:2px solid #d9dde3;border-radius:8px;overflow:hidden;background:#fff}'
    + '#s9cv .s9fx-pkg figure.on{border-color:#1a1a1a}'
    + '#s9cv .s9fx-pkg button{display:block;width:100%!important;min-width:0;height:auto;margin:0;padding:0;border:0;border-radius:0;background:none;cursor:pointer}'
    + '#s9cv .s9fx-pkg img{display:block;width:100%;height:110px;object-fit:cover}'
    + '#s9cv .s9fx-pkg figcaption{font-size:12px;color:#555;padding:6px 8px;text-align:left}'
    + '#s9cv .s9fx-links{font-size:12px;color:#7a5a00;background:#fff4d6;padding:4px 8px;border-top:1px solid #e6c766;text-align:left}'
    /* [v1.5] 반려·제외 */
    + '#s9cv .s9fx-item.dec{background:#fff}'
    + '#s9cv .s9fx-item.dec.rejected{border-color:#e6c766;background:#fffdf3}'
    + '#s9cv .s9fx-item.dec.excluded{border-color:#d9a0a0;background:#fff5f5}'
    + '#s9cv .s9fx-why{margin:0 0 8px}'
    + '#s9cv .s9cv-btn.warn{color:#b42318;border-color:#b42318}'
    + '#s9cv p.s9fx-state{margin:4px 0 0;font-size:13px;color:#7a5a00}'
    + '#s9cv p.s9fx-state.exc{color:#8a2c2c}'
    + '#s9cv ul.s9fx-exc>li{opacity:.85}';
  (function () { if (document.getElementById('s9cv-css')) return; var st = document.createElement('style'); st.id = 's9cv-css'; st.textContent = CSS; (document.head || document.documentElement).appendChild(st); })();

  // ── 자리 잡기: 게시글 본문 바로 아래. 못 찾으면 위젯 자리 ──
  var box = null;
  function mount() {
    if (box && document.body.contains(box)) return box;
    box = document.getElementById('s9cv');
    if (!box) {
      box = document.createElement('section'); box.id = 's9cv'; box.setAttribute('aria-label', '회원 전용 전체 내용');
      var body = mode === 'post' ? document.querySelector('.board_view .board_txt_area') : null;
      if (body && body.parentNode) body.parentNode.insertBefore(box, body.nextSibling);
      else { var slot = document.getElementById('s9-cases'); (slot || document.body).appendChild(box); }
      box.addEventListener('click', onClick);
    }
    return box;
  }

  // ── 서버 호출 ──
  var last = null, loading = false, shown = false;
  async function ask(use) {
    var sub = ''; try { sub = await SUB.load(); } catch (e) { sub = ''; }
    for (var round = 0; round < 2; round++) {
      var body = { idx: idx };
      if (sub) body.token = sub;
      else if (M.signedIn()) { var t = ''; try { t = await M.token(); } catch (e) { t = ''; } if (t) body.session = t; }
      if (use) body.use = true;
      var res = await fetch(FN, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      var j = null; try { j = await res.json(); } catch (e) { j = null; }
      if (sub && j && j.tier && j.tier !== 'full') { try { SUB.drop(); } catch (e) { /* 계속 */ } sub = ''; continue; }   // 서버가 구독자 키를 받아 주지 않으면 회원 로그인으로 다시
      return { ok: res.ok, status: res.status, j: j };
    }
    return { ok: false, status: 0, j: null };
  }
  async function load(use) {
    if (mode === 'fixlist') return fixListLoad();   // [v1.3]
    if (loading) return; loading = true;
    var b = mount();
    if (!last) b.innerHTML = '<div class="s9cv-card"><div class="s9cv-body"><p class="s9cv-sub">회원 전용 내용을 확인하는 중...</p></div></div>';
    try { last = await ask(!!use); } catch (e) { last = { ok: false, status: 0, j: null }; }
    loading = false;
    render();
  }

  // ── 그리기 ──
  var VERIFY = { dtc_rescan_clear: '고장코드를 지우고 다시 읽었을 때 없음', measured_ok: '조치 후 측정값 정상', function_ok: '기능 작동 확인', road_test_ok: '시운전 확인', warning_clear: '경고가 사라진 것 확인', none: '조치 후 확인 기록 없음', unknown: '조치 후 확인 여부 미확인' };
  function tocItems(t) {
    var a = []; if (!t) return a;
    if (t.inspect) a.push('점검 결과와 수치'); if (t.basis) a.push('그렇게 판단한 이유'); if (t.cause) a.push('원인'); if (t.action) a.push('수리 내용');
    if (t.parts) a.push('교환 부품 ' + t.parts + '건'); if (t.recommend) a.push('권고 사항'); if (t.result) a.push('작업 후 확인'); if (t.labor) a.push('작업 시간');
    if (t.points) a.push('핵심 포인트'); if (t.principle) a.push('시스템 원리'); if (t.photos) a.push('사진 ' + t.photos + '장');
    return a;
  }
  function tocHTML(c) { var a = tocItems(c.toc); return a.length ? '<ul class="s9cv-toc">' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : ''; }
  function whoHTML() { return M.signedIn() ? '<span class="s9cv-who">' + esc(M.email()) + '<button type="button" data-act="logout">로그아웃</button></span>' : ''; }
  function until(v) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec((v && v.valid_until) || ''); return m ? (m[1] + '.' + m[2] + '.' + m[3]) : ''; }
  function sec(title, html, sub) { return html ? '<h4>' + esc(title) + (sub ? ' <span class="s9cv-sub">' + esc(sub) + '</span>' : '') + '</h4>' + html : ''; }

  // [v1.7] 회원 전용 사진 한 장. i 는 사진 목록에서의 순서(보강 칸의 연결 표시가 이 값으로 사진을 찾는다). 누르면 이 화면 위에 크게 띄운다
  function figHTML(x, i) {
    return '<figure data-pi="' + i + '"><a href="' + esc(x.url) + '" target="_blank" rel="noopener" data-zoom><img loading="lazy" src="' + esc(x.url) + '" alt="' + esc(x.caption || '정비 사진') + '"></a>' + (x.caption ? '<figcaption>' + esc(x.caption) + '</figcaption>' : '') + '</figure>';
  }
  function paidHTML(p) {
    var h = '', ph = p.photos || [], used = {};
    // [v1.7] 사진 위치: 관리자가 정한 칸(section)의 글 아래에 사진을 넣는다. 글이 없는 칸으로 정해진 사진과 위치를 정하지 않은 사진은 맨 아래 「사진」 칸에 나온다
    function pin(key) { var a = []; ph.forEach(function (x, i) { if (x && x.section === key && !used[i]) { used[i] = 1; a.push(figHTML(x, i)); } }); return a.length ? '<div class="s9cv-photos in">' + a.join('') + '</div>' : ''; }
    function put(key, title, html, sub) { return html ? sec(title, html + pin(key), sub) : ''; }
    h += put('inspect', '점검 결과', p.inspect ? '<p>' + br(p.inspect) + '</p>' : '');
    h += put('basis', '그렇게 판단한 이유', p.basis ? '<p>' + br(p.basis) + '</p>' : '');
    h += put('cause', '원인', p.cause ? '<p>' + br(p.cause) + '</p>' : '', p.cause_confirmed === true ? '확정' : p.cause_confirmed === false ? '미확정' : '');
    h += put('action', '실제 조치', p.action ? '<p>' + br(p.action) + '</p>' : '', p.action_state === 'recommended_only' ? '권고만 했고 실제 조치는 하지 않음' : p.action_state === 'not_performed' ? '조치하지 않음' : '');
    h += put('recommend', '권고 사항', p.recommend ? '<p>' + br(p.recommend) + '</p>' : '', '실제로 하지는 않은 작업');
    if (p.parts && p.parts.length) h += put('parts', '교환 부품', '<ul class="s9cv-parts">' + p.parts.map(function (x) { return '<li>' + esc(x.name) + (x.pn ? ' · 품번 ' + esc(x.pn) : '') + '</li>'; }).join('') + '</ul>');
    var ver = (p.verification || []).map(function (v) { return VERIFY[v]; }).filter(Boolean);
    h += put('result', '작업 후 확인', (p.result ? '<p>' + br(p.result) + '</p>' : '') + (ver.length ? '<p class="s9cv-sub">확인 수준: ' + esc(ver.join(', ')) + '</p>' : ''));
    var lab = '';
    if (p.labor_minutes != null) lab = '약 ' + p.labor_minutes + '분' + (p.labor_minutes >= 60 ? ' (' + (Math.round(p.labor_minutes / 6) / 10) + '시간)' : '');
    else if (p.labor_hours != null) lab = '약 ' + p.labor_hours + '시간';
    h += put('labor', '작업 시간', (lab || p.labor_note) ? '<p>' + esc(lab) + (lab && p.labor_note ? ' · ' : '') + esc(p.labor_note || '') + '</p>' : '', lab ? '이 차량에서 실제로 걸린 시간' : '');
    h += put('points', '핵심 포인트', p.points ? '<p>' + br(p.points) + '</p>' : '');
    h += put('principle', '시스템 원리', p.principle ? '<p>' + br(p.principle) + '</p>' : '', '일반 설명');
    var rest = []; ph.forEach(function (x, i) { if (x && !used[i]) rest.push(figHTML(x, i)); });   // [v1.7] 칸에 들어가지 않은 사진
    if (rest.length) h += sec('사진', '<div class="s9cv-photos">' + rest.join('') + '</div>');
    return h;
  }

  // [v2.0] 사이트(아임웹)에 로그인했는가, 사이트 로그인 주소(로그인한 뒤 이 화면으로 돌아오게 지금 주소를 붙인다 — 사이트의 로그인 링크와 같은 모양)
  function siteIn() { try { if (window.IS_GUEST === false) return true; if (window.IS_GUEST === true) return false; return !!document.querySelector('a[href*="logout.cm"]'); } catch (e) { return false; } }
  function siteLoginURL() {
    var b = ''; try { b = btoa(unescape(encodeURIComponent(location.pathname + location.search))); } catch (e) { b = ''; }
    return '/login' + (b ? '?back_url=' + encodeURIComponent(b) + '&used_login_btn=Y' : '');
  }
  // [v2.0] 잠긴 화면(로그인 안내)의 두 상자: 열람권(건별) · 정기구독(전부). 상자마다 결제 단추와 그 상품에 쓰는 로그인을 함께 둔다
  function plansHTML(inn) {
    var price = function (k) { return PLAN_PRICE_ON ? '<p class="s9cv-plan-p">' + esc(PLAN_PRICE[k]) + '</p>' : ''; };
    return '<div class="s9cv-plans">'
      + '<div class="s9cv-plan" data-plan="credit"><p class="s9cv-plan-h"><b>열람권</b><span>건별로 보기</span></p>'
      + '<p>이 사례를 열 때 열람권 1건을 씁니다. 같은 날 다시 보면 차감하지 않습니다.</p>' + price('credit')
      + '<a class="s9cv-btn line" href="' + esc(PAY_URL) + '" target="_blank" rel="noopener">열람권 결제하기</a>'
      + '<p class="s9cv-plan-f' + (inn ? '' : ' go') + '">' + (inn ? esc(M.email()) + ' 계정에는 쓸 수 있는 열람권이 없습니다.' : '이미 있으면 <button type="button" class="s9cv-lnk" data-act="login">S9 로그인</button>') + '</p></div>'
      + '<div class="s9cv-plan" data-plan="sub"><p class="s9cv-plan-h"><b>정기구독</b><span>전부 보기</span></p>'
      + '<p>정비사례와 정비제원을 차감 없이 봅니다.</p>' + price('sub')
      + '<a class="s9cv-btn line" href="' + esc(SUB_URL) + '" target="_blank" rel="noopener">정기구독 신청하기</a>'
      + '<p class="s9cv-plan-f' + (siteIn() ? '' : ' go') + '">' + (siteIn() ? '로그인한 사이트 계정에서 정기구독이 확인되지 않았습니다. 방금 신청하셨다면 아래 <b class="s9cv-nw">결제 확인</b>을 눌러 주세요.' : '구독 중이면 <a class="s9cv-lnk" href="' + esc(siteLoginURL()) + '">사이트 로그인</a>') + '</p></div>'
      + '</div>'
      + '<div class="s9cv-btns s9cv-paid"><span class="s9cv-sub">결제를 마치셨나요?</span><button type="button" class="s9cv-btn line" data-act="check">결제 확인</button></div>';
  }

  function lockHTML(j) {
    var c = j.case, lk = j.locked || {}, v = j.view || {}, m = j.member || null, r = lk.reason || 'error';
    var pay = '<a class="s9cv-btn" href="' + esc(PAY_URL) + '" target="_blank" rel="noopener">열람권 결제하기</a>';
    var askLink = '<a href="' + esc(ASK_URL) + '" target="_blank" rel="noopener">카카오톡으로 문의하기</a>';
    if (r === 'not_ready') return '<p><b>이 사례의 전체 내용은 검수 중입니다.</b></p><p>준비되면 이 자리에서 바로 열립니다. 아래 내용이 들어갈 예정입니다.</p>' + tocHTML(c)
      + (M.signedIn() ? '' : '<p class="s9cv-note s9cv-adm"><button type="button" class="s9fx-link" data-act="login">관리자 로그인</button></p>');   // [v1.3] [v1.4] 직원 → 관리자
    if (r === 'confirm') {
      var bal = v.balance | 0, u = until(v);
      return '<p><b>열람권 1건을 사용해 이 사례를 엽니다.</b></p>'
        + '<p>남은 열람권 ' + bal + '건 \u2192 ' + Math.max(0, bal - 1) + '건<br>오늘 하루 동안은 다시 보셔도 차감되지 않습니다.'
        + (v.case_limit ? '<br>오늘 연 정비사례 ' + (v.case_used | 0) + '건 (하루 ' + (v.case_limit | 0) + '건까지)' : '')
        + (u ? '<br>열람권 유효기간: ' + esc(u) + '까지' : '') + '</p>' + tocHTML(c)
        + '<div class="s9cv-btns"><button type="button" class="s9cv-btn" data-act="use">열람권 1건 사용해 열기</button></div>';
    }
    if (r === 'expired') return '<p><b>열람권 유효기간이 지났어요.</b></p><p>' + (until(v) ? esc(until(v)) + '까지 쓸 수 있는 열람권이었습니다. ' : '') + '더 보시려면 열람권을 결제해 주세요.</p><div class="s9cv-btns">' + pay + '<button type="button" class="s9cv-btn line" data-act="check">결제했어요 · 결제 확인</button></div><p class="s9cv-msg" data-msg role="status"></p>';
    if (r === 'balance') return '<p><b>열람권을 모두 사용했어요.</b></p><p>더 보시려면 열람권을 결제해 주세요.</p><div class="s9cv-btns">' + pay + '<button type="button" class="s9cv-btn line" data-act="check">결제했어요 · 결제 확인</button></div><p class="s9cv-msg" data-msg role="status"></p>';
    if (r === 'day' || r === 'case_day') return '<p><b>' + (r === 'case_day' ? '오늘 정비사례 열람 한도를 모두 사용했어요.' : '오늘 열람 한도를 모두 사용했어요.') + '</b></p><p>' + esc(lk.message || '내일 다시 이용해 주세요.') + '</p><p class="s9cv-note">' + askLink + '</p>';
    if (r === 'login') {
      var inn = M.signedIn(), must = inn && ((m && m.status === 'must_change_pw') || (M.mustChange && M.mustChange())), h = '';
      h += '<p><b>전체 내용은 회원 전용입니다.</b></p><p>' + (must ? '열람권 1건으로 이 사례의 아래 내용을 볼 수 있습니다. 정기구독 회원은 차감 없이 봅니다.' : '열람권이나 정기구독, 두 가지 중 하나로 볼 수 있습니다.') + '</p>' + tocHTML(c);   // [v2.0]
      if (must) {
        h += '<p>' + esc(M.email()) + ' · 비밀번호를 바꾸시면 열립니다.</p><div class="s9cv-btns"><button type="button" class="s9cv-btn" data-act="pw">비밀번호 바꾸기</button></div>';
      } else {
        h += plansHTML(inn);   // [v2.0] 단추 한 줄 → 열람권·정기구독 두 상자
      }
      h += '<p class="s9cv-msg" data-msg role="status"></p>'
        + '<p class="s9cv-note">' + (must ? '결제가 확인되면 사이트 가입 이메일로 로그인해 보실 수 있습니다. 정기구독 회원은 사이트에 로그인한 뒤 이 화면을 새로 고치면 열립니다. ' : '열람권은 결제가 확인되면 사이트 가입 이메일로 S9 로그인해 보실 수 있습니다. ') + askLink + '</p>';   // [v2.0]
      if (!inn) h += '<p class="s9cv-note s9cv-adm"><button type="button" class="s9fx-link" data-act="login">관리자 로그인</button></p>';   // [v1.9] 판매를 켠 뒤에는 이 화면에 관리자 로그인이 없었다
      return h;
    }
    return '<p><b>전체 내용을 확인하지 못했어요.</b></p><p>' + esc(lk.message || '잠시 후 다시 시도해 주세요.') + '</p><div class="s9cv-btns"><button type="button" class="s9cv-btn line" data-act="retry">다시 시도</button></div>';
  }

  function pubHTML(c) {   // 확인용 주소(/cases/?s9case=번호)에서만: 공개 항목
    var h = '<div class="s9cv-pub"><h3>' + esc(c.title) + '</h3>';
    h += sec('차종 정보', '<p>' + esc(c.vehicle) + '</p>');
    h += sec('증상', '<p>' + esc(c.symptom) + '</p>' + (c.occur ? '<p>발생 상황: ' + esc(c.occur) + '</p>' : ''));
    if (c.codes && c.codes.length) h += sec('고장코드', '<ul class="s9cv-parts">' + c.codes.map(function (x) { return '<li>' + esc(x.code) + (x.desc ? ' ' + esc(x.desc) : '') + '</li>'; }).join('') + '</ul>');
    else if (c.dtc_state === 'none') h += sec('고장코드', '<p>저장된 고장코드가 없었습니다.</p>');
    if (c.inspect && c.inspect.lines && c.inspect.lines.length) h += sec('점검 방법 (요약)', '<ol class="s9cv-parts">' + c.inspect.lines.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>', c.inspect.kind === 'record' ? '이 차량에서 실제로 한 순서' : '일반적인 점검 방향');
    h += sec('시스템 간략 설명', c.system_brief ? '<p>' + esc(c.system_brief) + '</p>' : '', '일반 설명');
    if (c.category && c.category.name) h += sec('증상 분류', '<p>' + esc([c.category.area, c.category.system, c.category.name].filter(Boolean).join(' > ')) + (c.category.url ? ' · <a class="s9cv-go" href="' + esc(c.category.url) + '" target="_blank" rel="noopener" title="새 창에서 열립니다">증상별 페이지 보기</a>' : '')   /* [v1.6] */ + '</p>');
    return h + '</div>';
  }

  function xioHTML(c) {
    if (!XIO_ON || !c.xio_cert) return '';
    var name = { bmw: 'BMW', benz: '벤츠', vag: '아우디·폭스바겐' }[c.xio_cert] || '';
    return '<div class="s9cv-xio"><b>전문가를 찾는다면</b><br>' + esc(name) + ' 전용 진단기 과정(XIO)을 이수한 정비사를 확인할 수 있습니다. <a href="' + esc(XIO_URL) + '">XIO 이수 정비사 보기</a></div>';
  }

  function render() {
    var b = mount(), r = last;
    b.style.display = '';
    if (!r || !r.j || !r.j.case) {
      if (r && r.status === 404) {   // 사례 출력표에 없는 글에는 칸을 만들지 않음
        if (mode === 'alone') b.innerHTML = '<div class="s9cv-card"><div class="s9cv-body"><p>사례를 찾지 못했습니다.</p></div></div>';
        else { b.innerHTML = ''; b.style.display = 'none'; }
        if (FIXQ && M.signedIn()) { b.style.display = ''; fixAfter(null); }   // [v1.5] 제외한 사례: 회원 화면에는 없지만 관리자는 보강 칸으로 열어 되살릴 수 있다
        return;
      }
      b.innerHTML = '<div class="s9cv-card"><div class="s9cv-head"><b>회원 전용 전체 내용</b></div><div class="s9cv-body"><p>전체 내용을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.</p><div class="s9cv-btns"><button type="button" class="s9cv-btn line" data-act="retry">다시 시도</button></div></div></div>';
      return;
    }
    var j = r.j, c = j.case, v = j.view || {}, h = '';
    if (c.test) h += '<p class="s9cv-test">테스트용 가상 사례입니다. 실제 정비사례가 아닙니다.</p>';
    if (mode === 'alone') h += pubHTML(c);
    h += '<div class="s9cv-card"><div class="s9cv-head"><b>회원 전용 전체 내용</b>';
    if (j.paid) {
      h += '<span class="s9cv-tag open">열림</span>' + whoHTML() + '</div><div class="s9cv-body">';
      if (j.view_mode === 'full') h += '<p class="s9cv-sub">정기구독 회원: 차감 없이 봅니다.</p>';
      else h += '<p class="s9cv-sub">' + (v.charged ? '열람권 1건을 사용했습니다. ' : '오늘 이미 연 사례라 차감되지 않았습니다. ') + '오늘 하루 동안은 다시 보셔도 차감되지 않습니다. 남은 열람권 ' + (v.balance | 0) + '건' + (until(v) ? ' · 유효기간 ' + esc(until(v)) + '까지' : '') + '</p>';
      h += paidHTML(j.paid);
      if (!M.signedIn()) h += '<p class="s9cv-note s9cv-adm"><button type="button" class="s9fx-link" data-act="login">관리자 로그인</button></p>';   // [v1.8] 구독 회원으로 열린 화면에는 로그인 단추가 없었다
    } else {
      h += '<span class="s9cv-tag">잠김</span>' + whoHTML() + '</div><div class="s9cv-body">' + lockHTML(j);
    }
    h += '</div></div>' + xioHTML(c);
    b.innerHTML = h;
    fixAfter(j);   // [v1.3] 직원용 보강 칸
    if (mode === 'alone' && !shown) { shown = true; try { if (b.scrollIntoView) b.scrollIntoView({ block: 'start' }); } catch (e) { /* 계속 */ } }   // 확인용 주소: 처음 한 번 그 자리로 내려감
  }

  // ── 누름 처리 ──
  // ── [v1.7] 사진 크게 보기: 사진을 누르면 새 창을 열지 않고 이 화면 위에 크게 띄운다. Esc·바깥쪽·닫기 단추로 닫고, 여러 장이면 좌우로 넘긴다 ──
  var zoom = { el: null, list: [], i: 0, back: null, over: '' };
  function zoomShow() {
    var z = zoom.el, it = zoom.list[zoom.i]; if (!z || !it) return;
    var im = z.querySelector('img'), fc = z.querySelector('figcaption'), many = zoom.list.length > 1;
    im.setAttribute('src', it.url); im.setAttribute('alt', it.cap || '정비 사진');
    fc.textContent = it.cap || ''; fc.style.display = it.cap ? '' : 'none';
    z.querySelector('.s9cv-zc').textContent = many ? (zoom.i + 1) + ' / ' + zoom.list.length : '';
    Array.prototype.forEach.call(z.querySelectorAll('.s9cv-zn'), function (b) { b.style.display = many ? '' : 'none'; });
  }
  function zoomClose() {
    if (!zoom.el) return;
    zoom.el.remove(); zoom.el = null; zoom.list = [];
    document.removeEventListener('keydown', zoomKey, true);
    try { document.body.style.overflow = zoom.over; } catch (e) { /* 계속 */ }
    try { if (zoom.back && zoom.back.focus) zoom.back.focus(); } catch (e) { /* 계속 */ }
    zoom.back = null;
  }
  function zoomMove(d) { var n = zoom.list.length; if (n < 2) return; zoom.i = (zoom.i + d + n) % n; zoomShow(); }
  function zoomKey(e) {
    if (!zoom.el) return;
    if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); e.stopPropagation(); zoomClose(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); zoomMove(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); zoomMove(1); }
  }
  function zoomOpen(a) {
    var scope = (a.closest && (a.closest('.s9fx-paidin,.s9fx-item,.s9fx-posbox,.s9fx-id') || a.closest('.s9cv-card'))) || box || document;   // 같은 묶음의 사진끼리 넘긴다
    var as = Array.prototype.slice.call(scope.querySelectorAll('a[data-zoom]'));
    var list = as.map(function (x) {
      var fg = x.parentNode, fc = fg && fg.querySelector ? fg.querySelector('figcaption') : null;
      return { url: x.getAttribute('href') || '', cap: fc ? fc.textContent : (x.getAttribute('data-cap') || '') };
    });
    var at = as.indexOf(a); if (at < 0 || !/^https:\/\//.test(list[at].url)) return false;
    zoomClose();
    zoom.list = list; zoom.i = at; zoom.back = a;
    var z = document.createElement('div'); z.className = 's9cv-zoom'; z.setAttribute('role', 'dialog'); z.setAttribute('aria-modal', 'true'); z.setAttribute('aria-label', '사진 크게 보기');
    z.innerHTML = '<button type="button" class="s9cv-zx" data-zx aria-label="닫기">×</button>'
      + '<button type="button" class="s9cv-zn prev" data-zn="-1" aria-label="이전 사진">‹</button>'
      + '<figure><img alt=""><figcaption></figcaption></figure>'
      + '<button type="button" class="s9cv-zn next" data-zn="1" aria-label="다음 사진">›</button><p class="s9cv-zc" aria-live="polite"></p>';
    z.addEventListener('click', function (e) {
      var t = e.target; if (!t || !t.closest) return;
      var nv = t.closest('[data-zn]');
      if (nv) { zoomMove(+nv.getAttribute('data-zn')); return; }
      if (t === z || t.closest('[data-zx]') || t.tagName === 'FIGURE') zoomClose();   // 어두운 바깥쪽이나 닫기 단추
    });
    try { zoom.over = document.body.style.overflow || ''; document.body.style.overflow = 'hidden'; } catch (e) { zoom.over = ''; }
    document.body.appendChild(z); zoom.el = z;
    document.addEventListener('keydown', zoomKey, true);
    zoomShow();
    try { z.querySelector('[data-zx]').focus(); } catch (e) { /* 계속 */ }
    return true;
  }

  function onClick(e) {
    var zm = e.target && e.target.closest ? e.target.closest('a[data-zoom]') : null;   // [v1.7] 사진 크게 보기. Ctrl·Shift 등과 함께 누르면 전처럼 새 창
    if (zm && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey && !e.button) { if (zoomOpen(zm)) e.preventDefault(); return; }
    var a = e.target && e.target.closest ? e.target.closest('[data-act]') : null; if (!a) return;
    var act = a.getAttribute('data-act'); e.preventDefault();
    if (act === 'login') loginOpen();
    else if (act === 'pw') pwOpen();
    else if (act === 'logout') { a.disabled = true; M.logout().then(function () { last = null; load(false); }); }
    else if (act === 'use') { if (a.disabled) return; a.disabled = true; a.textContent = '여는 중...'; load(true); }
    else if (act === 'retry') { last = null; load(false); }
    else if (act === 'check') payCheck(a);
    else if (act.indexOf('fix-') === 0) fixClick(act, a);   // [v1.3]
  }

  // ── 결제 확인 (정비제원 페이지와 같은 흐름): 서버가 주문을 조회해 결제가 확인된 계정에 열람권을 줌 ──
  var payBusy = false;
  async function payCheck(btn) {
    if (payBusy) return; payBusy = true;
    var msg = box && box.querySelector('[data-msg]'), old = btn ? btn.textContent : '';
    var say = function (t) { if (msg) msg.textContent = t; };
    if (btn) { btn.disabled = true; btn.textContent = '결제를 확인하는 중...'; } say('');
    try {
      var sk = ''; try { sk = await SUB.recheck(); } catch (e) { sk = ''; }
      if (sk) { say('정기구독이 확인됐습니다. 다시 불러옵니다...'); payBusy = false; last = null; load(false); return; }
      var res = await fetch(PAY_CHECK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'check' }) });
      var d = null; try { d = await res.json(); } catch (e) { d = null; }
      if (!res.ok || !d || d.error || d.ready === false) say('결제 자동 확인은 준비 중입니다. 담당자가 결제를 확인한 뒤 열어 드립니다.');
      else if (M.signedIn()) { say('결제 내역을 확인했습니다. 다시 불러옵니다...'); payBusy = false; last = null; load(false); return; }
      else say('결제 내역을 확인했습니다. 결제가 확인된 계정은 사이트 가입 이메일로 로그인하실 수 있습니다.');
    } catch (e) { say('지금은 확인하지 못했어요. 잠시 후 다시 눌러 주세요.'); }
    if (btn) { btn.disabled = false; btn.textContent = old; } payBusy = false;
  }
  var payRechecked = false;
  async function loginAfterPayCheck(email, pw, b, r) {   // 로그인이 안 되면 결제 확인을 한 번 돌리고(방금 결제 → 열람권·계정 생성) 다시 로그인. 화면당 한 번만
    if (payRechecked) return r; payRechecked = true;
    if (b) b.textContent = '결제 확인 중...';
    try {
      var res = await fetch(PAY_CHECK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'check' }) });
      var d = null; try { d = await res.json(); } catch (e) { d = null; }
      if (res.ok && d && d.ok && !d.throttled) { if (b) b.textContent = '다시 로그인 중...'; var r2 = await M.login(email, pw); if (r2.ok) return r2; }
    } catch (e) { /* 그대로 */ }
    return r;
  }

  // ── 로그인 · 비밀번호 창 (정비제원 페이지와 같은 문구) ──
  function modal(cls) { var w = document.createElement('div'); w.className = 's9cv-modal ' + cls; document.body.appendChild(w); return w; }
  function loginOpen() {
    var w = document.querySelector('.s9cv-modal.login'); if (w) { w.hidden = false; var i = w.querySelector('input'); if (i) i.focus(); return; }
    w = modal('login');
    w.innerHTML = '<form novalidate><b class="h">S9 구독자 로그인</b>'
      + '<p>사이트에 가입하신 이메일을 넣어 주세요. <b>비밀번호는 사이트 비밀번호와 따로</b>입니다.<br>처음 비밀번호는 가입하신 <b>휴대폰 번호 뒤 네 자리</b>이고, 로그인하면 바로 비밀번호를 바꾸는 창이 나옵니다.<br><small>담당자에게 임시 비밀번호를 안내받으셨으면 그 번호를 넣어 주세요.</small></p>'
      + '<label>아이디(이메일)<input type="email" name="e" autocomplete="username" required></label>'
      + '<label>비밀번호<input type="password" name="p" autocomplete="current-password" required></label>'
      + '<div class="err" role="alert"></div>'
      + '<div class="btns"><button type="submit" class="s9cv-btn">로그인</button><button type="button" class="s9cv-btn line" data-close>닫기</button></div>'
      + '<p class="help">비밀번호가 기억나지 않으면 <button type="button" data-forgot>메일 인증으로 다시 정하기</button> · <a href="' + esc(ASK_URL) + '" target="_blank" rel="noopener">카카오톡 문의</a></p></form>';
    var f = w.querySelector('form'), er = w.querySelector('.err'), q = function (n) { return f.querySelector('input[name=' + n + ']'); };
    f.addEventListener('submit', async function (e) {
      e.preventDefault(); er.textContent = '';
      var b = f.querySelector('[type=submit]'); b.disabled = true; b.textContent = '확인 중...';
      var em = q('e').value, pw = q('p').value;
      var r = await M.login(em, pw);
      if (!r.ok && /맞지 않아요/.test(r.msg)) r = await loginAfterPayCheck(em, pw, b, r);
      if (r.ok) { w.remove(); if (M.mustChange && M.mustChange()) { pwOpen(); } last = null; load(false); return; }
      er.textContent = r.msg + (/맞지 않아요/.test(r.msg) ? ' 사이트 비밀번호와는 다른 비밀번호예요(처음은 휴대폰 번호 뒤 네 자리). 방금 결제하셨다면 1분 뒤 다시 시도해 주세요.' : ''); b.disabled = false; b.textContent = '로그인';
    });
    w.addEventListener('click', function (e) {
      var t = e.target; if (!t.closest) return;
      if (t.closest('[data-forgot]')) { w.hidden = true; resetOpen(q('e').value); return; }
      if (t.closest('[data-close]')) w.hidden = true;   // 바깥을 눌러도 닫히지 않음(넣던 내용이 사라지지 않게)
    });
    q('e').focus();
  }
  function pwOpen() {
    var must = !!(M.mustChange && M.mustChange());
    var old = document.querySelector('.s9cv-modal.pw'); if (old) old.remove();
    var w = modal('pw');
    w.innerHTML = '<form novalidate><b class="h">비밀번호 바꾸기</b>'
      + '<p>' + (must ? '처음 오셨네요. 사이트 로그인과 같은 비밀번호로 바꾸시면 회원 전용 내용이 열립니다.' : '사이트 로그인과 같은 비밀번호로 맞춰 두시면 편합니다.') + '</p>'
      + '<label>새 비밀번호<input type="password" name="p" autocomplete="new-password" required></label>'
      + '<label>한 번 더<input type="password" name="q" autocomplete="new-password" required></label>'
      + '<div class="err" role="alert"></div>'
      + '<div class="btns"><button type="submit" class="s9cv-btn">비밀번호 바꾸기</button>' + (must ? '' : '<button type="button" class="s9cv-btn line" data-close>닫기</button>') + '</div></form>';
    var f = w.querySelector('form'), er = w.querySelector('.err'), q = function (n) { return f.querySelector('input[name=' + n + ']'); };
    f.addEventListener('submit', async function (e) {
      e.preventDefault(); er.textContent = '';
      var p = q('p').value;
      if (p.length < 6) { er.textContent = '6자 이상으로 정해 주세요.'; return; }
      if (p === '1234') { er.textContent = '임시 비밀번호와 다른 비밀번호로 정해 주세요.'; return; }
      if (p !== q('q').value) { er.textContent = '두 번 넣은 비밀번호가 달라요.'; return; }
      var b = f.querySelector('[type=submit]'); b.disabled = true; b.textContent = '바꾸는 중...';
      var r = await M.setPassword(p);
      if (r.ok) { w.remove(); last = null; load(false); return; }
      er.textContent = r.msg; b.disabled = false; b.textContent = '비밀번호 바꾸기';
    });
    w.addEventListener('click', function (e) { if (must) return; if (e.target.closest && e.target.closest('[data-close]')) w.remove(); });
    q('p').focus();
  }
  function resetOpen(email) {   // 메일로 받은 인증번호로 새 비밀번호 정하기
    var old = document.querySelector('.s9cv-modal.reset'); if (old) old.remove();
    var w = modal('reset'), addr = String(email || '').trim().toLowerCase(), verified = false, done = false;
    var help = '<p class="help">메일이 보이지 않으면 스팸함을 확인해 주세요. 그래도 없으면 <a href="' + esc(ASK_URL) + '" target="_blank" rel="noopener">카카오톡으로 문의</a>해 주세요.</p>';
    function step1() {
      w.innerHTML = '<form novalidate><b class="h">비밀번호 다시 정하기</b>'
        + '<p>회원 로그인에 쓰는 이메일로 <b>인증번호</b>를 보내 드립니다. 그 번호를 넣으면 새 비밀번호를 정할 수 있습니다.</p>'
        + '<label>아이디(이메일)<input type="email" name="e" autocomplete="username" required></label>'
        + '<div class="err" role="alert"></div>'
        + '<div class="btns"><button type="submit" class="s9cv-btn">인증번호 메일 받기</button><button type="button" class="s9cv-btn line" data-havecode>인증번호를 이미 받았어요</button><button type="button" class="s9cv-btn line" data-close>닫기</button></div>' + help + '</form>';
      var f = w.querySelector('form'), er = f.querySelector('.err'), ie = f.querySelector('input[name=e]'); ie.value = addr;
      var good = function () { addr = String(ie.value || '').trim().toLowerCase(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(addr)) { er.textContent = '이메일 주소를 확인해 주세요.'; return false; } return true; };
      f.addEventListener('submit', async function (e) {
        e.preventDefault(); er.textContent = ''; if (!good()) return;
        var b = f.querySelector('[type=submit]'); b.disabled = true; b.textContent = '보내는 중...';
        var r = await M.recover(addr);
        if (r.ok) { step2(true); return; }
        er.textContent = r.msg; b.disabled = false; b.textContent = '인증번호 메일 받기';
      });
      f.querySelector('[data-havecode]').addEventListener('click', function () { er.textContent = ''; if (good()) step2(false); });
      ie.focus();
    }
    function step2(sent) {
      w.innerHTML = '<form novalidate><b class="h">인증번호와 새 비밀번호</b>'
        + '<p><b>' + esc(addr) + '</b> ' + (sent ? '로 인증번호를 보냈습니다. 회원 로그인에 등록된 주소가 아니면 메일이 가지 않습니다.' : '로 받은 인증번호를 넣어 주세요.') + '</p>'
        + '<label>인증번호 (메일로 받은 숫자)<input type="text" name="c" inputmode="numeric" autocomplete="one-time-code" maxlength="12" required></label>'
        + '<label>새 비밀번호<input type="password" name="p" autocomplete="new-password" required></label>'
        + '<label>한 번 더<input type="password" name="q" autocomplete="new-password" required></label>'
        + '<div class="err" role="alert"></div>'
        + '<div class="btns"><button type="submit" class="s9cv-btn">비밀번호 바꾸기</button><button type="button" class="s9cv-btn line" data-again>인증번호 다시 받기</button><button type="button" class="s9cv-btn line" data-close>닫기</button></div>' + help + '</form>';
      var f = w.querySelector('form'), er = f.querySelector('.err'), q = function (n) { return f.querySelector('input[name=' + n + ']'); };
      f.addEventListener('submit', async function (e) {
        e.preventDefault(); er.textContent = '';
        var code = String(q('c').value || '').replace(/\D/g, ''), p = q('p').value;
        if (code.length < 6) { er.textContent = '메일로 받은 인증번호를 넣어 주세요.'; return; }
        if (p.length < 6) { er.textContent = '새 비밀번호는 6자 이상으로 정해 주세요.'; return; }
        if (p === '1234') { er.textContent = '임시 비밀번호와 다른 비밀번호로 정해 주세요.'; return; }
        if (p !== q('q').value) { er.textContent = '두 번 넣은 비밀번호가 달라요.'; return; }
        var b = f.querySelector('[type=submit]'); b.disabled = true; b.textContent = '확인 중...';
        if (!verified) { var v = await M.verifyCode(addr, code); if (!v.ok) { er.textContent = v.msg; b.disabled = false; b.textContent = '비밀번호 바꾸기'; return; } verified = true; }   // 인증번호는 한 번만 쓸 수 있음
        var r = await M.setPassword(p);
        if (r.ok) { done = true; w.remove(); last = null; load(false); return; }
        er.textContent = r.msg; b.disabled = false; b.textContent = '비밀번호 바꾸기';
      });
      f.querySelector('[data-again]').addEventListener('click', function () { if (!verified) step1(); });
      q('c').focus();
    }
    // 인증만 하고 비밀번호를 정하지 않은 채 닫으면 로그인 상태를 남기지 않음
    w.addEventListener('click', function (e) { var t = e.target; if (!t.closest) return; if (t.closest('[data-close]')) { if (verified && !done) { M.logout(); } w.remove(); } });
    step1();
  }

  // ── 시작: 게시글 본문이 그려진 뒤에 ──
  // ── [v1.3] 보강 칸 ([v1.4] 부터 관리자용) ─────────────────────────────────────────────────
  //   · 관리자 계정으로 로그인한 사람에게만 나온다. 관리자인지는 서버 함수 case-fix 가 로그인 토큰으로 확인하고, 화면은 받은 것만 그린다.
  //   · 관리자가 저장한 내용은 보강 표에만 들어가고 회원에게 바로 나가지 않는다. 정리와 대표 확인을 거쳐 회원 전용 내용에 들어간다.
  //   · 사진은 진단실과 같은 사진 보관함의 fix/글번호/ 아래에 올린다(올리기는 진단실과 같은 공개용 키, 붙이기는 서버가 관리자 확인 뒤에만 받음).
  //   · 되돌리기: 이 묶음과 [v1.3] 으로 표시한 곳을 지우면 v1.2 와 같다.
  var FX_ITEM = { inspect: '점검 결과와 수치', basis: '그렇게 판단한 이유', cause: '원인', action: '수리 내용', parts: '교환 부품', result: '작업 후 결과', verify: '작업 후 확인 방법', labor: '작업 시간', principle: '시스템 원리', photo: '사진', other: '그 밖의 내용' };
  var FX_MISS = { inspect: '점검 결과', basis: '판단 이유', cause: '원인', cause_confirm: '원인 확정 여부', action: '수리 내용', result: '작업 후 결과', verify: '작업 후 확인 방법', labor: '작업 시간', photo: '사진' };
  var FX_WARN = { plate: '차량번호', vin: '차대번호', phone: '전화번호', email: '메일 주소' };
  var FX_MAX = 8;
  var SECS = [['inspect', '점검 결과'], ['basis', '그렇게 판단한 이유'], ['cause', '원인'], ['action', '실제 조치'], ['recommend', '권고 사항'], ['parts', '교환 부품'], ['result', '작업 후 확인'], ['labor', '작업 시간'], ['points', '핵심 포인트'], ['principle', '시스템 원리']];   // [v1.7] 사진을 넣을 수 있는 칸(서버와 같은 목록)
  var fx = { j: null, forIdx: '', no: '', busy: false, drafts: {}, msg: {}, openPaid: false, pick: '', ask: '', dask: '', pos: null };   // [v1.5] dask: 반려·제외·되돌림을 한 번 누른 것 · [v1.7] pos: 사진 위치·설명에 적던 값
  //   // [v1.4] pick: 저장된 사진 고르는 칸이 열린 항목, ask: 삭제를 한 번 누른 사진

  async function fixCall(body) {
    var t = ''; try { t = await M.token(); } catch (e) { t = ''; }
    if (!t) return { ok: false, status: 401, j: null };
    body.session = t;
    try {
      var res = await fetch(FIX, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      var j = null; try { j = await res.json(); } catch (e) { j = null; }
      return { ok: res.ok, status: res.status, j: j };
    } catch (e) { return { ok: false, status: 0, j: null }; }
  }
  function fixEl() {
    var b = mount(), el = b.querySelector('#s9fx');
    if (!el) { el = document.createElement('div'); el.id = 's9fx'; el.addEventListener('change', fixChange); el.addEventListener('paste', fixPaste); b.appendChild(el); }   // [v1.4] paste
    return el;
  }
  function fixDrop() { fx.j = null; var el = box && box.querySelector ? box.querySelector('#s9fx') : null; if (el) el.remove(); }
  // [v1.8] 관리자가 아닌 것으로 확인된 계정을 이 창(탭)에서만 기억한다. 메일 주소 대신 짧은 확인값만 둔다
  var FX_NO_KEY = 's9fx_no_v1';
  function fixMark(s) { var h = 5381, i; s = String(s || '').toLowerCase(); for (i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return s ? h.toString(36) : ''; }
  function fixKnownNo() { try { var m = fixMark(M.email()); return !!m && sessionStorage.getItem(FX_NO_KEY) === m; } catch (e) { return false; } }
  function fixNoSet(who) { try { if (who) sessionStorage.setItem(FX_NO_KEY, fixMark(who)); else sessionStorage.removeItem(FX_NO_KEY); } catch (e) { /* 저장 못 해도 계속 */ } }
  function fixAfter(j) {   // 회원 전용 칸을 그린 뒤에 부름
    if (!M.signedIn()) { fx.no = ''; fx.drafts = {}; fx.msg = {}; fx.pick = ''; fx.ask = ''; fx.dask = ''; fx.pos = null; fixDrop(); return; }
    var want = FIXQ || !!(j && j.locked && j.locked.reason === 'not_ready')
      || (!!(j && j.case) && !fixKnownNo());   // [v1.8] 판매 중인 사례에서도 관리자에게는 보강 칸을 연다. 관리자가 아닌 계정은 이 창에서 한 번만 묻는다
    if (!want || fx.no === idx + '|' + M.email()) { fixDrop(); return; }
    if (fx.j && fx.forIdx === idx) { fixRender(); return; }
    fixLoad();
  }
  async function fixLoad() {
    if (fx.busy) return; fx.busy = true;
    var who = M.email(), r = await fixCall({ action: 'get', idx: idx });
    fx.busy = false;
    if (r.ok && r.j && r.j.staff && r.j.case) { fixNoSet(''); fx.j = r.j; fx.forIdx = idx; fixRender(); }
    else {   // 관리자가 아니면 이 글에서는 다시 묻지 않음
      if (r.status === 403) { fx.no = idx + '|' + who; if (r.j && r.j.reason === 'none') fixNoSet(who); }   // [v1.8] 관리자 계정이 아니라는 답만 기억한다(비밀번호를 바꿔야 하는 관리자는 기억하지 않음)
      fixDrop();
    }
  }
  async function fixReload() { var r = await fixCall({ action: 'get', idx: idx }); if (r.ok && r.j && r.j.staff && r.j.case) { fx.j = r.j; fx.forIdx = idx; } return r; }

  function fixDraft(key, f) {
    if (!fx.drafts[key]) fx.drafts[key] = { text: f ? (f.answer || '') : '', item: 'other', q: '', why: '', photos: f ? (f.photos || []).map(function (p) { return { path: p.path, url: p.url, caption: p.caption || '', linked: !!p.linked, saved: true }; }) : [] };   // [v1.4] linked: 저장된 사진을 연결한 것, saved: 이미 저장된 답에 붙어 있는 것
    return fx.drafts[key];
  }
  function fixKeep() {   // 다시 그리기 전에 적던 글을 보관
    var el = box && box.querySelector ? box.querySelector('#s9fx') : null; if (!el) return;
    var dt = el.querySelector('details.s9fx-paid'); if (dt) fx.openPaid = !!dt.open;
    Array.prototype.forEach.call(el.querySelectorAll('[data-fxkey]'), function (it) {
      var d = fx.drafts[it.getAttribute('data-fxkey')]; if (!d) return;
      var ta = it.querySelector('textarea[data-fxtext]'); if (ta) d.text = ta.value;
      Array.prototype.forEach.call(it.querySelectorAll('input[data-fxcap]'), function (i) { var n = +i.getAttribute('data-fxcap'); if (d.photos[n]) d.photos[n].caption = i.value; });
      var q = it.querySelector('input[data-fxq]'); if (q) d.q = q.value;
      var wy = it.querySelector('input[data-fxwhy]'); if (wy) d.why = wy.value;   // [v1.5] 반려·제외 사유
      var sel = it.querySelector('select[data-fxitem]'); if (sel) d.item = sel.value;
    });
    if (fx.pos) {   // [v1.7] 사진 위치·설명에 적던 값
      Array.prototype.forEach.call(el.querySelectorAll('select[data-fxsec]'), function (s) { var r = fx.pos.rows[+s.getAttribute('data-fxsec')]; if (r) r.section = s.value; });
      Array.prototype.forEach.call(el.querySelectorAll('input[data-fxpcap]'), function (i) { var r = fx.pos.rows[+i.getAttribute('data-fxpcap')]; if (r) r.caption = i.value; });
    }
  }
  function fixItemSelect(cur) {
    return '<select data-fxitem aria-label="항목">' + Object.keys(FX_ITEM).map(function (k) { return '<option value="' + k + '"' + ((cur || 'other') === k ? ' selected' : '') + '>' + esc(FX_ITEM[k]) + '</option>'; }).join('') + '</select>';
  }
  function fixStored() { return ((fx.j && fx.j.paid && fx.j.paid.photos) || []).filter(function (p) { return p && p.path && /^https:\/\//.test(p.url || ''); }); }   // [v1.4] 이 사례에 저장된 사진(답에 연결할 수 있는 것)
  function fixFormHTML(key, d, ph) {   // [v1.4] 연결한 사진 표시, 삭제(두 번 누름), 저장된 사진 연결, Ctrl+V 안내
    var stored = fixStored();
    var h = '<textarea data-fxtext rows="3" maxlength="4000" placeholder="' + esc(ph) + '">' + esc(d.text) + '</textarea>';
    if (d.photos.length) h += '<div class="s9fx-ph">' + d.photos.map(function (p, n) {
      var ask = fx.ask === key + '|' + n;
      return '<figure' + (p.linked ? ' class="linked"' : '') + '><a href="' + esc(p.url) + '" target="_blank" rel="noopener" data-zoom><img loading="lazy" src="' + esc(p.url) + '" alt="붙인 사진 ' + (n + 1) + '"></a>'
        + (p.linked ? '<span class="s9fx-badge">저장된 사진</span>' : '')
        + '<input type="text" data-fxcap="' + n + '" maxlength="200" placeholder="사진 설명" value="' + esc(p.caption) + '">'
        + (p.linked ? '<button type="button" class="s9fx-link" data-act="fix-rm" data-n="' + n + '">연결 끊기</button>'
          : '<button type="button" class="s9fx-link' + (ask ? ' warn' : '') + '" data-act="fix-del" data-n="' + n + '">' + (ask ? '한 번 더 누르면 지웁니다' : '삭제') + '</button>')
        + '</figure>';
    }).join('') + '</div>';
    h += '<div class="s9cv-btns"><button type="button" class="s9cv-btn" data-act="fix-save">저장</button>'
      + '<label class="s9cv-btn line s9fx-file">사진 붙이기<input type="file" accept="image/*" multiple data-fxfile hidden></label>'
      + (stored.length ? '<button type="button" class="s9cv-btn line" data-act="fix-pick">' + (fx.pick === key ? '저장된 사진 닫기' : '저장된 사진 연결') + '</button>' : '')
      + '<span class="s9cv-sub s9fx-hint">복사한 사진은 글 칸을 누르고 Ctrl+V로 붙일 수 있습니다</span></div>';
    if (fx.pick === key && stored.length) h += '<div class="s9fx-pick"><p class="s9cv-sub">이 답과 관련된 사진을 누르면 연결됩니다. 다시 누르면 끊깁니다. 연결한 뒤 「저장」을 눌러야 남습니다.</p><div class="s9fx-pkg">' + stored.map(function (p, i) {
      var on = d.photos.some(function (x) { return x.path === p.path; });
      return '<figure class="' + (on ? 'on' : '') + '"><button type="button" data-act="fix-link" data-i="' + i + '" aria-pressed="' + (on ? 'true' : 'false') + '"><img loading="lazy" src="' + esc(p.url) + '" alt="저장된 사진 ' + (i + 1) + '"></button>'
        + '<span class="s9fx-badge">' + (on ? '연결됨' : '연결') + '</span><figcaption>' + esc(p.caption || '') + '</figcaption></figure>';
    }).join('') + '</div></div>';
    return h + '<p class="s9cv-msg" data-fxmsg role="status">' + esc(fx.msg[key] || '') + '</p>';
  }
  // 차량 확인용(차량번호·차대번호): 서버가 관리자 확인 뒤에만 보내 준다. 화면은 그리기만 하고 어디에도 저장하지 않는다.
  // 로그아웃하거나 계정이 바뀌면 보강 칸과 함께 지워진다(fixDrop). 저장·요청을 보낼 때 이 값은 보내지 않는다.
  function fixIdentHTML(n) {
    n = n || {};
    var ph = (n.photos || []).filter(function (p) { return p && /^https:\/\//.test(p.url || ''); });
    var h = '<div class="s9fx-id"><b>차량 확인용</b> <span class="s9cv-sub">관리자에게만 보입니다. 회원 전용 내용에는 넣지 않습니다.</span>';
    if (n.error) return h + '<p class="s9cv-sub">차량번호·차대번호를 불러오지 못했습니다. 화면을 새로 고쳐 주세요.</p></div>';
    if (!n.plate && !n.vin && !ph.length) return h + '<p class="s9cv-sub">이 사례에는 차량번호·차대번호 기록이 없습니다.</p></div>';
    var none = '<span class="s9cv-sub">기록 없음</span>';
    if (n.plate || n.vin) h += '<div class="s9fx-idrow"><span class="s9fx-idk">차량번호</span><span class="s9fx-idv" data-fxid="plate">' + (n.plate ? esc(n.plate) : none) + '</span></div>'
      + '<div class="s9fx-idrow"><span class="s9fx-idk">차대번호</span><span class="s9fx-idv" data-fxid="vin">' + (n.vin ? esc(n.vin) : none) + '</span></div>'
      + '<p class="s9cv-sub">' + (n.from === 'diag' ? '진단실 기록에서 가져왔습니다.' : '내부 기록에서 가져왔습니다.') + '</p>';
    else h += '<p class="s9cv-sub">이 사례는 번호가 글자로 저장돼 있지 않습니다. 아래 사진에서 확인해 주세요.</p>';
    if (ph.length) h += '<div class="s9cv-photos">' + ph.map(function (p, i) {
      return '<figure><a href="' + esc(p.url) + '" target="_blank" rel="noopener" data-zoom><img loading="lazy" src="' + esc(p.url) + '" alt="번호 확인용 사진 ' + (i + 1) + '"></a>'
        + (p.caption ? '<figcaption>' + esc(p.caption) + '</figcaption>' : '') + '</figure>';
    }).join('') + '</div>';
    return h + '</div>';
  }
  // ── [v1.5] 반려·제외 ──
  //   · 반려: 내용을 채워 다시 검수할 사례로 표시한다(회원 화면은 "검수 중" 그대로). 제외: 정비사례에서 뺀다(회원과 방문자에게 보이지 않음).
  //   · 둘 다 사유를 적고 두 번 눌러야 하고, 되돌릴 수 있다. 확인과 기록은 서버 함수 case-fix 가 한다.
  function fixWhen(s) {
    var d = new Date(s); if (!s || isNaN(d.getTime())) return '';
    var p2 = function (n) { return (n < 10 ? '0' : '') + n; };
    return (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + p2(d.getHours()) + ':' + p2(d.getMinutes());
  }
  function fixDecHTML(j) {
    var dc = j.decision; if (!dc) return '';
    var st = dc.state === 'rejected' || dc.state === 'excluded' ? dc.state : 'none', d = fixDraft('dec', null);
    var meta = [dc.by || '', fixWhen(dc.at)].filter(Boolean).join(' · ');
    var why = dc.reason ? '<p class="s9fx-why">사유: ' + esc(dc.reason) + (meta ? ' <span class="s9cv-sub">(' + esc(meta) + ')</span>' : '') + '</p>' : (meta ? '<p class="s9cv-sub">' + esc(meta) + '</p>' : '');
    var btn = function (k, label, sure) { var on = fx.dask === k; return '<button type="button" class="s9cv-btn line' + (on ? ' warn' : '') + '" data-act="fix-dec" data-d="' + k + '">' + (on ? sure : label) + '</button>'; };
    var h = '<div class="s9fx-item dec ' + st + '" data-fxkey="dec">';
    if (st === 'excluded') {
      h += '<p class="s9fx-q"><b>제외한 사례입니다.</b> 회원과 방문자에게 보이지 않습니다.</p>' + why
        + '<p class="s9cv-sub">게시판 글은 그대로 남아 있습니다. 글도 내리려면 아임웹 관리 화면에서 비공개 처리해 주세요.</p>'
        + '<div class="s9cv-btns">' + btn('restore', '되살리기', '한 번 더 누르면 되살립니다') + '</div>';
    } else {
      h += st === 'rejected'
        ? '<p class="s9fx-q"><b>반려한 사례입니다.</b> 내용을 채운 뒤 다시 검수합니다. 회원 화면은 "검수 중" 그대로입니다.</p>' + why
        : '<p class="s9fx-q"><b>정비사례로 부족할 때</b> <span class="s9cv-sub">반려: 내용을 채워 다시 검수할 사례로 표시합니다. 제외: 정비사례에서 뺍니다(회원과 방문자에게 보이지 않음). 둘 다 되돌릴 수 있습니다.</span></p>';
      h += '<input type="text" data-fxwhy maxlength="300" placeholder="' + (st === 'rejected' ? '제외하려면 사유를 적어 주세요' : '사유 (예: 점검 기록과 작업 후 확인이 없음)') + '" value="' + esc(d.why || '') + '">'
        + '<div class="s9cv-btns">' + (st === 'rejected' ? btn('restore', '반려 풀기', '한 번 더 누르면 풉니다') : btn('reject', '반려', '한 번 더 누르면 반려합니다'))
        + btn('exclude', '제외', '한 번 더 누르면 제외합니다') + '</div>';
    }
    return h + '<p class="s9cv-msg" data-fxmsg role="status">' + esc(fx.msg.dec || '') + '</p></div>';
  }
  async function fixDecide(k, btn) {
    var d = fx.drafts.dec || { why: '' }, why = (d.why || '').trim();
    if (k !== 'restore' && why.length < 2) { fx.msg.dec = '사유를 적어 주세요.'; fixRender(); return; }
    if (btn) btn.disabled = true;
    var r = await fixCall({ action: 'decide', idx: idx, decision: k, reason: k === 'restore' ? '' : why });
    if (r.ok && r.j && r.j.ok) {
      var w = (r.j.warn || []).map(function (x) { return FX_WARN[x]; }).filter(Boolean);
      delete fx.drafts.dec;
      await fixReload();
      fx.msg.dec = (k === 'reject' ? '반려했습니다.' : k === 'exclude' ? '제외했습니다. 회원과 방문자에게는 이제 보이지 않습니다.' : '되돌렸습니다.')
        + (w.length ? ' 사유에 ' + w.join('·') + '(으)로 보이는 글자가 있습니다.' : '');
    } else fx.msg.dec = fixFail(r, '처리하지 못했습니다.');
    fixRender();
  }

  function fixRender() {
    var j = fx.j; if (!j || !j.case) return;
    var el = fixEl(), c = j.case, list = j.fixes || [], h = '';
    var nOpen = list.filter(function (f) { return f.status === 'open'; }).length, nAns = list.filter(function (f) { return f.status === 'answered'; }).length;
    h += '<div class="s9cv-card s9fx-card"><div class="s9cv-head"><b>관리자용 · 사례 보강</b><span class="s9cv-tag">관리자</span>'
      + '<span class="s9cv-who">' + esc((j.staff && j.staff.name) || '') + ' <a href="/cases/?s9fix=list">보강할 사례 목록</a></span></div><div class="s9cv-body">';
    h += '<p class="s9cv-sub">이 칸은 관리자 계정에만 보입니다. 여기에 적은 내용은 회원에게 바로 나가지 않고, 정리와 대표 확인을 거쳐 회원 전용 내용에 들어갑니다. 차량번호·차대번호·고객 정보가 보이는 사진은 올리지 마세요.</p>';
    h += fixIdentHTML(j.internal);
    var dst = j.decision ? (j.decision.state === 'rejected' || j.decision.state === 'excluded' ? j.decision.state : 'none') : '';   // [v1.5] 반려·제외 상태. 서버가 알려 주지 않으면 빈 값(칸을 그리지 않음)
    if (dst === 'rejected' || dst === 'excluded') h += fixDecHTML(j);
    if (dst !== 'excluded') h += '<p><b>' + (c.ready ? '판매 중인 사례입니다.' : c.can_sell ? '판매 전입니다. 원인·수리 내용·작업 후 결과는 채워져 있습니다.' : '판매 전입니다. 원인·수리 내용·작업 후 결과가 모두 있어야 판매를 켤 수 있습니다.') + '</b></p>';
    if (j.missing && j.missing.length) h += '<p class="s9cv-sub">비어 있는 것</p><ul class="s9cv-toc s9fx-miss">' + j.missing.map(function (k) { return '<li>' + esc(FX_MISS[k] || k) + '</li>'; }).join('') + '</ul>';
    if (dst === 'none') h += fixDecHTML(j);   // [v1.5]
    h += '<details class="s9fx-paid"' + (fx.openPaid ? ' open' : '') + '><summary>지금 저장된 회원 전용 내용 보기</summary><div class="s9fx-paidin">' + (paidHTML(j.paid || {}) || '<p class="s9cv-sub">저장된 내용이 없습니다.</p>') + '</div></details>';
    if (dst === 'excluded') { el.innerHTML = h + '<p class="s9cv-sub">제외한 사례는 되살린 뒤에 보강할 수 있습니다.</p></div></div>'; fixLinks(el, j, list); return; }   // [v1.5]
    h += fixPosHTML(j);   // [v1.7] 사진 위치와 설명
    h += '<h4>보강 요청 ' + nOpen + '건 · 검수를 기다리는 답 ' + nAns + '건</h4>';
    list.forEach(function (f) {
      var key = 'f' + f.id;
      h += '<div class="s9fx-item ' + esc(f.status) + '" data-fxkey="' + key + '"><p class="s9fx-q"><span class="s9fx-chip">' + esc(FX_ITEM[f.item] || FX_ITEM.other) + '</span> ' + esc(f.question) + '</p>';
      if (f.status === 'merged') h += '<p class="s9cv-sub">회원 전용 내용에 반영했습니다.</p>' + (f.answer ? '<p>' + br(f.answer) + '</p>' : '');
      else h += (f.status === 'answered' ? '<p class="s9cv-sub">' + esc(f.by || '관리자') + ' 님이 적음 · 검수를 기다리는 중입니다. 고쳐서 다시 저장할 수 있습니다.</p>' : '')
        + fixFormHTML(key, fixDraft(key, f), '이 차량에서 실제로 한 것만 적어 주세요. 모르는 것은 비워 두세요.');
      h += '</div>';
    });
    var nd = fixDraft('new', null);
    h += '<div class="s9fx-item new" data-fxkey="new"><p class="s9fx-q"><b>요청에 없는 내용 보태기</b></p>' + fixItemSelect(nd.item)
      + fixFormHTML('new', nd, '측정값, 교환한 부품과 품번, 작업 시간, 수리 뒤에 확인한 방법 등') + '</div>';
    var rd = fixDraft('req', null);
    h += '<div class="s9fx-item req" data-fxkey="req"><p class="s9fx-q"><b>보강 요청 남기기</b> <span class="s9cv-sub">무엇을 더 채워야 하는지 적어 둡니다</span></p>' + fixItemSelect(rd.item)
      + '<input type="text" data-fxq maxlength="500" placeholder="무엇을 채워야 하는지" value="' + esc(rd.q || '') + '">'
      + '<div class="s9cv-btns"><button type="button" class="s9cv-btn line" data-act="fix-req">요청 남기기</button></div><p class="s9cv-msg" data-fxmsg role="status">' + esc(fx.msg.req || '') + '</p></div>';
    el.innerHTML = h + '</div></div>';
    fixLinks(el, j, list);   // [v1.4]
  }

  // ── [v1.7] 사진 위치와 설명: 이 사례에 저장된 사진을 회원 전용 내용의 어느 칸에 넣을지와 사진 설명을 정한다. 저장하면 회원 화면에 바로 반영된다(서버 함수가 관리자 확인 뒤 저장) ──
  function fixPosDraft() {
    var st = fixStored(), sig = st.map(function (p) { return p.path; }).join('|');
    if (!fx.pos || fx.pos.sig !== sig) fx.pos = { sig: sig, rows: st.map(function (p) { return { path: p.path, url: p.url, section: p.section || '', caption: p.caption || '' }; }) };
    return fx.pos;
  }
  function fixPosHTML(j) {
    var d = fixPosDraft(); if (!d.rows.length) return '';
    var p = j.paid || {};
    var filled = { inspect: !!p.inspect, basis: !!p.basis, cause: !!p.cause, action: !!p.action, recommend: !!p.recommend, parts: !!(p.parts && p.parts.length),
      result: !!(p.result || (p.verification || []).some(function (v) { return VERIFY[v]; })), labor: !!(p.labor_minutes != null || p.labor_hours != null || p.labor_note), points: !!p.points, principle: !!p.principle };
    var h = '<div class="s9fx-posbox" data-fxkey="pos"><p class="s9fx-q"><b>사진 위치와 설명</b> <span class="s9cv-sub">사진마다 회원 전용 내용의 어느 칸에 넣을지 고르고 설명을 적습니다</span></p><div class="s9fx-pos">';
    d.rows.forEach(function (r, i) {
      h += '<figure><a href="' + esc(r.url) + '" target="_blank" rel="noopener" data-zoom data-cap="' + esc(r.caption) + '"><img loading="lazy" src="' + esc(r.url) + '" alt="사진 ' + (i + 1) + '"></a><div class="s9fx-posf"><b>사진 ' + (i + 1) + '</b>'
        + '<label>넣을 칸<select data-fxsec="' + i + '"><option value="">맨 아래 「사진」 칸</option>'
        + SECS.map(function (s) { return '<option value="' + s[0] + '"' + (r.section === s[0] ? ' selected' : '') + '>' + esc(s[1]) + (filled[s[0]] ? '' : ' (내용 없음)') + '</option>'; }).join('') + '</select></label>'
        + '<label>사진 설명<input type="text" data-fxpcap="' + i + '" maxlength="300" placeholder="이 사진이 무엇을 보여 주는지" value="' + esc(r.caption) + '"></label></div></figure>';
    });
    return h + '</div><p class="s9cv-sub">「저장」을 누르면 회원 화면에 바로 반영됩니다. 내용이 없는 칸을 고른 사진은 맨 아래 「사진」 칸에 나옵니다. 설명에 차량번호·차대번호·고객 정보는 적지 마세요.</p>'
      + '<div class="s9cv-btns"><button type="button" class="s9cv-btn" data-act="fix-pos">사진 위치·설명 저장</button></div><p class="s9cv-msg" data-fxmsg role="status">' + esc(fx.msg.pos || '') + '</p></div>';
  }
  async function fixPosSave(btn) {
    var d = fx.pos; if (!d || !d.rows.length || btn.disabled) return;
    btn.disabled = true; btn.textContent = '저장 중...';
    var r = await fixCall({ action: 'photo_set', idx: idx, photos: d.rows.map(function (x) { return { path: x.path, section: x.section || '', caption: (x.caption || '').trim() }; }) });
    if (r.ok && r.j && r.j.ok) {
      fx.pos = null; fx.openPaid = true;
      await fixReload();
      fx.msg.pos = r.j.changed ? '저장했습니다. 회원 화면에 바로 반영됩니다. 위의 「지금 저장된 회원 전용 내용 보기」에서 확인할 수 있습니다.' : '바뀐 것이 없습니다.';
      if (r.j.changed && last && last.j && last.j.paid) { fixRender(); last = null; load(false); return; }   // 이 창에 열려 있는 회원 전용 내용도 새로 받아 그린다(다시 차감하지 않는다)
    } else fx.msg.pos = fixFail(r, '저장하지 못했습니다.');
    fixRender();
  }

  function fixClick(act, a) {
    var it = a.closest('[data-fxkey]'); if (!it) return;
    var key = it.getAttribute('data-fxkey'), d, n;
    fixKeep(); fx.msg = {};
    if (act !== 'fix-del') fx.ask = '';
    if (act !== 'fix-dec') fx.dask = '';   // [v1.5]
    if (act === 'fix-rm') { d = fx.drafts[key]; if (d) { d.photos.splice(+a.getAttribute('data-n'), 1); fx.msg[key] = '사진 연결을 끊었습니다. 「저장」을 눌러야 남습니다.'; } fixRender(); }   // [v1.4] 연결 끊기(파일은 그대로)
    else if (act === 'fix-del') { n = +a.getAttribute('data-n'); if (fx.ask === key + '|' + n) { fx.ask = ''; fixDel(key, n, a); } else { fx.ask = key + '|' + n; fixRender(); } }   // [v1.4] 두 번 눌러야 지움
    else if (act === 'fix-pick') { fx.pick = fx.pick === key ? '' : key; fixRender(); }   // [v1.4]
    else if (act === 'fix-link') fixLink(key, +a.getAttribute('data-i'));   // [v1.4]
    else if (act === 'fix-save') fixSave(key, a);
    else if (act === 'fix-req') fixReq(a);
    else if (act === 'fix-pos') fixPosSave(a);   // [v1.7]
    else if (act === 'fix-dec') { var dk = a.getAttribute('data-d'); if (fx.dask === dk) { fx.dask = ''; fixDecide(dk, a); } else { fx.dask = dk; fixRender(); } }   // [v1.5] 두 번 눌러야 결정한다
  }
  // [v1.4] 저장된 사진을 이 답에 연결하거나 끊기 (사진과 답의 연결고리). 「저장」을 눌러야 서버에 남는다
  function fixLink(key, i) {
    var d = fx.drafts[key], p = fixStored()[i]; if (!d || !p) return;
    var at = -1; d.photos.forEach(function (x, k) { if (x.path === p.path) at = k; });
    if (at >= 0) d.photos.splice(at, 1);
    else if (d.photos.length >= FX_MAX) fx.msg[key] = '사진은 한 항목에 ' + FX_MAX + '장까지 붙일 수 있습니다.';
    else d.photos.push({ path: p.path, url: p.url, caption: p.caption || '', linked: true, saved: false });
    fixRender();
  }
  // [v1.4] 붙인 사진 지우기: 이 화면에서 올린 사진의 파일까지 지운다. 저장된 답에 붙어 있던 사진이면 그 답에서도 뺀다(서버가 확인)
  async function fixDel(key, n, btn) {
    var d = fx.drafts[key], p = d && d.photos[n]; if (!p || p.linked) return;
    if (btn) btn.disabled = true;
    var body = { action: 'photo_del', idx: idx, path: p.path };
    if (p.saved && /^f\d+$/.test(key)) body.id = +key.slice(1);
    var r = await fixCall(body);
    if (r.ok && r.j && r.j.ok) {
      d.photos.splice(n, 1);
      if (body.id) await fixReload();
      fx.msg[key] = r.j.removed === false ? '목록에서 뺐습니다. 파일은 이미 없거나 지우지 못했습니다.' : '사진을 지웠습니다.';
    } else fx.msg[key] = fixFail(r, '사진을 지우지 못했습니다.');
    fixRender();
  }
  // [v1.4] 미리보기(지금 저장된 회원 전용 내용)의 사진마다 어느 답과 연결됐는지 보여 준다 (저장된 연결만)
  function fixLinks(el, j, list) {
    var stored = (j.paid && j.paid.photos) || [], figs = el.querySelectorAll('.s9fx-paidin .s9cv-photos figure[data-pi]');   // [v1.7] 칸 안에 들어간 사진도 찾는다
    Array.prototype.forEach.call(figs, function (fg, i) {
      var p = stored[+fg.getAttribute('data-pi')], names = []; if (!p || !p.path) return;
      list.forEach(function (f) {
        if (!(f.photos || []).some(function (x) { return x.linked && x.path === p.path; })) return;
        var nm = FX_ITEM[f.item] || FX_ITEM.other; if (names.indexOf(nm) < 0) names.push(nm);
      });
      if (!names.length) return;
      var s = document.createElement('div'); s.className = 's9fx-links'; s.textContent = '연결된 답: ' + names.join(', '); fg.appendChild(s);
    });
  }
  function fixFail(r, what) { return (r.j && r.j.error) || (r.status === 401 ? '로그인이 풀렸습니다. 다시 로그인해 주세요.' : what + ' 잠시 후 다시 시도해 주세요.'); }
  async function fixSave(key, btn) {
    var d = fx.drafts[key]; if (!d || btn.disabled) return;
    var text = (d.text || '').trim();
    if (!text && !d.photos.length) { fx.msg[key] = '내용을 적거나 사진을 붙여 주세요.'; fixRender(); return; }
    btn.disabled = true; btn.textContent = '저장 중...';
    var body = { action: 'save', idx: idx, answer: text, photos: d.photos.map(function (p) { return { path: p.path, caption: (p.caption || '').trim() }; }) };
    if (key === 'new') body.item = d.item || 'other'; else body.id = +key.slice(1);
    var r = await fixCall(body);
    if (r.ok && r.j && r.j.ok) {
      var w = (r.j.warn || []).map(function (k) { return FX_WARN[k]; }).filter(Boolean);
      delete fx.drafts[key]; if (fx.pick === key) fx.pick = '';   // [v1.4]
      await fixReload();
      fx.msg[key] = '저장했습니다. 정리와 대표 확인을 거쳐 회원 전용 내용에 들어갑니다.' + (w.length ? ' ' + w.join('·') + '(으)로 보이는 글자가 있습니다. 회원 전용 내용에는 빼고 넣습니다.' : '');
    } else fx.msg[key] = fixFail(r, '저장하지 못했습니다.');
    fixRender();
  }
  async function fixReq(btn) {
    var d = fx.drafts.req; if (!d || btn.disabled) return;
    var q = (d.q || '').trim();
    if (q.length < 2) { fx.msg.req = '무엇을 채워야 하는지 적어 주세요.'; fixRender(); return; }
    btn.disabled = true;
    var r = await fixCall({ action: 'request', idx: idx, item: d.item || 'other', question: q });
    if (r.ok && r.j && r.j.ok) { delete fx.drafts.req; await fixReload(); fx.msg.req = '요청을 남겼습니다.'; }
    else fx.msg.req = fixFail(r, '남기지 못했습니다.');
    fixRender();
  }

  // 사진 올리기: 큰 사진은 긴 쪽 1800px JPEG 로 줄여서, 진단실과 같은 사진 보관함의 fix/글번호/ 아래에 올린다
  function fixRand() {
    var s = '', abc = 'abcdefghijklmnopqrstuvwxyz0123456789';
    try { var a = new Uint8Array(10); window.crypto.getRandomValues(a); for (var i = 0; i < a.length; i++) s += abc.charAt(a[i] % 36); }
    catch (e) { s = ''; while (s.length < 10) s += abc.charAt(Math.floor(Math.random() * 36)); }
    return s;
  }
  async function fixShrink(file) {
    try {
      if (!window.createImageBitmap || file.size < 1500000) return file;
      var bm = await window.createImageBitmap(file), k = Math.min(1, 1800 / Math.max(bm.width, bm.height));
      var cv = document.createElement('canvas'); cv.width = Math.round(bm.width * k); cv.height = Math.round(bm.height * k);
      cv.getContext('2d').drawImage(bm, 0, 0, cv.width, cv.height);
      var blob = await new Promise(function (res) { cv.toBlob(res, 'image/jpeg', 0.86); });
      return (blob && blob.size < file.size) ? blob : file;
    } catch (e) { return file; }
  }
  async function fixUpload(file) {
    var f = await fixShrink(file), type = String(f.type || '').toLowerCase();
    if (!/^image\/(jpeg|png|webp)$/.test(type)) throw new Error('type');
    if (f.size > 12000000) throw new Error('size');
    var path = 'fix/' + idx + '/' + Date.now() + '-' + fixRand() + '.' + (type === 'image/png' ? 'png' : type === 'image/webp' ? 'webp' : 'jpg');
    var res = await fetch(SB + '/storage/v1/object/diag-photos/' + path, { method: 'POST', headers: { 'apikey': KEY, 'Authorization': 'Bearer ' + KEY, 'Content-Type': type, 'x-upsert': 'false' }, body: f });
    if (!res.ok) throw new Error('upload ' + res.status);
    return { path: path, url: SB + '/storage/v1/object/public/diag-photos/' + path, caption: '' };
  }
  async function fixChange(e) {
    var inp = e.target; if (!inp || !inp.hasAttribute || !inp.hasAttribute('data-fxfile')) return;
    var it = inp.closest('[data-fxkey]'); if (!it) return;
    return fixAttach(it.getAttribute('data-fxkey'), it, Array.prototype.slice.call(inp.files || []));
  }
  // [v1.4] 복사한 사진을 글 칸에서 Ctrl+V 로 붙이기. 글과 그림이 함께 복사된 경우(엑셀·워드에서 복사한 글)는 글로 붙게 둔다
  function fixPaste(e) {
    var t = e.target, it = t && t.closest ? t.closest('[data-fxkey]') : null; if (!it) return;
    var key = it.getAttribute('data-fxkey'); if (key === 'req') return;
    var cd = e.clipboardData; if (!cd) return;
    var files = [], i, f;
    if (cd.files && cd.files.length) { for (i = 0; i < cd.files.length; i++) if (/^image\//.test(cd.files[i].type || '')) files.push(cd.files[i]); }
    else if (cd.items) { for (i = 0; i < cd.items.length; i++) if (cd.items[i].kind === 'file' && /^image\//.test(cd.items[i].type || '')) { f = cd.items[i].getAsFile(); if (f) files.push(f); } }
    if (!files.length) return;
    var txt = ''; try { txt = cd.getData('text/plain') || ''; } catch (x) { txt = ''; }
    if (txt.replace(/\s+/g, '')) return;
    e.preventDefault();
    fixAttach(key, it, files);
  }
  async function fixAttach(key, it, files) {
    fixKeep(); fx.msg = {}; fx.ask = '';
    var d = fx.drafts[key]; if (!d) return;
    var room = FX_MAX - d.photos.length, bad = 0, over = files.length > room;
    files = files.slice(0, Math.max(0, room));
    var m = it.querySelector('[data-fxmsg]'); if (m && files.length) m.textContent = '사진을 올리는 중...';
    for (var i = 0; i < files.length; i++) { try { d.photos.push(await fixUpload(files[i])); } catch (err) { bad++; } }
    if (bad) fx.msg[key] = '사진 ' + bad + '장을 올리지 못했습니다. JPG나 PNG 사진인지 확인해 주세요.';
    else if (over) fx.msg[key] = '사진은 한 항목에 ' + FX_MAX + '장까지 붙일 수 있습니다.';
    fixRender();
  }

  // 보강할 사례 목록 (/cases/?s9fix=list · 관리자만)
  async function fixListLoad() {
    var b = mount(); b.style.display = '';
    var head = '<div class="s9cv-card s9fx-card"><div class="s9cv-head"><b>보강할 사례 목록</b><span class="s9cv-tag">관리자</span>' + whoHTML() + '</div><div class="s9cv-body">', tail = '</div></div>';
    if (!M.signedIn()) { b.innerHTML = head + '<p>관리자 계정으로 로그인하면 보강할 사례가 나옵니다.</p><div class="s9cv-btns"><button type="button" class="s9cv-btn" data-act="login">관리자 로그인</button></div>' + tail; return; }
    b.innerHTML = head + '<p class="s9cv-sub">불러오는 중...</p>' + tail;
    var r = await fixCall({ action: 'list' });
    if (!r.ok || !r.j || !r.j.list) {
      var pw = r.j && r.j.reason === 'pw';
      b.innerHTML = head + '<p>' + esc(fixFail(r, '목록을 불러오지 못했습니다.')) + '</p>' + (pw ? '<div class="s9cv-btns"><button type="button" class="s9cv-btn" data-act="pw">비밀번호 바꾸기</button></div>' : '') + tail; return;
    }
    var L = r.j.list, h = head + '<p class="s9cv-sub">판매 전이거나, 보강 요청이나 검수를 기다리는 답이 있는 사례입니다. 제목을 누르면 보강 칸이 열립니다.</p>';
    var row = function (x) {   // [v1.5] 반려 표시와 사유, 제외한 사례는 따로 묶는다
      return '<li><a href="/cases/?s9case=' + esc(x.idx) + '&amp;s9fix=1"><b>' + esc(x.title || x.idx) + '</b></a>'
        + '<span class="s9cv-sub"> ' + (x.state === 'excluded' ? '제외' : x.ready ? '판매 중' : x.can_sell ? '판매 전(켤 수 있음)' : '판매 전') + ' · 요청 ' + (x.open | 0) + '건 · 검수를 기다리는 답 ' + (x.answered | 0) + '건</span>'
        + (x.state === 'rejected' ? '<p class="s9fx-state"><b>반려</b>' + (x.reason ? ' · ' + esc(x.reason) : '') + '</p>' : x.state === 'excluded' && x.reason ? '<p class="s9fx-state exc">사유: ' + esc(x.reason) + '</p>' : '')
        + (x.state !== 'excluded' && x.missing && x.missing.length ? '<ul class="s9cv-toc s9fx-miss">' + x.missing.map(function (k) { return '<li>' + esc(FX_MISS[k] || k) + '</li>'; }).join('') + '</ul>' : '') + '</li>';
    };
    var LA = L.filter(function (x) { return x.state !== 'excluded'; }), LX = L.filter(function (x) { return x.state === 'excluded'; });
    if (!LA.length) h += '<p>보강할 사례가 없습니다.</p>';
    else h += '<ul class="s9fx-list">' + LA.map(row).join('') + '</ul>';
    if (LX.length) h += '<h4>제외한 사례 ' + LX.length + '건</h4><p class="s9cv-sub">회원과 방문자에게 보이지 않습니다. 제목을 누르면 되살릴 수 있습니다.</p><ul class="s9fx-list s9fx-exc">' + LX.map(row).join('') + '</ul>';
    b.innerHTML = h + tail;
  }

  // [v1.7] 확인용 주소(/cases/?s9case=번호)와 보강 목록에서는 이 쪽의 게시판 목록을 가린다(지우지 않는다). 게시판 주소(/cases)와 글 보기 화면은 그대로다
  function hideBoard() {
    if (mode !== 'alone' && mode !== 'fixlist') return;
    try {
      Array.prototype.forEach.call(document.querySelectorAll('._widget_data[data-widget-type="board"]'), function (w) {
        var x = (w.closest && w.closest('[doz_type="widget"]')) || w;
        x.style.display = 'none'; x.setAttribute('data-s9hide', '1');
      });
    } catch (e) { /* 가리지 못해도 계속 */ }
  }
  function start() {
    hideBoard();   // [v1.7]
    var tries = 0;
    (function wait() {
      if (mode !== 'post' || document.querySelector('.board_view .board_txt_area') || tries++ > 24) { load(false); return; }
      setTimeout(wait, 250);
    })();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

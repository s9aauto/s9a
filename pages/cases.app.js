/* 고장코드별 정비사례(/cases) — 게시글 아래 "회원 전용 전체 내용" 칸 (로더 cases.js 가 이 파일을 부름)
   · 공개 글(게시판 본문)은 그대로 두고, 그 아래에 회원 전용 내용을 서버 함수 case-view 에서 받아 그립니다.
   · 유료 내용은 서버가 회원과 열람권을 확인한 뒤에만 줍니다. 이 파일은 받은 것만 그립니다(화면에서 숨기는 방식이 아님).
   · 로그인은 정비제원 페이지와 같은 S9 회원 계정을 씁니다(브라우저 저장 키가 같아 한 번 로그인하면 함께 통합니다).
     정기구독 회원은 구독자만 열리는 페이지(/s9_sub)의 키로 확인하고 따로 로그인하지 않습니다.
   · 주소: /cases/?bmode=view&idx=(게시글 번호) 에서 동작합니다. /cases/?s9case=(번호) 는 게시글 없이 한 건을 보는 확인용입니다.
   · 이 파일에 비밀값은 없습니다(KEY 는 공개용 키).
   · 고친 뒤: push → 5분쯤 뒤 https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/cases.app.js
   v1 2026-12-27 · v1.1 같은 날: 확인용 주소의 공개 항목 제목 크기 고침 · v1.2: 확인용 주소에서 내려갈 때 상단 메뉴에 가리지 않게 */
(function () {
  'use strict';
  if (window.__s9casesLoaded) return;
  window.__s9casesLoaded = true;

  var SB = 'https://sdzcpjogqvhqkrbvzoxx.supabase.co';
  var KEY = 'sb_publishable_LyJzLPc51UEWHtPtLJqqIg_ugA1D_78';
  var FN = SB + '/functions/v1/case-view';
  var PAY_CHECK_URL = SB + '/functions/v1/s9-pay';       // 결제 확인 (정비제원 페이지와 같은 함수)
  var PAY_URL = 'https://s9a.co.kr/1532/?idx=440';       // 열람권 결제 페이지 (정비제원 페이지와 같은 주소)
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
  if (!idx) return;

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
    + '#s9cv .s9cv-note a{color:#666;text-decoration:underline}'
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
    + '.s9cv-modal .help a,.s9cv-modal .help button{color:#666;text-decoration:underline;border:0;background:none;padding:0;font-size:13px;cursor:pointer}';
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

  function paidHTML(p) {
    var h = '';
    h += sec('점검 결과', p.inspect ? '<p>' + br(p.inspect) + '</p>' : '');
    h += sec('그렇게 판단한 이유', p.basis ? '<p>' + br(p.basis) + '</p>' : '');
    h += sec('원인', p.cause ? '<p>' + br(p.cause) + '</p>' : '', p.cause_confirmed === true ? '확정' : p.cause_confirmed === false ? '미확정' : '');
    h += sec('실제 조치', p.action ? '<p>' + br(p.action) + '</p>' : '', p.action_state === 'recommended_only' ? '권고만 했고 실제 조치는 하지 않음' : p.action_state === 'not_performed' ? '조치하지 않음' : '');
    h += sec('권고 사항', p.recommend ? '<p>' + br(p.recommend) + '</p>' : '', '실제로 하지는 않은 작업');
    if (p.parts && p.parts.length) h += sec('교환 부품', '<ul class="s9cv-parts">' + p.parts.map(function (x) { return '<li>' + esc(x.name) + (x.pn ? ' · 품번 ' + esc(x.pn) : '') + '</li>'; }).join('') + '</ul>');
    var ver = (p.verification || []).map(function (v) { return VERIFY[v]; }).filter(Boolean);
    h += sec('작업 후 확인', (p.result ? '<p>' + br(p.result) + '</p>' : '') + (ver.length ? '<p class="s9cv-sub">확인 수준: ' + esc(ver.join(', ')) + '</p>' : ''));
    var lab = '';
    if (p.labor_minutes != null) lab = '약 ' + p.labor_minutes + '분' + (p.labor_minutes >= 60 ? ' (' + (Math.round(p.labor_minutes / 6) / 10) + '시간)' : '');
    else if (p.labor_hours != null) lab = '약 ' + p.labor_hours + '시간';
    h += sec('작업 시간', (lab || p.labor_note) ? '<p>' + esc(lab) + (lab && p.labor_note ? ' · ' : '') + esc(p.labor_note || '') + '</p>' : '', lab ? '이 차량에서 실제로 걸린 시간' : '');
    h += sec('핵심 포인트', p.points ? '<p>' + br(p.points) + '</p>' : '');
    h += sec('시스템 원리', p.principle ? '<p>' + br(p.principle) + '</p>' : '', '일반 설명');
    if (p.photos && p.photos.length) h += sec('사진', '<div class="s9cv-photos">' + p.photos.map(function (x) {
      return '<figure><a href="' + esc(x.url) + '" target="_blank" rel="noopener"><img loading="lazy" src="' + esc(x.url) + '" alt="' + esc(x.caption || '정비 사진') + '"></a>' + (x.caption ? '<figcaption>' + esc(x.caption) + '</figcaption>' : '') + '</figure>';
    }).join('') + '</div>');
    return h;
  }

  function lockHTML(j) {
    var c = j.case, lk = j.locked || {}, v = j.view || {}, m = j.member || null, r = lk.reason || 'error';
    var pay = '<a class="s9cv-btn" href="' + esc(PAY_URL) + '" target="_blank" rel="noopener">열람권 결제하기</a>';
    var askLink = '<a href="' + esc(ASK_URL) + '" target="_blank" rel="noopener">카카오톡으로 문의하기</a>';
    if (r === 'not_ready') return '<p><b>이 사례의 전체 내용은 검수 중입니다.</b></p><p>준비되면 이 자리에서 바로 열립니다. 아래 내용이 들어갈 예정입니다.</p>' + tocHTML(c);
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
      h += '<p><b>전체 내용은 회원 전용입니다.</b></p><p>열람권 1건으로 이 사례의 아래 내용을 볼 수 있습니다. 정기구독 회원은 차감 없이 봅니다.</p>' + tocHTML(c);
      if (must) {
        h += '<p>' + esc(M.email()) + ' · 비밀번호를 바꾸시면 열립니다.</p><div class="s9cv-btns"><button type="button" class="s9cv-btn" data-act="pw">비밀번호 바꾸기</button></div>';
      } else {
        if (inn) h += '<p>' + esc(M.email()) + ' 계정에는 쓸 수 있는 열람권이 없습니다.</p>';
        h += '<div class="s9cv-btns">' + (inn ? '' : '<button type="button" class="s9cv-btn" data-act="login">로그인</button>')
          + '<a class="s9cv-btn' + (inn ? '' : ' line') + '" href="' + esc(PAY_URL) + '" target="_blank" rel="noopener">열람권 결제하기</a>'
          + '<button type="button" class="s9cv-btn line" data-act="check">결제했어요 · 결제 확인</button></div>';
      }
      h += '<p class="s9cv-msg" data-msg role="status"></p>'
        + '<p class="s9cv-note">결제가 확인되면 사이트 가입 이메일로 로그인해 보실 수 있습니다. 정기구독 회원은 사이트에 로그인한 뒤 이 화면을 새로 고치면 열립니다. ' + askLink + '</p>';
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
    if (c.category && c.category.name) h += sec('증상 분류', '<p>' + esc([c.category.area, c.category.system, c.category.name].filter(Boolean).join(' > ')) + (c.category.url ? ' · <a href="' + esc(c.category.url) + '">증상별 페이지 보기</a>' : '') + '</p>');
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
    } else {
      h += '<span class="s9cv-tag">잠김</span>' + whoHTML() + '</div><div class="s9cv-body">' + lockHTML(j);
    }
    h += '</div></div>' + xioHTML(c);
    b.innerHTML = h;
    if (mode === 'alone' && !shown) { shown = true; try { if (b.scrollIntoView) b.scrollIntoView({ block: 'start' }); } catch (e) { /* 계속 */ } }   // 확인용 주소: 처음 한 번 그 자리로 내려감
  }

  // ── 누름 처리 ──
  function onClick(e) {
    var a = e.target && e.target.closest ? e.target.closest('[data-act]') : null; if (!a) return;
    var act = a.getAttribute('data-act'); e.preventDefault();
    if (act === 'login') loginOpen();
    else if (act === 'pw') pwOpen();
    else if (act === 'logout') { a.disabled = true; M.logout().then(function () { last = null; load(false); }); }
    else if (act === 'use') { if (a.disabled) return; a.disabled = true; a.textContent = '여는 중...'; load(true); }
    else if (act === 'retry') { last = null; load(false); }
    else if (act === 'check') payCheck(a);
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
  function start() {
    var tries = 0;
    (function wait() {
      if (mode !== 'post' || document.querySelector('.board_view .board_txt_area') || tries++ > 24) { load(false); return; }
      setTimeout(wait, 250);
    })();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

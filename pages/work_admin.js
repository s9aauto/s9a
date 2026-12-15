/* S9 작업일지 검토 (관리자) — jsDelivr 로더용 (원본 work_admin.html · 옮김 2026-12-15)
   아임웹 /work_admin 페이지 코드 위젯에는 아래 줄만 둡니다 (첫 줄 = 화면을 그릴 자리. 키는 자리 div와 설정 줄 두 곳에 같이 넣어, 아임웹이 한쪽을 지워도 동작).
     <div id="s9-work_admin" data-cfg='{"workAdminKey":"(값)"}'></div>
     <script>window.S9_CFG=Object.assign(window.S9_CFG||{},{workAdminKey:"(값)"});</script>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/work_admin.js"></script>
   · 키·비밀번호는 이 저장소에 없습니다. 아임웹 설정 줄(window.S9_CFG, 또는 자리 div의 data-cfg)에서만 읽습니다. 설정이 늦게 실행돼도 최대 6초 기다립니다: workAdminKey(작업일지 관리자 키)
   · 화면(CSS·HTML)과 동작(아래 원본 스크립트)은 원본 그대로입니다. 접근 제한은 아임웹 회원 등급으로 합니다.
   수정 후: git push → https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/work_admin.js */
(function () {
  'use strict';
  var NAME = "work_admin";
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
  var LINKS = ["https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"];
  LINKS.forEach(function (href) {
    if (document.querySelector('link[href="' + href + '"]')) return;
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; put(l);
  });
  var CSS = `.s9wa{--g:#0F3D2E;--g2:#1A5A43;--gold:#C6A15B;--gold-soft:#F5EDDC;--paper:#F2F4F1;--card:#FFFFFF;--ink:#1B2521;--mute:#67716C;--line:#D8DED9;--ok:#1E7A4C;--ok-soft:#E3F1E9;--warn:#B5473E;--warn-soft:#F8E6E3;--r:14px;
  font-family:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;
  font-size:15px;line-height:1.45;color:var(--ink);background:var(--paper);min-height:100vh;-webkit-text-size-adjust:100%;padding-bottom:40px}
.s9wa *{box-sizing:border-box;margin:0;padding:0}
.s9wa button,.s9wa input,.s9wa select,.s9wa textarea{font:inherit;color:inherit}
.s9wa button{cursor:pointer;background:none;border:0}
.s9wa button:focus-visible,.s9wa .s9wa-in:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
.s9wa-mono{font-family:ui-monospace,"SF Mono",Menlo,Consolas,monospace;font-size:11px;letter-spacing:.08em;color:var(--gold)}
.s9wa-hidden{display:none!important}

.s9wa-top{background:var(--g);color:#fff;padding:18px 18px 0}
.s9wa-top-in{max-width:760px;margin:0 auto;display:flex;justify-content:space-between;align-items:flex-end;gap:12px}
.s9wa-h1{font-size:22px;font-weight:700;letter-spacing:-.02em;margin-top:4px;line-height:1.2}
.s9wa-today{font-size:13px;color:rgba(255,255,255,.72);text-align:right}
.s9wa-tabs{max-width:760px;margin:14px auto 0;display:flex;gap:4px}
.s9wa-tabs button{flex:1;padding:12px 6px;color:rgba(255,255,255,.66);font-weight:600;font-size:14px;border-bottom:3px solid transparent;white-space:nowrap}
.s9wa-tabs button[aria-selected="true"]{color:#fff;border-bottom-color:var(--gold)}
.s9wa-tabs .cnt{display:inline-block;min-width:20px;padding:0 6px;margin-left:4px;border-radius:999px;background:var(--gold);color:var(--g);font-size:12px;font-weight:700;line-height:20px}

.s9wa-main{max-width:760px;margin:0 auto;padding:16px 14px 0}
.s9wa-card{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:16px 14px}
.s9wa-field{margin-bottom:12px}
.s9wa-lab{display:block;font-size:13px;font-weight:600;color:var(--mute);margin-bottom:6px}
.s9wa-in{width:100%;min-height:44px;padding:9px 12px;border:1px solid var(--line);border-radius:10px;background:#fff;font-size:15px}
.s9wa-in:focus{outline:2px solid var(--gold);outline-offset:1px;border-color:var(--gold)}
select.s9wa-in{appearance:none;-webkit-appearance:none;padding-right:34px;background-repeat:no-repeat;background-position:right 12px center;
  background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'><path d='M1 1l5 5 5-5' fill='none' stroke='%2367716C' stroke-width='1.6'/></svg>")}
textarea.s9wa-in{resize:vertical;min-height:60px}
.s9wa-note{font-size:12px;color:var(--mute);margin-top:6px}

.s9wa-missing{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:12px 14px;margin-bottom:12px;display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.s9wa-missing .t{font-size:13px;font-weight:600;color:var(--mute);margin-right:4px}
.s9wa-chip{font-size:13px;padding:4px 10px;border-radius:999px;background:var(--warn-soft);color:var(--warn);font-weight:600}
.s9wa-chip.ok{background:var(--ok-soft);color:var(--ok)}

.s9wa-filters{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:12px}
.s9wa-filters button{padding:8px 14px;border:1px solid var(--line);border-radius:999px;font-size:14px;font-weight:600;background:#fff;color:var(--ink)}
.s9wa-filters button[aria-pressed="true"]{background:var(--g);border-color:var(--g);color:#fff}
.s9wa-filters .sp{flex:1}
.s9wa-dayact{font-size:13px;font-weight:600;color:var(--ok);border:1px solid var(--ok);border-radius:999px;padding:7px 14px;background:#fff}
.s9wa-dayact:active{background:var(--ok-soft)}
.s9wa-dayact:disabled{opacity:.5;cursor:default}

.s9wa-item{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin-bottom:8px}
.s9wa-item .meta{font-size:12px;color:var(--mute);display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.s9wa-item .who{font-weight:700;color:var(--ink);font-size:13px}
.s9wa-item .reg{font-family:ui-monospace,"SF Mono",Menlo,Consolas,monospace;font-size:11px;color:var(--mute);background:var(--paper);padding:2px 7px;border-radius:4px}
.s9wa-item .plate{font-family:ui-monospace,"SF Mono",Menlo,Consolas,monospace;color:var(--ink);background:var(--paper);padding:1px 6px;border-radius:4px}
.s9wa-item .main{display:flex;justify-content:space-between;gap:10px;margin-top:4px}
.s9wa-item .main b{font-size:15px;font-weight:600;line-height:1.35}
.s9wa-item .min{font-weight:700;white-space:nowrap;color:var(--g)}
.s9wa-item .std{font-size:12px;color:var(--mute);font-weight:500;margin-left:6px}
.s9wa-item .note{font-size:13px;color:var(--mute);margin-top:4px;white-space:pre-line}
.s9wa-item .rej{font-size:13px;color:var(--warn);margin-top:4px}
.s9wa-item .acts{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}
.s9wa-btn{min-height:36px;padding:0 14px;border-radius:10px;font-size:13px;font-weight:600;border:1px solid var(--line);background:#fff;color:var(--ink)}
.s9wa-btn.ok{background:var(--ok);border-color:var(--ok);color:#fff}
.s9wa-btn.warn{color:var(--warn);border-color:var(--warn)}
.s9wa-btn:disabled{opacity:.5;cursor:default}
.s9wa-edit{margin-top:10px;padding-top:10px;border-top:1px dashed var(--line)}
.s9wa-edit .row{display:grid;grid-template-columns:1fr 1fr;gap:10px}
@media (max-width:480px){.s9wa-edit .row{grid-template-columns:1fr}.s9wa-summary{gap:6px}.s9wa-stat{padding:10px}.s9wa-stat b{font-size:17px}}
.s9wa-badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:999px}
.s9wa-badge.pending{background:var(--gold-soft);color:#7A5C1E}
.s9wa-badge.approved{background:var(--ok-soft);color:var(--ok)}
.s9wa-badge.rejected{background:var(--warn-soft);color:var(--warn)}
.s9wa-empty{padding:28px 12px;text-align:center;color:var(--mute);font-size:14px;line-height:1.6}
.s9wa-more{width:100%;min-height:44px;border:1px solid var(--line);border-radius:12px;background:#fff;font-weight:600;color:var(--mute);margin:4px 0 12px}

.s9wa-summary{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:14px}
.s9wa-stat{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:12px 14px}
.s9wa-stat small{display:block;font-size:12px;color:var(--mute)}
.s9wa-stat b{display:block;font-size:20px;margin-top:2px}
.s9wa-bar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px}
.s9wa-bar select,.s9wa-bar input[type=date]{flex:1;min-width:140px}
.s9wa-tilde{color:var(--mute)}
.s9wa-h2{font-size:14px;font-weight:600;color:var(--mute);margin:16px 4px 8px}
.s9wa .s9wa-table{display:table!important;width:100%!important;border-collapse:collapse!important;border-spacing:0!important;font-size:13px;background:var(--card);border:1px solid var(--line);border-radius:var(--r);overflow:hidden;margin:0!important}
.s9wa .s9wa-table thead{display:table-header-group}
.s9wa .s9wa-table tbody{display:table-row-group}
.s9wa .s9wa-table tr{display:table-row!important;background:none!important}
.s9wa .s9wa-table th,.s9wa .s9wa-table td{display:table-cell!important;position:static!important;padding:9px 10px!important;text-align:left!important;border:0!important;border-bottom:1px solid var(--line)!important;vertical-align:top!important;background:none!important;color:var(--ink)!important;font-size:13px!important;font-weight:400!important;line-height:1.45!important;width:auto!important;min-width:0!important;height:auto!important;border-radius:0!important;box-shadow:none!important;white-space:normal}
.s9wa .s9wa-table th{font-size:12px!important;color:var(--mute)!important;font-weight:600!important;background:var(--paper)!important}
.s9wa .s9wa-table tr:last-child td{border-bottom:0!important}
.s9wa .s9wa-table td.s9wa-num,.s9wa .s9wa-table th.s9wa-num{text-align:right!important;white-space:nowrap!important}
.s9wa .s9wa-table td b{font-weight:700!important;color:var(--ink)!important}
.s9wa-table-wrap{overflow-x:auto;margin-bottom:14px}

.s9wa-toast{position:fixed;left:50%;top:14px;transform:translateX(-50%);max-width:92vw;background:var(--ink);color:#fff;padding:10px 16px;border-radius:10px;font-size:14px;z-index:40;opacity:0;pointer-events:none;transition:opacity .2s;text-align:center}
.s9wa-toast.show{opacity:1}
.s9wa-toast.ok{background:var(--ok)}
.s9wa-toast.err{background:var(--warn)}
@media (prefers-reduced-motion:reduce){.s9wa-toast{transition:none}}`;
  var st = document.createElement('style'); st.setAttribute('data-s9a', NAME);
  st.textContent = CSS.split('{{S9A_BASE}}').join(BASE); put(st);
  var HTML = `<div class="s9wa" id="s9wa">
  <header class="s9wa-top">
    <div class="s9wa-top-in">
      <div>
        <div class="s9wa-mono">S9 WORK LOG · ADMIN · v2026.10.07</div>
        <h1 class="s9wa-h1">작업일지 검토</h1>
      </div>
      <div class="s9wa-today" id="a-today"></div>
    </div>
    <nav class="s9wa-tabs" role="tablist">
      <button type="button" role="tab" aria-selected="true" data-tab="list">등록 목록<span class="cnt" id="a-cnt">0</span></button>
      <button type="button" role="tab" aria-selected="false" data-tab="stats">집계</button>
      <button type="button" role="tab" aria-selected="false" data-tab="people">참여자</button>
    </nav>
  </header>

  <main class="s9wa-main" id="a-main">
    <section id="a-panel-list" role="tabpanel">
      <div class="s9wa-missing" id="a-missing"></div>
      <div class="s9wa-filters" id="a-filters">
        <button type="button" data-f="all" aria-pressed="true">전체</button>
        <button type="button" data-f="pending" aria-pressed="false">대기</button>
        <button type="button" data-f="approved" aria-pressed="false">승인</button>
        <button type="button" data-f="rejected" aria-pressed="false">반려</button>
        <span class="sp"></span>
        <button type="button" class="s9wa-dayact" id="a-approve-all" data-act="approve-all">대기 전체 승인</button>
      </div>
      <div id="a-list"></div>
      <button type="button" class="s9wa-more s9wa-hidden" id="a-more">더 보기</button>
    </section>

    <section id="a-panel-stats" role="tabpanel" hidden>
      <div class="s9wa-bar">
        <select class="s9wa-in" id="a-period">
          <option value="7">최근 7일</option>
          <option value="30" selected>최근 30일</option>
          <option value="90">최근 90일</option>
          <option value="all">전체</option>
          <option value="custom">기간 직접 지정</option>
        </select>
      </div>
      <div class="s9wa-bar s9wa-hidden" id="a-custom">
        <input class="s9wa-in" type="date" id="a-from"><span class="s9wa-tilde">~</span><input class="s9wa-in" type="date" id="a-to">
        <button type="button" class="s9wa-btn ok" id="a-apply">조회</button>
      </div>
      <div id="a-stats"></div>
    </section>

    <section id="a-panel-people" role="tabpanel" hidden>
      <div id="a-people"></div>
    </section>
  </main>

  <div class="s9wa-toast" id="a-toast" role="status" aria-live="polite"></div>
</div>
`;
  var tpl = document.createElement('template');
  tpl.innerHTML = HTML.split('{{S9A_BASE}}').join(BASE);
  put(tpl.content);
  var NEED = [["workAdminKey", "작업일지 관리자 키"]];
  /* 원본 스크립트는 아래 CODE 문자열 그대로. 키 설정이 늦게 와도(아임웹 실행 순서) 최대 6초 기다렸다가 실행 */
  var CODE = `
(function () {
  'use strict';

  var CFG = {
    url: 'https://sdzcpjogqvhqkrbvzoxx.supabase.co',
    key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNkemNwam9ncXZocWtyYnZ6b3h4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODMxNzE0MDIsImV4cCI6MjA5ODc0NzQwMn0.ukrc0ad42lQNy8yJxz8pkkOWu_hUJdtInzvAzyqxmDw',
    // 관리자 키: 페이지 접근은 아임웹 권한으로 막고, DB 검토 권한은 이 키로 확인한다 (연차 관리자 비밀번호와 별개, 교체 가능)
    adminKey: (window.S9_CFG && window.S9_CFG.workAdminKey) || '',
    reviewer: '대표',          // 승인/반려 기록에 남는 검토자 이름
    pageSize: 60               // 목록 한 번에 보여줄 건수 (더 보기로 추가)
  };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var fmtH = function (min) { var h = Math.round((min / 60) * 10) / 10; return (Number.isInteger(h) ? h : h.toFixed(1)) + '시간'; };
  var addDays = function (iso, n) {
    var p = iso.split('-').map(Number), d = new Date(p[0], p[1] - 1, p[2] + n);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };
  var fmtDateK = function (iso) {
    var p = String(iso).split('-').map(Number), d = new Date(p[0], p[1] - 1, p[2]);
    return p[1] + '월 ' + p[2] + '일 (' + '일월화수목금토'[d.getDay()] + ')';
  };
  var fmtDateShort = function (iso) {
    var p = String(iso).split('-').map(Number), d = new Date(p[0], p[1] - 1, p[2]);
    return p[1] + '/' + p[2] + '(' + '일월화수목금토'[d.getDay()] + ')';
  };
  // 등록 시각 (한국시간) → "10/4(일) 18:32"
  var fmtReg = function (ts) {
    if (!ts) return '';
    var d = new Date(ts); if (isNaN(d.getTime())) return String(ts).slice(0, 16);
    try {
      var parts = new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', month: 'numeric', day: 'numeric', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(d);
      var g = {}; parts.forEach(function (p) { g[p.type] = p.value; });
      return g.month + '/' + g.day + '(' + g.weekday + ') ' + g.hour + ':' + g.minute;
    } catch (e) { return d.toLocaleString(); }
  };
  var regDate = function (ts) {   // 등록일 (YYYY-MM-DD, 한국시간)
    try { return new Date(ts).toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' }); } catch (e) { return String(ts).slice(0, 10); }
  };
  var fmtPhone = function (s) {
    var d = String(s || '').replace(/\\D/g, '');
    if (d.length === 11) return d.slice(0, 3) + '-' + d.slice(3, 7) + '-' + d.slice(7);
    if (d.length === 10) return d.slice(0, 3) + '-' + d.slice(3, 6) + '-' + d.slice(6);
    return s || '';
  };
  var toastTimer;
  var toast = function (msg, kind) {
    var el = $('#a-toast');
    el.textContent = msg; el.className = 's9wa-toast show' + (kind ? ' ' + kind : '');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.className = 's9wa-toast'; }, 2600);
  };
  async function rpc(fn, args) {
    var res = await fetch(CFG.url + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'apikey': CFG.key, 'Authorization': 'Bearer ' + CFG.key },
      body: JSON.stringify(args || {})
    });
    var text = await res.text(), data = null;
    try { data = text ? JSON.parse(text) : null; } catch (e) { data = text; }
    if (!res.ok) throw new Error((data && typeof data === 'object' && (data.message || data.hint || data.details)) || ('요청 실패 (' + res.status + ')'));
    return data;
  }

  var state = { pw: null, today: null, tab: 'list', items: [], missing: [], employees: [], contributors: [], filter: 'all', shown: CFG.pageSize, busy: false, editing: null, statsItems: [] };
  var STATUS = { pending: '대기', approved: '승인', rejected: '반려' };

  /* ───────── 시작 ───────── */
  function init() {
    state.pw = CFG.adminKey;
    $$('.s9wa-tabs button').forEach(function (b) { b.addEventListener('click', function () { switchTab(b.getAttribute('data-tab')); }); });
    $('#a-filters').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-f]'); if (!b) return;
      state.filter = b.getAttribute('data-f'); state.shown = CFG.pageSize; state.editing = null;
      $$('#a-filters button[data-f]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      renderList();
    });
    $('#a-approve-all').addEventListener('click', approveAllPending);
    $('#a-more').addEventListener('click', function () { state.shown += CFG.pageSize; renderList(); });
    $('#a-list').addEventListener('click', onListClick);
    $('#a-period').addEventListener('change', function () {
      var custom = $('#a-period').value === 'custom';
      $('#a-custom').classList.toggle('s9wa-hidden', !custom);
      if (custom) { if (!$('#a-from').value) { $('#a-from').value = addDays(state.today, -30); $('#a-to').value = state.today; } }
      else renderStats();
    });
    $('#a-apply').addEventListener('click', renderStats);
    load();
  }
  async function load() {
    try {
      if (!state.today) {
        try { var t = await rpc('wl_today', {}); if (/^\\d{4}-\\d{2}-\\d{2}$/.test(String(t))) state.today = t; } catch (e) {}
        if (!state.today) state.today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });
      }
      // 날짜와 상관없이 등록된 전체를 한 번에
      var b = await rpc('wl_admin_board', { p_pw: state.pw, p_status: 'all', p_from: '2020-01-01', p_to: state.today });
      state.today = b.today || state.today;
      state.missing = b.missing_today || [];
      state.employees = b.employees || [];
      state.contributors = b.contributors || [];
      state.items = (b.items || []).sort(function (a, c) {
        var ta = String(a.submitted_at || ''), tc = String(c.submitted_at || '');
        return tc < ta ? -1 : tc > ta ? 1 : (c.id - a.id);
      });
      $('#a-today').textContent = fmtDateK(state.today);
      renderList(); renderStats(); renderPeople();
    } catch (e) {
      $('#a-list').innerHTML = '<p class="s9wa-empty">불러오지 못했습니다.<br>' + esc(e.message) + '</p>';
      toast(e.message, 'err');
    }
  }
  function switchTab(name) {
    state.tab = name;
    $$('.s9wa-tabs button').forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-tab') === name)); });
    $('#a-panel-list').hidden = name !== 'list';
    $('#a-panel-stats').hidden = name !== 'stats';
    $('#a-panel-people').hidden = name !== 'people';
  }

  /* ───────── 등록 목록 ───────── */
  function itemMeta(r) {
    var parts = ['<span class="who">' + esc(r.worker_name) + '</span>', esc(r.maker)];
    if (r.model_label) parts.push(esc(r.model_label));
    if (r.variant_label) parts.push(esc(r.variant_label)); else if (r.engine_key) parts.push(esc(r.engine_key));
    var s = parts.join(' ');
    if (r.plate_no) s += ' <span class="plate">' + esc(r.plate_no) + '</span>';
    return s;
  }
  function stdTag(r) {
    if (!r.std_minutes && !r.std_hours) return '';
    var std = r.std_hours ? Number(r.std_hours) * 60 : Number(r.std_minutes);
    var diff = r.actual_minutes - std, sign = diff > 0 ? '+' : '';
    return '<span class="std">표준 ' + Math.round(std) + '분 ' + sign + Math.round(diff) + '</span>';
  }
  function itemHtml(r) {
    var pending = r.status === 'pending';
    var acts = pending
      ? '<button type="button" class="s9wa-btn ok" data-act="approve" data-id="' + r.id + '">승인</button>' +
        '<button type="button" class="s9wa-btn warn" data-act="reject" data-id="' + r.id + '">반려</button>'
      : '<button type="button" class="s9wa-btn" data-act="revert" data-id="' + r.id + '">대기로 되돌리기</button>';
    acts += '<button type="button" class="s9wa-btn" data-act="edit" data-id="' + r.id + '">수정</button>';
    var workTag = regDate(r.submitted_at) !== r.work_date ? '<span>작업일 ' + esc(fmtDateShort(r.work_date)) + '</span>' : '';
    return '<div class="s9wa-item" id="item-' + r.id + '">' +
      '<div class="meta"><span class="s9wa-badge ' + esc(r.status) + '">' + (STATUS[r.status] || r.status) + '</span>' +
      '<span class="reg">등록 ' + esc(fmtReg(r.submitted_at)) + '</span>' + workTag + itemMeta(r) + '</div>' +
      '<div class="main"><b>' + esc(r.work_name) + (r.labor_code ? ' <span class="std">' + esc(r.labor_code) + '</span>' : '') + '</b>' +
      '<span class="min">' + r.actual_minutes + '분' + stdTag(r) + '</span></div>' +
      (r.notes ? '<div class="note">' + esc(r.notes) + '</div>' : '') +
      (r.status === 'rejected' && r.review_note ? '<div class="rej">반려 사유: ' + esc(r.review_note) + '</div>' : '') +
      (r.status === 'approved' && r.review_note ? '<div class="note">메모: ' + esc(r.review_note) + '</div>' : '') +
      '<div class="acts">' + acts + '</div>' +
      (state.editing === r.id ? editHtml(r) : '') +
      '</div>';
  }
  function editHtml(r) {
    return '<div class="s9wa-edit" data-edit="' + r.id + '">' +
      '<div class="row">' +
      '<div class="s9wa-field"><label class="s9wa-lab">작업일</label><input class="s9wa-in" type="date" data-f="work_date" value="' + esc(r.work_date) + '" max="' + esc(state.today) + '"></div>' +
      '<div class="s9wa-field"><label class="s9wa-lab">작업시간(분)</label><input class="s9wa-in" type="number" inputmode="numeric" min="1" max="1440" data-f="actual_minutes" value="' + r.actual_minutes + '"></div>' +
      '</div>' +
      '<div class="s9wa-field"><label class="s9wa-lab">작업내용</label><input class="s9wa-in" data-f="work_name" value="' + esc(r.work_name) + '"></div>' +
      '<div class="row">' +
      '<div class="s9wa-field"><label class="s9wa-lab">차종(표시)</label><input class="s9wa-in" data-f="model_label" value="' + esc(r.model_label || '') + '"></div>' +
      '<div class="s9wa-field"><label class="s9wa-lab">차량번호</label><input class="s9wa-in" data-f="plate_no" value="' + esc(r.plate_no || '') + '"></div>' +
      '</div>' +
      '<div class="s9wa-field"><label class="s9wa-lab">특이사항</label><textarea class="s9wa-in" data-f="notes" rows="2">' + esc(r.notes || '') + '</textarea></div>' +
      '<div class="acts"><button type="button" class="s9wa-btn ok" data-act="save" data-id="' + r.id + '">저장</button>' +
      '<button type="button" class="s9wa-btn" data-act="cancel" data-id="' + r.id + '">취소</button></div></div>';
  }
  function renderList() {
    var pendingN = state.items.filter(function (r) { return r.status === 'pending'; }).length;
    $('#a-cnt').textContent = pendingN;
    var m = $('#a-missing');
    if (!state.employees.length) m.innerHTML = '<span class="t">오늘 미제출</span><span class="s9wa-note">직원 명단(연차 관리)이 비어 있습니다.</span>';
    else if (!state.missing.length) m.innerHTML = '<span class="t">오늘 미제출</span><span class="s9wa-chip ok">직원 전원 제출</span>';
    else m.innerHTML = '<span class="t">오늘 미제출 ' + state.missing.length + '명</span>' + state.missing.map(function (n) { return '<span class="s9wa-chip">' + esc(n) + '</span>'; }).join('');
    var ap = $('#a-approve-all');
    ap.textContent = '대기 ' + pendingN + '건 전체 승인';
    ap.disabled = !pendingN || state.busy;
    var rows = state.items.filter(function (r) { return state.filter === 'all' || r.status === state.filter; });
    var box = $('#a-list');
    if (!rows.length) { box.innerHTML = '<p class="s9wa-empty">' + (state.filter === 'pending' ? '검토할 대기 건이 없습니다.' : '등록된 작업이 없습니다.') + '</p>'; $('#a-more').classList.add('s9wa-hidden'); return; }
    var show = rows.slice(0, state.shown);
    box.innerHTML = '<div class="s9wa-h2">' + rows.length + '건 · 최근 등록순</div>' + show.map(itemHtml).join('');
    var more = $('#a-more');
    if (rows.length > show.length) { more.textContent = '더 보기 (' + (rows.length - show.length) + '건 남음)'; more.classList.remove('s9wa-hidden'); }
    else more.classList.add('s9wa-hidden');
  }

  /* ───────── 집계 ───────── */
  function renderStats() {
    var from, to, v = $('#a-period').value;
    if (v === 'custom') { from = $('#a-from').value; to = $('#a-to').value || state.today; if (!from) return; if (from > to) { var t = from; from = to; to = t; } }
    else if (v === 'all') { from = '2020-01-01'; to = state.today; }
    else { from = addDays(state.today, -(Number(v) || 30)); to = state.today; }
    var inRange = state.items.filter(function (r) { return r.work_date >= from && r.work_date <= to; });
    var approved = inRange.filter(function (r) { return r.status === 'approved'; });
    var byMaker = {}, byWorker = {}, totalMin = 0;
    approved.forEach(function (r) {
      totalMin += r.actual_minutes || 0;
      var mk = byMaker[r.maker] || (byMaker[r.maker] = { n: 0, min: 0 }); mk.n++; mk.min += r.actual_minutes || 0;
      var w = byWorker[r.worker_name] || (byWorker[r.worker_name] = { n: 0, min: 0 }); w.n++; w.min += r.actual_minutes || 0;
    });
    var table = function (title, obj, head) {
      var keys = Object.keys(obj).sort(function (a, b) { return obj[b].min - obj[a].min; });
      if (!keys.length) return '';
      return '<div class="s9wa-h2">' + title + '</div><div class="s9wa-table-wrap"><table class="s9wa-table"><thead><tr><th>' + head + '</th><th class="s9wa-num">건수</th><th class="s9wa-num">승인 시간</th></tr></thead><tbody>' +
        keys.map(function (k) { return '<tr><td>' + esc(k) + '</td><td class="s9wa-num">' + obj[k].n + '</td><td class="s9wa-num">' + fmtH(obj[k].min) + '</td></tr>'; }).join('') +
        '</tbody></table></div>';
    };
    var pendingN = inRange.filter(function (r) { return r.status === 'pending'; }).length;
    var rejectedN = inRange.filter(function (r) { return r.status === 'rejected'; }).length;
    $('#a-stats').innerHTML = '<div class="s9wa-summary">' +
      '<div class="s9wa-stat"><small>' + esc(fmtDateShort(from)) + ' ~ ' + esc(fmtDateShort(to)) + ' 승인</small><b>' + approved.length + '건</b></div>' +
      '<div class="s9wa-stat"><small>승인 시간</small><b>' + fmtH(totalMin) + '</b></div>' +
      '<div class="s9wa-stat"><small>대기 / 반려</small><b>' + pendingN + ' / ' + rejectedN + '</b></div></div>' +
      (approved.length ? table('브랜드별 승인 시간', byMaker, '브랜드') + table('기사별 승인 시간', byWorker, '기사')
                       : '<p class="s9wa-empty">이 기간에 승인된 작업이 없습니다.</p>');
  }

  /* ───────── 참여자 ───────── */
  function renderPeople() {
    var box = $('#a-people'), c = state.contributors;
    if (!c.length) { box.innerHTML = '<p class="s9wa-empty">최근 30일 제출자가 없습니다.</p>'; return; }
    box.innerHTML = '<div class="s9wa-h2">최근 30일 참여자 ' + c.length + '명</div><div class="s9wa-table-wrap"><table class="s9wa-table"><thead><tr><th>이름</th><th>휴대폰</th><th class="s9wa-num">제출</th><th class="s9wa-num">대기</th><th class="s9wa-num">승인 시간</th><th>최근 작업일</th></tr></thead><tbody>' +
      c.map(function (p) {
        return '<tr><td><b>' + esc(p.worker_name) + '</b></td><td>' + esc(fmtPhone(p.phone)) + '</td><td class="s9wa-num">' + p.n + '</td><td class="s9wa-num">' + (p.pending || 0) + '</td><td class="s9wa-num">' + fmtH(p.approved_minutes || 0) + '</td><td>' + esc(p.last_date || '') + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      '<p class="s9wa-note">직원 명단(연차 관리)에 있는 이름은 오늘 미제출자 표시에 쓰이고, 명단에 없는 참여자는 미제출로 잡지 않습니다.</p>';
  }

  /* ───────── 동작 ───────── */
  async function onListClick(e) {
    var b = e.target.closest('button[data-act]'); if (!b || state.busy) return;
    var act = b.getAttribute('data-act'), id = Number(b.getAttribute('data-id'));
    try {
      if (act === 'approve') await review([id], 'approved', null);
      else if (act === 'reject') {
        var note = prompt('반려 사유를 입력하세요. (제출자에게 표시됩니다)');
        if (note === null) return;
        if (!note.trim()) return toast('반려 사유를 입력해야 합니다.', 'err');
        await review([id], 'rejected', note.trim());
      }
      else if (act === 'revert') { if (!confirm('이 건을 다시 대기 상태로 되돌릴까요?')) return; await review([id], 'pending', null); }
      else if (act === 'edit') { state.editing = id; renderList(); var el = $('#item-' + id); if (el) el.scrollIntoView({ block: 'nearest' }); }
      else if (act === 'cancel') { state.editing = null; renderList(); }
      else if (act === 'save') await saveEdit(id);
    } catch (err) { toast(err.message, 'err'); }
  }
  async function approveAllPending() {
    var ids = state.items.filter(function (r) { return r.status === 'pending'; }).map(function (r) { return r.id; });
    if (!ids.length || state.busy) return;
    if (!confirm('대기 중인 ' + ids.length + '건을 모두 승인할까요?')) return;
    try { await review(ids, 'approved', null); } catch (e) { toast(e.message, 'err'); }
  }
  async function review(ids, status, note) {
    setBusy(true);
    try {
      var n = await rpc('wl_review', { p_pw: state.pw, p_ids: ids, p_status: status, p_note: note, p_by: CFG.reviewer });
      toast(n + '건 ' + (STATUS[status] || status) + ' 처리했습니다.', status === 'rejected' ? 'err' : 'ok');
      state.editing = null;
      await load();
    } finally { setBusy(false); }
  }
  async function saveEdit(id) {
    var wrap = $('[data-edit="' + id + '"]'); if (!wrap) return;
    var patch = {};
    $$('[data-f]', wrap).forEach(function (el) { patch[el.getAttribute('data-f')] = el.value.trim(); });
    var min = Number(patch.actual_minutes);
    if (!min || min < 1 || min > 1440) return toast('작업시간(분)을 확인하세요.', 'err');
    if (!patch.work_name) return toast('작업내용을 입력하세요.', 'err');
    if (patch.work_date > state.today) return toast('작업일이 미래입니다.', 'err');
    setBusy(true);
    try {
      await rpc('wl_admin_update', { p_pw: state.pw, p_id: id, p_patch: patch });
      toast('수정했습니다.', 'ok');
      state.editing = null;
      await load();
    } finally { setBusy(false); }
  }
  function setBusy(b) {
    state.busy = b;
    $$('.s9wa-btn, .s9wa-dayact').forEach(function (el) { el.disabled = b; });
    if (!b) $('#a-approve-all').disabled = !state.items.some(function (r) { return r.status === 'pending'; });
  }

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

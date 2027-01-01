/* S9 작업일지 기록 (직원용) — jsDelivr 로더용 (원본 worklog.html · 옮김 2026-12-15)
   아임웹 /worklog 페이지 코드 위젯에는 아래 줄만 둡니다 (첫 줄 = 화면을 그릴 자리. 키는 자리 div와 설정 줄 두 곳에 같이 넣어, 아임웹이 한쪽을 지워도 동작).
     <div id="s9-worklog"></div>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/worklog.js"></script>
   · 화면(CSS·HTML)과 동작(아래 원본 스크립트)은 원본 그대로입니다. 접근 제한은 아임웹 회원 등급으로 합니다.
   · [2027-01-01] S9 계정 이메일 칸 추가 — 이름·번호의 기록을 S9지점 계정의 기여로 함께 집계(member-profile 의 worklog_link). 기록 보내는 길은 그대로.
   수정 후: git push → https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/worklog.js */
(function () {
  'use strict';
  var NAME = "worklog";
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
  var CSS = `.s9wl{--g:#0F3D2E;--g2:#1A5A43;--gold:#C6A15B;--gold-soft:#F5EDDC;--paper:#F2F4F1;--card:#FFFFFF;--ink:#1B2521;--mute:#67716C;--line:#D8DED9;--ok:#1E7A4C;--ok-soft:#E3F1E9;--warn:#B5473E;--warn-soft:#F8E6E3;--r:14px;
  font-family:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;
  font-size:16px;line-height:1.45;color:var(--ink);background:var(--paper);min-height:100vh;-webkit-text-size-adjust:100%;
  padding-bottom:calc(88px + env(safe-area-inset-bottom));}
.s9wl *{box-sizing:border-box;margin:0;padding:0}
.s9wl button,.s9wl input,.s9wl select,.s9wl textarea{font:inherit;color:inherit}
.s9wl button{cursor:pointer;background:none;border:0}
.s9wl button:focus-visible,.s9wl .s9wl-in:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
.s9wl-mono{font-family:ui-monospace,"SF Mono",Menlo,Consolas,monospace;font-size:11px;letter-spacing:.08em;color:var(--gold)}
.s9wl-admin{display:inline-block;margin-left:10px;padding:2px 9px;border:1px solid rgba(198,161,91,.55);border-radius:999px;color:var(--gold);text-decoration:none;font-size:10px;letter-spacing:.08em;vertical-align:1px}
.s9wl-admin:hover,.s9wl-admin:focus-visible{background:rgba(198,161,91,.15);outline:none}
.s9wl-admin,.s9wl-admin:link,.s9wl-admin:visited{color:var(--gold)!important;text-decoration:none!important}

.s9wl-top{background:var(--g);color:#fff;padding:18px 18px 0}
.s9wl-top-in{max-width:520px;margin:0 auto;display:flex;justify-content:space-between;align-items:flex-end;gap:12px}
.s9wl-h1{font-size:24px;font-weight:700;letter-spacing:-.02em;margin-top:4px;line-height:1.2}
.s9wl-who{text-align:right}
.s9wl-name{display:block;font-size:17px;font-weight:600}
.s9wl-date{display:block;font-size:13px;color:rgba(255,255,255,.72)}
.s9wl-change{font-size:12px;color:rgba(255,255,255,.7);text-decoration:underline;text-underline-offset:3px;margin-left:8px;padding:2px 0}
.s9wl-tabs{max-width:520px;margin:14px auto 0;display:flex;gap:4px}
.s9wl-tabs button{flex:1;padding:12px 8px;color:rgba(255,255,255,.66);font-weight:600;font-size:15px;border-bottom:3px solid transparent}
.s9wl-tabs button[aria-selected="true"]{color:#fff;border-bottom-color:var(--gold)}

.s9wl-main{max-width:520px;margin:0 auto;padding:16px 14px 0}
.s9wl-card{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:16px 14px}
.s9wl-field{margin-bottom:14px}
.s9wl-lab{display:block;font-size:13px;font-weight:600;color:var(--mute);margin-bottom:6px}
.s9wl-in{width:100%;min-height:46px;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:#fff;font-size:16px}
.s9wl-in:focus{outline:2px solid var(--gold);outline-offset:1px;border-color:var(--gold)}
.s9wl-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}
select.s9wl-in{appearance:none;-webkit-appearance:none;padding-right:34px;background-repeat:no-repeat;background-position:right 12px center;
  background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'><path d='M1 1l5 5 5-5' fill='none' stroke='%2367716C' stroke-width='1.6'/></svg>")}
textarea.s9wl-in{resize:vertical;min-height:64px}
.s9wl-note{font-size:12px;color:var(--mute);margin-top:6px}

.s9wl-sugwrap{position:relative}
.s9wl-sug{position:absolute;left:0;right:0;top:calc(100% - 22px);z-index:20;background:#fff;border:1px solid var(--line);border-radius:10px;box-shadow:0 8px 24px rgba(15,61,46,.14);max-height:280px;overflow:auto;list-style:none}
.s9wl-sug li button{width:100%;text-align:left;padding:10px 12px;display:block;border-bottom:1px solid var(--line)}
.s9wl-sug li:last-child button{border-bottom:0}
.s9wl-sug .n{display:block;font-size:14px;line-height:1.35}
.s9wl-sug .c{display:block;font-size:12px;color:var(--mute);margin-top:2px}
.s9wl-link{display:inline-flex;align-items:center;gap:8px;margin-top:8px;font-size:12px;color:var(--g);background:var(--gold-soft);border-radius:999px;padding:4px 6px 4px 10px}
.s9wl-link button{color:var(--mute);font-size:15px;line-height:1;padding:0 4px}

.s9wl-chips{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}
.s9wl-chips button{padding:8px 12px;border:1px solid var(--line);border-radius:999px;font-size:14px;font-weight:500;background:#fff}
.s9wl-chips button[aria-pressed="true"]{background:var(--g);color:#fff;border-color:var(--g)}
.s9wl-minrow{display:flex;align-items:center;gap:10px}
.s9wl-minrow .s9wl-in{flex:1}
.s9wl-hours{font-size:14px;color:var(--mute);white-space:nowrap;min-width:70px}
.s9wl-add{width:100%;min-height:50px;border-radius:12px;border:1.5px solid var(--g);font-weight:700;font-size:16px;margin-top:4px}
.s9wl-add{background:var(--g);color:#fff}
.s9wl-add:active{background:var(--g2)}
.s9wl-add:disabled{opacity:.55;cursor:default}
.s9wl-err{margin-top:10px;padding:10px 12px;border-radius:10px;background:var(--warn-soft);color:var(--warn);font-size:13px;line-height:1.5}
.s9wl-rescue{margin-top:14px;padding:14px;border-radius:12px;background:var(--gold-soft);border:1px solid var(--gold);font-size:14px;line-height:1.5}
.s9wl-rescue .acts{display:flex;gap:8px;margin-top:10px}
.s9wl-rescue button{min-height:40px;padding:0 16px;border-radius:10px;font-weight:700;font-size:14px}
.s9wl-rescue .go{background:var(--g);color:#fff}
.s9wl-rescue .drop{color:var(--mute);text-decoration:underline;text-underline-offset:3px}

.s9wl-list{margin-top:18px}
.s9wl-list-h{display:flex;justify-content:space-between;align-items:baseline;padding:0 4px 8px}
.s9wl-list-h b{font-size:15px}
.s9wl-list-h span{font-size:13px;color:var(--mute)}
.s9wl-item{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin-bottom:8px}
.s9wl-item .meta{font-size:12px;color:var(--mute);display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.s9wl-item .plate{font-family:ui-monospace,"SF Mono",Menlo,Consolas,monospace;color:var(--ink);background:var(--paper);padding:1px 6px;border-radius:4px}
.s9wl-item .main{display:flex;justify-content:space-between;gap:10px;margin-top:4px}
.s9wl-item .main b{font-size:15px;font-weight:600;line-height:1.35}
.s9wl-item .min{font-weight:700;white-space:nowrap;color:var(--g)}
.s9wl-item .note{font-size:13px;color:var(--mute);margin-top:4px;white-space:pre-line}
.s9wl-item .rej{font-size:13px;color:var(--warn);margin-top:4px}
.s9wl-item .acts{display:flex;gap:16px;margin-top:8px}
.s9wl-item .acts button{font-size:13px;color:var(--mute);text-decoration:underline;text-underline-offset:3px;padding:2px 0}
.s9wl-item .acts button.del{color:var(--warn)}
.s9wl-empty{padding:28px 12px;text-align:center;color:var(--mute);font-size:14px;line-height:1.6}

.s9wl-badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:999px}
.s9wl-badge.pending{background:var(--gold-soft);color:#7A5C1E}
.s9wl-badge.approved{background:var(--ok-soft);color:var(--ok)}
.s9wl-badge.rejected{background:var(--warn-soft);color:var(--warn)}
.s9wl-hsum{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:14px 8px;display:grid;grid-template-columns:repeat(3,1fr);text-align:center}
.s9wl-hsum small{display:block;font-size:12px;color:var(--mute)}
.s9wl-hsum b{font-size:18px}
.s9wl-day{margin:18px 4px 8px;display:flex;justify-content:space-between;align-items:baseline}
.s9wl-day b{font-size:14px}
.s9wl-day span{font-size:13px;color:var(--mute)}

.s9wl-bar{position:fixed;left:0;right:0;bottom:0;background:var(--g);color:#fff;padding:12px 14px calc(12px + env(safe-area-inset-bottom));z-index:30;box-shadow:0 -6px 20px rgba(15,61,46,.18)}
.s9wl-bar-in{max-width:520px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:12px}
.s9wl-sum{display:flex;align-items:center;gap:10px;min-width:0}
.s9wl-cnt{width:42px;height:42px;flex:none;border-radius:50%;border:2px solid var(--gold);display:grid;place-items:center;font-weight:700;font-size:17px;color:var(--gold)}
.s9wl-sum small{display:block;font-size:12px;color:rgba(255,255,255,.7)}
.s9wl-sum b{display:block;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s9wl-submit{flex:none;min-height:46px;padding:0 20px;border-radius:12px;background:var(--gold);color:var(--g);font-weight:700;font-size:16px}
.s9wl-submit:disabled{opacity:.45;cursor:default}

.s9wl-toast{position:fixed;left:50%;top:14px;transform:translateX(-50%);max-width:92vw;background:var(--ink);color:#fff;padding:10px 16px;border-radius:10px;font-size:14px;z-index:40;opacity:0;pointer-events:none;transition:opacity .2s;text-align:center}
.s9wl-toast.show{opacity:1}
.s9wl-toast.ok{background:var(--ok)}
.s9wl-toast.err{background:var(--warn)}
@media (prefers-reduced-motion:reduce){.s9wl-toast{transition:none}}

.s9wl-start{max-width:520px;margin:28px auto;padding:0 14px}
.s9wl-start h2{font-size:24px;font-weight:700;letter-spacing:-.02em;margin:4px 0 6px}
.s9wl-start p{color:var(--mute);font-size:14px;line-height:1.55;margin-bottom:18px}
.s9wl-primary{width:100%;min-height:50px;border-radius:12px;background:var(--g);color:#fff;font-weight:700;font-size:16px;margin-top:6px}
.s9wl-primary:disabled{opacity:.5;cursor:default}
.s9wl-opt{font-weight:500}
.s9wl-mail{margin-bottom:12px;background:var(--gold-soft);border:1px solid var(--gold);border-radius:var(--r);padding:12px 14px}
.s9wl-mail b{display:block;font-size:15px;margin-bottom:2px}
.s9wl-mail p{font-size:13px;color:var(--mute);line-height:1.5;margin-bottom:10px}
.s9wl-mail .row{display:flex;gap:8px}
.s9wl-mail .row .s9wl-in{flex:1;min-width:0}
.s9wl-mail .go{min-height:46px;padding:0 16px;border-radius:10px;background:var(--g);color:#fff;font-weight:700;font-size:14px;white-space:nowrap}
.s9wl-mail .go:disabled{opacity:.5;cursor:default}
.s9wl-mail .er{margin-top:8px;font-size:13px;color:var(--warn)}
.s9wl-mail .later{margin-top:8px;font-size:13px;color:var(--mute);text-decoration:underline;text-underline-offset:3px}
.s9wl-hidden{display:none!important}`;
  var st = document.createElement('style'); st.setAttribute('data-s9a', NAME);
  st.textContent = CSS.split('{{S9A_BASE}}').join(BASE); put(st);
  var HTML = `<div class="s9wl" id="s9wl">
  <header class="s9wl-top" id="s9wl-head">
    <div class="s9wl-top-in">
      <div>
        <div class="s9wl-mono">S9 WORK LOG · v2026.10.07<a class="s9wl-admin" href="https://s9a.co.kr/work_admin">admin</a></div>
        <h1 class="s9wl-h1">작업일지</h1>
      </div>
      <div class="s9wl-who">
        <span class="s9wl-name"><span id="s9wl-name"></span><button type="button" class="s9wl-change" id="s9wl-change">변경</button></span>
        <span class="s9wl-date" id="s9wl-today"></span>
      </div>
    </div>
    <nav class="s9wl-tabs" role="tablist">
      <button type="button" role="tab" aria-selected="true" data-tab="input">오늘 입력</button>
      <button type="button" role="tab" aria-selected="false" data-tab="history">내 기록</button>
    </nav>
  </header>

  <main class="s9wl-main" id="s9wl-body">
    <div class="s9wl-mail s9wl-hidden" id="s9wl-mail">
      <b>S9 계정 이메일을 추가해 주세요</b>
      <p>이 이름·번호로 남긴 작업일지가 내 S9지점 계정의 기여로 함께 집계됩니다.</p>
      <div class="row">
        <input class="s9wl-in" id="s9wl-mail-in" type="email" inputmode="email" autocomplete="email" placeholder="S9 계정 이메일" maxlength="120" aria-label="S9 계정 이메일">
        <button type="button" class="go" id="s9wl-mail-go">추가</button>
      </div>
      <div class="er s9wl-hidden" id="s9wl-mail-er" role="alert"></div>
      <button type="button" class="later" id="s9wl-mail-later">나중에</button>
    </div>
    <section id="s9wl-panel-input" role="tabpanel">
      <div class="s9wl-card">
        <div class="s9wl-row">
          <div class="s9wl-field">
            <label class="s9wl-lab" for="f-date">작업일</label>
            <input class="s9wl-in" type="date" id="f-date">
          </div>
          <div class="s9wl-field">
            <label class="s9wl-lab" for="f-maker">브랜드</label>
            <select class="s9wl-in" id="f-maker"></select>
          </div>
        </div>
        <div class="s9wl-field">
          <label class="s9wl-lab" for="f-model">차종</label>
          <div id="f-model-slot"></div>
        </div>
        <div class="s9wl-field s9wl-hidden" id="f-variant-wrap">
          <label class="s9wl-lab" for="f-variant">사양</label>
          <select class="s9wl-in" id="f-variant"></select>
        </div>
        <div class="s9wl-field s9wl-hidden" id="f-engine-wrap">
          <label class="s9wl-lab" for="f-engine">엔진 (작업표 기준)</label>
          <select class="s9wl-in" id="f-engine"></select>
        </div>
        <div class="s9wl-field">
          <label class="s9wl-lab" for="f-plate">차량번호</label>
          <input class="s9wl-in" id="f-plate" placeholder="12가 3456" autocomplete="off">
        </div>
        <div class="s9wl-field s9wl-sugwrap">
          <label class="s9wl-lab" for="f-work">작업내용</label>
          <input class="s9wl-in" id="f-work" placeholder="예: 브레이크 패드 교환" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="f-sug" aria-autocomplete="list">
          <div class="s9wl-note" id="f-work-note"></div>
          <ul class="s9wl-sug s9wl-hidden" id="f-sug" role="listbox"></ul>
          <div id="f-link"></div>
        </div>
        <div class="s9wl-field">
          <label class="s9wl-lab" for="f-min">작업시간</label>
          <div class="s9wl-chips" id="f-chips"></div>
          <div class="s9wl-minrow">
            <input class="s9wl-in" id="f-min" type="number" inputmode="numeric" min="1" max="1440" step="5" placeholder="분">
            <span class="s9wl-hours" id="f-hours">= 0시간</span>
          </div>
        </div>
        <div class="s9wl-field">
          <label class="s9wl-lab" for="f-notes">특이사항</label>
          <textarea class="s9wl-in" id="f-notes" rows="2" placeholder="선택 · 재작업, 부품 대기, 추가 발견 등"></textarea>
        </div>
        <button type="button" class="s9wl-add" id="f-add">등록하기</button>
        <div class="s9wl-err s9wl-hidden" id="f-err"></div>
      </div>
      <div class="s9wl-rescue s9wl-hidden" id="d-rescue"></div>
      <div class="s9wl-list" id="d-list"></div>
    </section>

    <section id="s9wl-panel-history" role="tabpanel" hidden></section>
  </main>

  <div class="s9wl-bar" id="s9wl-bar">
    <div class="s9wl-bar-in">
      <div class="s9wl-sum">
        <div class="s9wl-cnt" id="b-cnt">0</div>
        <div><small>오늘 등록한 작업</small><b id="b-sum">0건</b></div>
      </div>
      <button type="button" class="s9wl-submit" id="b-history">내 기록</button>
    </div>
  </div>

  <div class="s9wl-toast" id="s9wl-toast" role="status" aria-live="polite"></div>

  <div class="s9wl-start s9wl-hidden" id="s9wl-start">
    <div class="s9wl-card">
      <div class="s9wl-mono">S9 WORK LOG · v2026.10.07</div>
      <h2>작업일지</h2>
      <p>이름과 휴대폰 번호만 적으면 바로 시작됩니다.<br>등록한 작업은 바로 저장되고, 검토 후 승인됩니다.</p>
      <div class="s9wl-field">
        <label class="s9wl-lab" for="w-name">이름</label>
        <input class="s9wl-in" id="w-name" autocomplete="name" placeholder="홍길동" maxlength="20">
      </div>
      <div class="s9wl-field">
        <label class="s9wl-lab" for="w-phone">휴대폰 번호</label>
        <input class="s9wl-in" id="w-phone" type="tel" inputmode="numeric" autocomplete="tel" placeholder="010-0000-0000" maxlength="13">
        <div class="s9wl-note">번호는 본인 기록을 찾는 데만 씁니다.</div>
      </div>
      <div class="s9wl-field">
        <label class="s9wl-lab" for="w-email">S9 계정 이메일 <span class="s9wl-opt">(S9지점 계정이 있으면)</span></label>
        <input class="s9wl-in" id="w-email" type="email" inputmode="email" autocomplete="email" placeholder="name@example.com" maxlength="120">
        <div class="s9wl-note">적어 두면 이 이름·번호의 기록이 내 S9지점 계정의 기여로 함께 집계됩니다. 비워 둬도 됩니다.</div>
      </div>
      <button type="button" class="s9wl-primary" id="w-go">시작하기</button>
    </div>
  </div>
</div>
`;
  var tpl = document.createElement('template');
  tpl.innerHTML = HTML.split('{{S9A_BASE}}').join(BASE);
  put(tpl.content);
})();

/* ───────── 원본 스크립트 (그대로) ───────── */
(function () {
  'use strict';

  /* ───────── 설정 ───────── */
  var CFG = {
    url: 'https://sdzcpjogqvhqkrbvzoxx.supabase.co',
    key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNkemNwam9ncXZocWtyYnZ6b3h4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODMxNzE0MDIsImV4cCI6MjA5ODc0NzQwMn0.ukrc0ad42lQNy8yJxz8pkkOWu_hUJdtInzvAzyqxmDw',
    // 카탈로그 series 키 접두어 → 브랜드 표시명. 카탈로그에 새 브랜드가 등록되면 자동으로 목록에 뜬다(표시명이 없으면 접두어 대문자).
    makerLabels: { bmw: 'BMW', mini: 'MINI', mb: '벤츠', benz: '벤츠', mercedes: '벤츠', audi: '아우디', porsche: '포르쉐', vw: '폭스바겐', volkswagen: '폭스바겐',
      volvo: '볼보', landrover: '랜드로버', lr: '랜드로버', jaguar: '재규어', ford: '포드', chevrolet: '쉐보레', chevy: '쉐보레', gm: '쉐보레', cadillac: '캐딜락',
      toyota: '토요타', lexus: '렉서스', honda: '혼다', nissan: '닛산', infiniti: '인피니티', hyundai: '현대', kia: '기아', genesis: '제네시스', tesla: '테슬라',
      jeep: '지프', maserati: '마세라티', bentley: '벤틀리', rr: '롤스로이스', peugeot: '푸조', citroen: '시트로엥', renault: '르노', mazda: '마쓰다', subaru: '스바루',
      lincoln: '링컨', ferrari: '페라리', lamborghini: '람보르기니' },
    makerOrder: ['BMW', 'MINI', '벤츠', '아우디', '폭스바겐', '포르쉐'],        // 앞에 둘 브랜드 순서 (카탈로그에 있는 것만)
    extraMakers: ['랜드로버', '볼보', '포드', '쉐보레', '토요타·렉서스', '현대', '기아', '제네시스', '기타'],  // 카탈로그 없는 브랜드: 차종 자유입력
    chips: [30, 60, 90, 120, 180, 240],                  // 작업시간 빠른 선택(분)
    backDays: 90,                                        // 작업일 소급 허용 일수 (서버도 90일까지 허용)
    historyDays: 90                                      // 내 기록 조회 기간
  };

  /* ───────── 유틸 ───────── */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var fmtH = function (min) {
    var h = Math.round((min / 60) * 10) / 10;
    return (Number.isInteger(h) ? h : h.toFixed(1)) + '시간';
  };
  var addDays = function (iso, n) {
    var p = iso.split('-').map(Number), d = new Date(p[0], p[1] - 1, p[2] + n);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };
  var fmtDateK = function (iso) {
    var p = iso.split('-').map(Number), d = new Date(p[0], p[1] - 1, p[2]);
    return p[1] + '월 ' + p[2] + '일 (' + '일월화수목금토'[d.getDay()] + ')';
  };
  var uid = function () {
    try { if (window.crypto && crypto.randomUUID) return crypto.randomUUID(); } catch (e) {}
    return 'k' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  };
  var toastTimer;
  var toast = function (msg, kind) {
    var el = $('#s9wl-toast');
    el.textContent = msg;
    el.className = 's9wl-toast show' + (kind ? ' ' + kind : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.className = 's9wl-toast'; }, 2600);
  };

  async function rpc(fn, args) {
    var res = await fetch(CFG.url + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'apikey': CFG.key, 'Authorization': 'Bearer ' + CFG.key },
      body: JSON.stringify(args || {})
    });
    var text = await res.text(), data = null;
    try { data = text ? JSON.parse(text) : null; } catch (e) { data = text; }
    if (!res.ok) {
      var m = (data && typeof data === 'object' && (data.message || data.hint || data.details)) || ('요청 실패 (' + res.status + ')');
      throw new Error(m);
    }
    return data;
  }

  /* ───────── 상태 ───────── */
  var state = {
    who: null, today: null, catalog: null, gen: null, variants: [], variant: null, engines: [],
    labor: null, today_items: [], history: [], tab: 'input', busy: false
  };
  var legacyKey = function () { return 's9wl_draft_' + state.who.phone; };   // 예전 '제출 전 목록' (등록 안 된 채 폰에 남은 것)
  var sumMin = function (arr) { return arr.reduce(function (a, x) { return a + (Number(x.actual_minutes) || 0); }, 0); };
  var digits = function (s) { return String(s || '').replace(/\D/g, '').slice(0, 11); };
  var fmtPhone = function (s) {
    var d = digits(s);
    if (d.length <= 3) return d;
    if (d.length <= 7) return d.slice(0, 3) + '-' + d.slice(3);
    if (d.length === 10) return d.slice(0, 3) + '-' + d.slice(3, 6) + '-' + d.slice(6);
    return d.slice(0, 3) + '-' + d.slice(3, 7) + '-' + d.slice(7);
  };
  var todayKST = function () {
    try {
      var s = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });
      if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
    } catch (e) {}
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };
  // 기기 시계·시간대가 틀려도 서버(한국시간) 날짜를 기준으로 쓴다
  async function fetchToday() {
    try {
      var t = await rpc('wl_today', {});
      if (typeof t === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(t)) return t;
    } catch (e) {}
    return todayKST();
  }
  async function refreshToday() {
    var t = await fetchToday();
    if (t === state.today) return;
    state.today = t;
    if (state.who) {
      var d = $('#f-date'), prev = d.value;
      renderHeader();
      if (prev && prev >= d.min && prev <= d.max) d.value = prev;
    }
  }

  /* ───────── 카탈로그(브랜드 → 차종 → 세대) ───────── */
  function makerOf(seriesKey) {
    var prefix = String(seriesKey || '').split('_')[0];
    return CFG.makerLabels[prefix] || prefix.toUpperCase();
  }
  function seriesLabel(seriesKey, gens) {
    var m = /^bmw_(\d)$/.exec(seriesKey);
    if (m) return m[1] + '시리즈';
    var t = (gens[0] && gens[0].title) || seriesKey;
    return t.replace(/\s*\([^)]*\)\s*$/, '').trim() || t;
  }
  function buildCatalog(gens) {
    var makers = {};
    gens.forEach(function (g) {
      if (!g || !g.series || !g.generation_key) return;
      var mk = makerOf(g.series);
      var M = makers[mk] || (makers[mk] = { label: mk, series: {} });
      var S = M.series[g.series] || (M.series[g.series] = { key: g.series, gens: [] });
      S.gens.push(g);
    });
    Object.keys(makers).forEach(function (mk) {
      var M = makers[mk];
      M.list = Object.keys(M.series).map(function (k) {
        var S = M.series[k]; S.label = seriesLabel(k, S.gens); return S;
      }).sort(function (a, b) { return a.label.localeCompare(b.label, 'ko', { numeric: true, sensitivity: 'base' }); });
    });
    return makers;
  }
  function makerNames() {
    var cat = state.catalog || {}, names = [], seen = {};
    var push = function (n) { if (!seen[n]) { seen[n] = true; names.push(n); } };
    CFG.makerOrder.forEach(function (n) { if (cat[n]) push(n); });
    Object.keys(cat).sort(function (a, b) { return a.localeCompare(b, 'ko'); }).forEach(push);
    CFG.extraMakers.forEach(push);
    return names;
  }
  function isCatalogMaker(name) { return !!(state.catalog && state.catalog[name]); }
  function shortCode(code) {
    var c = String(code || '').replace(/\([^)]*\)/g, ' ').trim();
    if (!c || c === '-') return '';
    c = c.split(/[,/·]/)[0].trim();
    return c.length > 16 ? c.slice(0, 16) : c;
  }
  function variantLabel(v) {
    var code = shortCode(v.engine_code);
    return (v.model_type || '').trim() + (code ? ' · ' + code : '');
  }

  /* ───────── 초기화 / 시작 화면 ───────── */
  async function init() {
    state.today = await fetchToday();
    document.addEventListener('visibilitychange', function () { if (!document.hidden) refreshToday(); });
    var saved = null;
    try { saved = JSON.parse(store.get('s9wl_who') || 'null'); } catch (e) { saved = null; }
    bindStart();
    bindForm();
    bindMail();
    if (saved && saved.name && digits(saved.phone).length >= 10) { state.who = { name: saved.name, phone: digits(saved.phone), email: cleanMail(saved.email), linked: saved.linked === true }; enter(); }
    else showStart();

    rpc('wl_generations').then(function (g) {
      state.catalog = buildCatalog(g || []);
      renderMakerField();
      var cur = $('#f-model');
      if (!cur || cur.tagName !== 'SELECT') {
        if (!cur || !cur.value) renderModelField();
      }
    }).catch(function () {});
  }

  function bindStart() {
    var phone = $('#w-phone');
    phone.addEventListener('input', function () { phone.value = fmtPhone(phone.value); });
    phone.addEventListener('keydown', function (e) { if (e.key === 'Enter') $('#w-go').click(); });
    $('#w-name').addEventListener('keydown', function (e) { if (e.key === 'Enter') phone.focus(); });
    $('#w-go').addEventListener('click', function () {
      var name = $('#w-name').value.trim(), ph = digits(phone.value);
      if (name.length < 2) return fail('이름을 두 글자 이상 적어 주세요.', '#w-name');
      if (ph.length < 10 || ph.length > 11 || ph.indexOf('01') !== 0) return fail('휴대폰 번호를 확인해 주세요.', '#w-phone');
      var mailRaw = $('#w-email').value.trim(), mail = cleanMail(mailRaw);
      if (mailRaw && !mail) return fail('이메일을 확인해 주세요. 비워 둬도 됩니다.', '#w-email');
      var prev = state.who;
      state.who = { name: name, phone: ph, email: mail, linked: !!(prev && prev.linked && prev.name === name && prev.phone === ph && prev.email === mail) };
      saveWho();
      mailLoud = !!mail;
      enter();
    });
    $('#s9wl-change').addEventListener('click', showStart);
  }

  function showStart() {
    $('#s9wl-head').classList.add('s9wl-hidden');
    $('#s9wl-body').classList.add('s9wl-hidden');
    $('#s9wl-bar').classList.add('s9wl-hidden');
    $('#s9wl-start').classList.remove('s9wl-hidden');
    if (state.who) { $('#w-name').value = state.who.name; $('#w-phone').value = fmtPhone(state.who.phone); $('#w-email').value = state.who.email || ''; }
    $('#w-name').focus();
  }

  function enter() {
    $('#s9wl-start').classList.add('s9wl-hidden');
    $('#s9wl-head').classList.remove('s9wl-hidden');
    $('#s9wl-body').classList.remove('s9wl-hidden');
    $('#s9wl-bar').classList.remove('s9wl-hidden');
    renderHeader();
    renderModelField();
    checkLegacyDraft();
    loadToday();
    switchTab('input');
    mailAsk();
    linkEmail();
  }

  function renderHeader() {
    $('#s9wl-name').textContent = state.who.name;
    $('#s9wl-today').textContent = fmtDateK(state.today) + ' · ' + fmtPhone(state.who.phone);
    var d = $('#f-date');
    d.value = state.today;
    d.max = state.today;
    d.min = addDays(state.today, -CFG.backDays);
  }

  /* ───────── S9 계정 이메일 연결 (2027-01-01) ─────────
     작업일지는 이름·휴대폰 번호로만 쓰는 화면이라, S9지점 계정의 이메일을 한 번 적어 두면 서버가 이 이름·번호의 기록을
     그 계정의 기여로 함께 집계한다(운영진의 회원 기여 현황 화면). 비워 두거나 연결이 안 돼도 작업 기록에는 영향이 없다.
     · 서버: Supabase 함수 member-profile 의 worklog_link (권한은 생기지 않는다. 집계에만 쓴다)
     · 저장: s9wl_who 에 email · linked 를 함께 둔다. '나중에'는 그날 하루만 안내를 접는다(s9wl_mail_later). */
  var MAIL_FN = CFG.url + '/functions/v1/member-profile';
  var MAIL_WHY = {
    account: '이 이메일의 S9지점 계정을 찾지 못했어요. 이메일을 확인하거나 운영진에게 알려 주세요.',
    taken: '이 이름·번호는 이미 다른 계정에 연결돼 있어요. 바꾸려면 운영진에게 알려 주세요.',
    email: '이메일을 확인해 주세요.',
    who: '이름과 휴대폰 번호를 확인해 주세요.'
  };
  var mailLoud = false, mailBusy = false;   // mailLoud: 방금 사람이 이메일을 적었을 때만 결과를 알림으로 보인다
  function mailWhy(k) { return (typeof k === 'string' && Object.prototype.hasOwnProperty.call(MAIL_WHY, k)) ? MAIL_WHY[k] : ''; }
  function cleanMail(v) { v = String(v == null ? '' : v).trim().toLowerCase(); return (v.length <= 120 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) ? v : ''; }
  function saveWho() { var w = state.who; store.set('s9wl_who', JSON.stringify({ name: w.name, phone: w.phone, email: w.email || '', linked: w.linked === true })); }
  function mailAsk() {
    var el = $('#s9wl-mail'), w = state.who; if (!el || !w) return;
    var bad = (w.email && !w.linked) ? mailWhy(w.mailWhy) : '';
    var show = !w.linked && (!!bad || (!w.email && store.get('s9wl_mail_later') !== state.today));
    el.classList.toggle('s9wl-hidden', !show);
    if (!show) return;
    var er = $('#s9wl-mail-er'), inp = $('#s9wl-mail-in');
    er.textContent = bad; er.classList.toggle('s9wl-hidden', !bad);
    if (document.activeElement !== inp) inp.value = w.email || '';
    $('#s9wl-mail-go').disabled = mailBusy;
  }
  async function linkEmail() {
    var w = state.who, loud = mailLoud; mailLoud = false;
    if (!w || !w.email || w.linked || mailBusy) return;
    mailBusy = true; mailAsk();
    var r = null;
    try {
      var res = await fetch(MAIL_FN, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'worklog_link', name: w.name, phone: w.phone, email: w.email }) });
      r = await res.json();
    } catch (e) { r = null; }
    mailBusy = false;
    if (state.who !== w) { mailAsk(); return; }              // 그 사이 이름·번호를 바꿈
    if (r && r.ok === true) {
      w.linked = true; delete w.mailWhy; saveWho(); mailAsk();
      if (loud) toast('S9 계정 이메일을 연결했어요.', 'ok');
      return;
    }
    var msg = mailWhy(r && r.why);
    if (msg) { w.mailWhy = r.why; mailAsk(); if (loud) toast(msg, 'err'); return; }
    mailAsk();                                               // 서버 준비 전·혼잡·연결 끊김: 다음에 열 때 조용히 다시 시도
    if (loud) toast('지금은 이메일을 연결하지 못했어요. 작업 기록은 그대로 됩니다.', 'err');
  }
  function bindMail() {
    var inp = $('#s9wl-mail-in'); if (!inp) return;
    var go = function () {
      if (!state.who || mailBusy) return;
      var mail = cleanMail(inp.value);
      if (!mail) { var er = $('#s9wl-mail-er'); er.textContent = MAIL_WHY.email; er.classList.remove('s9wl-hidden'); inp.focus(); return; }
      state.who.email = mail; state.who.linked = false; delete state.who.mailWhy; saveWho();
      mailLoud = true; linkEmail();
    };
    $('#s9wl-mail-go').addEventListener('click', go);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
    $('#s9wl-mail-later').addEventListener('click', function () {
      var w = state.who; if (!w) return;
      store.set('s9wl_mail_later', state.today);
      if (w.email && !w.linked) { w.email = ''; delete w.mailWhy; saveWho(); }   // 맞지 않던 이메일은 지우고 접는다
      mailAsk();
    });
  }

  /* ───────── 입력 폼 ───────── */
  function bindForm() {
    renderMakerField();
    $('#f-maker').addEventListener('change', renderModelField);
    $('#f-variant').addEventListener('change', onVariantChange);
    $('#f-engine').addEventListener('change', function () { clearLabor(); });

    $('#f-chips').innerHTML = CFG.chips.map(function (m) {
      return '<button type="button" data-min="' + m + '" aria-pressed="false">' + (m >= 60 ? fmtH(m) : m + '분') + '</button>';
    }).join('');
    $('#f-chips').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-min]'); if (!b) return;
      $('#f-min').value = b.getAttribute('data-min');
      updateMinutes();
    });
    $('#f-min').addEventListener('input', updateMinutes);

    var work = $('#f-work'), sugTimer;
    work.addEventListener('input', function () {
      if (state.labor) clearLabor();          // 연결된 항목을 수정하면 연결 해제
      clearTimeout(sugTimer);
      sugTimer = setTimeout(loadSuggest, 250);
    });
    work.addEventListener('focus', function () { if (work.value.trim()) loadSuggest(); });
    work.addEventListener('blur', function () { setTimeout(hideSuggest, 200); });
    work.addEventListener('keydown', function (e) { if (e.key === 'Escape') hideSuggest(); });
    $('#f-sug').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-idx]'); if (!b) return;
      selectLabor(state._sug[Number(b.getAttribute('data-idx'))]);
    });

    $('#f-add').addEventListener('click', registerItem);
    $('#b-history').addEventListener('click', function () { switchTab('history'); });

    $$('.s9wl-tabs button').forEach(function (b) {
      b.addEventListener('click', function () { switchTab(b.getAttribute('data-tab')); });
    });

    $('#d-list').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-act]'); if (!b) return;
      var id = Number(b.getAttribute('data-id')), act = b.getAttribute('data-act');
      var row = state.today_items.find(function (r) { return r.id === id; }); if (!row) return;
      if (act === 'del') deleteHistory(id, true);
      if (act === 'copy') { applyToForm(row, true); window.scrollTo({ top: 0 }); toast('입력칸에 복사했습니다'); }
    });
    $('#d-rescue').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-act]'); if (!b) return;
      if (b.getAttribute('data-act') === 'rescue-go') rescueLegacy();
      if (b.getAttribute('data-act') === 'rescue-drop') { if (confirm('남아 있던 작업을 등록하지 않고 지울까요?')) { store.del(legacyKey()); $('#d-rescue').classList.add('s9wl-hidden'); } }
    });

    $('#s9wl-panel-history').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-act]'); if (!b) return;
      var id = Number(b.getAttribute('data-id')), act = b.getAttribute('data-act');
      var row = state.history.find(function (r) { return r.id === id; }); if (!row) return;
      if (act === 'copy') { applyToForm(row, false); switchTab('input'); window.scrollTo({ top: 0 }); toast('차량 정보를 입력칸에 복사했습니다'); }
      if (act === 'del') deleteHistory(id);
    });
  }

  function renderMakerField() {
    var sel = $('#f-maker'), prev = sel.value;
    sel.innerHTML = makerNames().map(function (m) { return '<option value="' + esc(m) + '">' + esc(m) + '</option>'; }).join('');
    if (prev && makerNames().indexOf(prev) >= 0) sel.value = prev;
  }

  function renderModelField() {
    var slot = $('#f-model-slot'), maker = $('#f-maker').value;
    var M = isCatalogMaker(maker) ? state.catalog[maker] : null;
    if (M) {
      slot.innerHTML = '<select class="s9wl-in" id="f-model"><option value="">차종 선택</option>' +
        M.list.map(function (S) {
          return '<optgroup label="' + esc(S.label) + '">' + S.gens.map(function (g) {
            return '<option value="' + esc(g.generation_key) + '" data-series="' + esc(g.series) + '" data-title="' + esc(g.title) + '">' +
              esc(g.title) + (g.year_label ? '  ' + esc(g.year_label) : '') + '</option>';
          }).join('') + '</optgroup>';
        }).join('') + '</select>';
      $('#f-model').addEventListener('change', onGenChange);
    } else {
      slot.innerHTML = '<input class="s9wl-in" id="f-model" placeholder="예: 익스플로러, XC60, 레인지로버" autocomplete="off">';
    }
    state.gen = null; state.variants = []; state.variant = null; state.engines = [];
    renderVariantField();
    renderEngineField();
    clearLabor();
    updateWorkNote();
  }

  function onGenChange() {
    var sel = $('#f-model'), opt = sel.options[sel.selectedIndex];
    state.gen = sel.value ? { key: sel.value, series: opt.getAttribute('data-series'), title: opt.getAttribute('data-title') } : null;
    state.variants = []; state.variant = null; state.engines = [];
    renderVariantField();
    renderEngineField();
    clearLabor();
    updateWorkNote();
    if (!state.gen) return;
    var key = state.gen.key;
    rpc('wl_variants', { p_gen: key }).then(function (rows) {
      if (!state.gen || state.gen.key !== key) return;
      state.variants = rows || [];
      renderVariantField();
      applyPendingVariant();
    }).catch(function () {});
    rpc('wl_engines', { p_gen: key }).then(function (rows) {
      if (!state.gen || state.gen.key !== key) return;
      state.engines = rows || [];
      renderEngineField();
      updateWorkNote();
      applyPendingVariant();
    }).catch(function () {});
  }

  function renderVariantField() {
    var wrap = $('#f-variant-wrap'), sel = $('#f-variant');
    if (!state.variants.length) { wrap.classList.add('s9wl-hidden'); sel.innerHTML = ''; return; }
    sel.innerHTML = '<option value="">사양 선택 안 함</option>' + state.variants.map(function (v) {
      return '<option value="' + esc(v.variant_key) + '">' + esc(variantLabel(v)) + (v.model_year ? '  ' + esc(v.model_year) : '') + '</option>';
    }).join('');
    if (state.variant) sel.value = state.variant.key;
    wrap.classList.remove('s9wl-hidden');
  }

  function onVariantChange() {
    var key = $('#f-variant').value;
    var v = state.variants.find(function (x) { return x.variant_key === key; });
    state.variant = v ? { key: v.variant_key, label: variantLabel(v), engine_code: v.engine_code || '' } : null;
    // 작업표 엔진 자동 선택: 사양의 엔진코드와 가장 길게 일치하는 작업표 엔진 키
    if (state.engines.length) {
      var code = String(state.variant ? state.variant.engine_code : '').toUpperCase().replace(/\s+/g, ''), best = '';
      state.engines.forEach(function (e) {
        var k = String(e.engine_key || '').toUpperCase();
        if (k && code.indexOf(k) === 0 && k.length > best.length) best = e.engine_key;
      });
      $('#f-engine').value = best;
    }
    clearLabor();
  }

  // 복사(이전 건)로 들어온 사양·엔진을 목록이 로드된 뒤 적용
  function applyPendingVariant() {
    var p = state._pending; if (!p || !state.gen || p.gen !== state.gen.key) return;
    if (p.variant_key && state.variants.length) {
      var sel = $('#f-variant'); sel.value = p.variant_key;
      if (sel.value === p.variant_key) onVariantChange();
      p.variant_key = null;
    }
    if (p.engine_key && state.engines.length) {
      $('#f-engine').value = p.engine_key;
      p.engine_key = null;
    }
    if (!p.variant_key && !p.engine_key) state._pending = null;
  }

  function renderEngineField() {
    var wrap = $('#f-engine-wrap'), sel = $('#f-engine'), prev = sel.value;
    if (!state.engines.length) { wrap.classList.add('s9wl-hidden'); sel.innerHTML = ''; return; }
    sel.innerHTML = '<option value="">공통 작업만 (엔진 미선택)</option>' + state.engines.map(function (e) {
      return '<option value="' + esc(e.engine_key) + '">' + esc(e.engine_key) + (e.engine_model ? '  ' + esc(e.engine_model) : '') + '</option>';
    }).join('');
    if (prev) sel.value = prev;
    wrap.classList.remove('s9wl-hidden');
  }

  function updateWorkNote() {
    var n = $('#f-work-note');
    if (isCatalogMaker($('#f-maker').value) && !state.gen) n.textContent = '차종을 고르면 사양을 선택할 수 있습니다.';
    else if (state.gen && state.engines.length) n.textContent = '작업표 항목을 누르면 연결됩니다. 없으면 그대로 적어도 됩니다.';
    else n.textContent = '';
  }

  function updateMinutes() {
    var v = Number($('#f-min').value) || 0;
    $('#f-hours').textContent = '= ' + fmtH(v);
    $$('#f-chips button').forEach(function (b) { b.setAttribute('aria-pressed', String(Number(b.getAttribute('data-min')) === v)); });
  }

  async function loadSuggest() {
    var q = $('#f-work').value.trim();
    if (!state.gen || !state.engines.length || !q) return hideSuggest();
    var gen = state.gen.key, engine = $('#f-engine').value || null;
    try {
      var rows = await rpc('wl_labor_search', { p_gen: gen, p_engine: engine, p_q: q, p_limit: 20 });
      if (!state.gen || state.gen.key !== gen || $('#f-work').value.trim() !== q) return;
      renderSuggest(rows || []);
    } catch (e) { hideSuggest(); }
  }
  function renderSuggest(rows) {
    var ul = $('#f-sug');
    state._sug = rows;
    if (!rows.length) return hideSuggest();
    ul.innerHTML = rows.map(function (r, i) {
      return '<li role="option"><button type="button" data-idx="' + i + '"><span class="n">' + esc(r.name) + '</span>' +
        '<span class="c">' + esc(r.code) + (r.scope === 'engine' && r.engine_key ? '  ' + esc(r.engine_key) : '') + (r.category ? '  ' + esc(r.category) : '') + '</span></button></li>';
    }).join('');
    ul.classList.remove('s9wl-hidden');
    $('#f-work').setAttribute('aria-expanded', 'true');
  }
  function hideSuggest() {
    $('#f-sug').classList.add('s9wl-hidden');
    $('#f-work').setAttribute('aria-expanded', 'false');
  }
  function selectLabor(r) {
    if (!r) return;
    $('#f-work').value = r.name;
    state.labor = { id: r.id, code: r.code, minutes: r.minutes, hours: r.hours };
    renderLink(r.code);
    hideSuggest();
    $('#f-min').focus();
  }
  function renderLink(code) {
    $('#f-link').innerHTML = '<span class="s9wl-link">작업표 연결 ' + esc(code) + '<button type="button" id="f-unlink" aria-label="연결 해제">×</button></span>';
    $('#f-unlink').addEventListener('click', clearLabor);
  }
  function clearLabor() { state.labor = null; $('#f-link').innerHTML = ''; }

  function readForm() {
    var modelEl = $('#f-model'), isSel = modelEl && modelEl.tagName === 'SELECT';
    var modelLabel = isSel ? (state.gen ? state.gen.title : '') : (modelEl ? modelEl.value.trim() : '');
    var laborEngine = (state.engines.length && $('#f-engine').value) || '';
    return {
      client_key: uid(),
      work_date: $('#f-date').value || state.today,
      maker: $('#f-maker').value,
      series: state.gen ? state.gen.series : null,
      generation_key: state.gen ? state.gen.key : null,
      model_label: modelLabel || null,
      variant_key: state.variant ? state.variant.key : null,
      variant_label: state.variant ? state.variant.label : null,
      engine_key: laborEngine || (state.variant ? shortCode(state.variant.engine_code) : '') || null,
      plate_no: $('#f-plate').value.trim() || null,
      labor_id: state.labor ? state.labor.id : null,
      labor_code: state.labor ? state.labor.code : null,
      work_name: $('#f-work').value.trim(),
      std_minutes: state.labor ? state.labor.minutes : null,
      std_hours: state.labor ? state.labor.hours : null,
      actual_minutes: Math.round(Number($('#f-min').value) || 0),
      notes: $('#f-notes').value.trim() || null
    };
  }

  async function registerItem() {
    if (state.busy) return;
    var it = readForm(), modelEl = $('#f-model');
    hideErr();
    if (!it.work_date || it.work_date > state.today || it.work_date < addDays(state.today, -CFG.backDays)) return fail('작업일은 오늘부터 ' + CFG.backDays + '일 이내로 골라 주세요.', '#f-date');
    if (isCatalogMaker(it.maker) && modelEl && modelEl.tagName === 'SELECT' && !state.gen) return fail('차종을 골라 주세요.', '#f-model');
    if (!it.work_name) return fail('작업내용을 적어 주세요.', '#f-work');
    if (!it.actual_minutes || it.actual_minutes < 1) return fail('작업시간(분)을 넣어 주세요.', '#f-min');
    if (it.actual_minutes > 1440) return fail('작업시간은 하루 1,440분을 넘을 수 없습니다.', '#f-min');

    setBusy(true);
    try {
      var n = await rpc('wl_submit', { p_name: state.who.name, p_phone: state.who.phone, p_items: [it] });
      if (!n) throw new Error('등록되지 않았습니다. 다시 시도해 주세요.');
      // 같은 차량으로 다음 작업을 바로 넣을 수 있게 차량 정보는 남기고 작업 칸만 비움
      $('#f-work').value = ''; clearLabor();
      $('#f-min').value = ''; updateMinutes();
      $('#f-notes').value = '';
      toast('등록했습니다. 검토 후 승인됩니다.', 'ok');
      await loadToday();
      $('#f-work').focus();
    } catch (e) {
      showErr('등록 실패: ' + e.message + ' 입력한 내용은 그대로 있으니 다시 등록을 눌러 주세요.');
      toast('등록에 실패했습니다', 'err');
    } finally { setBusy(false); }
  }
  function showErr(msg) { var el = $('#f-err'); el.textContent = msg; el.classList.remove('s9wl-hidden'); }
  function hideErr() { $('#f-err').classList.add('s9wl-hidden'); }
  function fail(msg, sel) { toast(msg, 'err'); var el = $(sel); if (el) el.focus(); }

  function applyToForm(src, withWork) {
    $('#f-date').value = (src.work_date && src.work_date <= state.today && src.work_date >= addDays(state.today, -CFG.backDays)) ? src.work_date : state.today;
    var names = makerNames();
    $('#f-maker').value = names.indexOf(src.maker) >= 0 ? src.maker : '기타';
    renderModelField();
    var modelEl = $('#f-model');
    if (modelEl.tagName === 'SELECT') {
      if (src.generation_key) {
        modelEl.value = src.generation_key;
        state._pending = { gen: src.generation_key, variant_key: src.variant_key || null, engine_key: src.engine_key || null };
        onGenChange();
      }
    } else if (src.model_label) modelEl.value = src.model_label;
    $('#f-plate').value = src.plate_no || '';
    if (withWork) {
      $('#f-work').value = src.work_name || '';
      if (src.labor_id) {
        state.labor = { id: src.labor_id, code: src.labor_code, minutes: src.std_minutes, hours: src.std_hours };
        renderLink(src.labor_code);
      }
    }
    $('#f-min').value = ''; updateMinutes();
    $('#f-notes').value = '';
  }

  /* ───────── 제출 전 목록 ───────── */
  function itemMeta(x) {
    var parts = [esc(x.maker)];
    if (x.model_label) parts.push(esc(x.model_label));
    if (x.variant_label) parts.push(esc(x.variant_label));
    else if (x.engine_key) parts.push(esc(x.engine_key));
    var s = parts.join(' ');
    if (x.plate_no) s += ' <span class="plate">' + esc(x.plate_no) + '</span>';
    return s;
  }

  async function loadToday() {
    try {
      var rows = await rpc('wl_my_logs', { p_phone: state.who.phone, p_days: CFG.historyDays }) || [];
      state.today_items = rows.filter(function (r) { return regDate(r.submitted_at) === state.today; });
      renderToday();
    } catch (e) { /* 목록만 못 불러온 것, 입력은 계속 가능 */ }
  }
  var regDate = function (ts) {
    try { return new Date(ts).toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' }); } catch (e) { return String(ts || '').slice(0, 10); }
  };
  function renderToday() {
    var box = $('#d-list'), rows = state.today_items, n = rows.length, total = sumMin(rows);
    if (!n) {
      box.innerHTML = '<p class="s9wl-empty">오늘 등록한 작업이 없습니다.<br>작업을 마칠 때마다 바로 등록해 주세요.</p>';
    } else {
      box.innerHTML = '<div class="s9wl-list-h"><b>오늘 등록한 작업 ' + n + '건</b><span>' + fmtH(total) + '</span></div>' +
        rows.map(function (x) {
          var dateTag = x.work_date !== state.today ? '<span class="s9wl-badge pending">작업일 ' + esc(fmtDateK(x.work_date)) + '</span>' : '';
          return '<div class="s9wl-item">' +
            '<div class="meta"><span class="s9wl-badge ' + esc(x.status) + '">' + (STATUS[x.status] || x.status) + '</span>' + dateTag + itemMeta(x) + '</div>' +
            '<div class="main"><b>' + esc(x.work_name) + '</b><span class="min">' + x.actual_minutes + '분</span></div>' +
            (x.notes ? '<div class="note">' + esc(x.notes) + '</div>' : '') +
            '<div class="acts"><button type="button" data-act="copy" data-id="' + x.id + '">복사</button>' +
            (x.status === 'pending' ? '<button type="button" class="del" data-act="del" data-id="' + x.id + '">삭제</button>' : '') + '</div>' +
            '</div>';
        }).join('');
    }
    $('#b-cnt').textContent = n;
    $('#b-sum').textContent = n ? n + '건 ' + fmtH(total) : '0건';
  }
  function setBusy(b) {
    state.busy = b;
    var btn = $('#f-add');
    btn.disabled = b;
    btn.textContent = b ? '등록 중…' : '등록하기';
  }

  // 예전 방식('목록에 추가' 후 '마감 제출')으로 폰에만 남아 있는 작업 구제
  function checkLegacyDraft() {
    var box = $('#d-rescue'), items = [];
    try { items = JSON.parse(store.get(legacyKey()) || '[]'); } catch (e) { items = []; }
    if (!Array.isArray(items) || !items.length) { box.classList.add('s9wl-hidden'); return; }
    state._legacy = items;
    box.innerHTML = '<b>등록되지 않은 작업 ' + items.length + '건이 이 폰에 남아 있습니다.</b><br>' +
      items.map(function (x) { return '· ' + esc(fmtDateK(x.work_date || state.today)) + ' ' + esc(x.maker || '') + ' ' + esc(x.work_name || '') + ' ' + (x.actual_minutes || 0) + '분'; }).join('<br>') +
      '<div class="acts"><button type="button" class="go" data-act="rescue-go">지금 등록</button><button type="button" class="drop" data-act="rescue-drop">등록 안 하고 지우기</button></div>';
    box.classList.remove('s9wl-hidden');
  }
  async function rescueLegacy() {
    var items = state._legacy || []; if (!items.length || state.busy) return;
    setBusy(true);
    try {
      var n = await rpc('wl_submit', { p_name: state.who.name, p_phone: state.who.phone, p_items: items });
      store.del(legacyKey()); state._legacy = null;
      $('#d-rescue').classList.add('s9wl-hidden');
      toast(n + '건 등록했습니다. 검토 후 승인됩니다.', 'ok');
      await loadToday();
    } catch (e) { toast('등록 실패: ' + e.message, 'err'); }
    finally { setBusy(false); }
  }

  /* ───────── 내 기록 ───────── */
  function switchTab(name) {
    state.tab = name;
    $$('.s9wl-tabs button').forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-tab') === name)); });
    $('#s9wl-panel-input').hidden = name !== 'input';
    $('#s9wl-panel-history').hidden = name !== 'history';
    if (name === 'history') loadHistory();
  }

  async function loadHistory() {
    var panel = $('#s9wl-panel-history');
    panel.innerHTML = '<p class="s9wl-empty">불러오는 중…</p>';
    try {
      state.history = await rpc('wl_my_logs', { p_phone: state.who.phone, p_days: CFG.historyDays }) || [];
      renderHistory();
    } catch (e) {
      panel.innerHTML = '<p class="s9wl-empty">기록을 불러오지 못했습니다.<br>' + esc(e.message) + '</p>';
    }
  }

  var STATUS = { pending: '대기', approved: '승인', rejected: '반려' };

  function renderHistory() {
    var panel = $('#s9wl-panel-history'), rows = state.history;
    var approvedMin = 0, pending = 0, rejected = 0;
    rows.forEach(function (r) {
      if (r.status === 'approved') approvedMin += r.actual_minutes;
      else if (r.status === 'pending') pending++;
      else if (r.status === 'rejected') rejected++;
    });
    var html = '<div class="s9wl-hsum">' +
      '<div><small>최근 ' + CFG.historyDays + '일 승인</small><b>' + fmtH(approvedMin) + '</b></div>' +
      '<div><small>검토 대기</small><b>' + pending + '건</b></div>' +
      '<div><small>반려</small><b>' + rejected + '건</b></div></div>';
    if (!rows.length) {
      html += '<p class="s9wl-empty">최근 ' + CFG.historyDays + '일 동안 제출한 기록이 없습니다.</p>';
    } else {
      var byDate = {}, order = [];
      rows.forEach(function (r) { if (!byDate[r.work_date]) { byDate[r.work_date] = []; order.push(r.work_date); } byDate[r.work_date].push(r); });
      order.forEach(function (d) {
        var list = byDate[d], dayMin = sumMin(list);
        html += '<div class="s9wl-day"><b>' + esc(fmtDateK(d)) + (d === state.today ? ' 오늘' : '') + '</b><span>' + list.length + '건 ' + fmtH(dayMin) + '</span></div>';
        html += list.map(function (r) {
          return '<div class="s9wl-item">' +
            '<div class="meta"><span class="s9wl-badge ' + esc(r.status) + '">' + (STATUS[r.status] || r.status) + '</span>' + itemMeta(r) + '</div>' +
            '<div class="main"><b>' + esc(r.work_name) + '</b><span class="min">' + r.actual_minutes + '분</span></div>' +
            (r.notes ? '<div class="note">' + esc(r.notes) + '</div>' : '') +
            (r.status === 'rejected' && r.review_note ? '<div class="rej">반려 사유: ' + esc(r.review_note) + '</div>' : '') +
            '<div class="acts"><button type="button" data-act="copy" data-id="' + r.id + '">같은 차로 입력</button>' +
            (r.status === 'pending' ? '<button type="button" class="del" data-act="del" data-id="' + r.id + '">삭제</button>' : '') +
            '</div></div>';
        }).join('');
      });
    }
    panel.innerHTML = html;
  }

  async function deleteHistory(id, fromToday) {
    if (!confirm('이 건을 삭제할까요? 검토 전 대기 건만 삭제됩니다.')) return;
    try {
      await rpc('wl_delete_pending', { p_phone: state.who.phone, p_id: id });
      toast('삭제했습니다', 'ok');
      if (fromToday) loadToday(); else { loadHistory(); loadToday(); }
    } catch (e) { toast(e.message, 'err'); }
  }

  init();
})();

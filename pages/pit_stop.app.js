/* S9 피트스톱 연차 신청 (직원용) — 실제 화면 (원본 pit_stop.html · 옮김 2026-12-15)
   아임웹 /pit_stop 페이지 코드 위젯에는 아래 두 줄만 둡니다. 부르는 쪽은 로더 pit_stop.js 입니다.
     <div id="s9-pit_stop"></div>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/pit_stop.js"></script>
   · 고칠 때는 이 파일(pit_stop.app.js)을 고칩니다. 로더(pit_stop.js)는 건드리지 않습니다.
   · 접근 제한은 아임웹 회원 등급으로 합니다.
   수정 후: git push → 5분쯤 뒤 https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/pit_stop.app.js */
(function () {
  'use strict';
  var NAME = "pit_stop";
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
  var ICONS = [["icon", "pitstop-icon.png"], ["apple-touch-icon", "pitstop-apple-touch-icon.png"]];
  ICONS.forEach(function (ic) {
    var l = document.createElement('link'); l.rel = ic[0]; l.href = BASE + 'assets/' + ic[1]; document.head.appendChild(l);
  });
  var CSS = `@font-face{font-family:'GmarketSans';font-weight:700;font-display:swap;src:url({{S9A_BASE}}assets/pitstop-font-700.woff2) format('woff2')}
@font-face{font-family:'GmarketSans';font-weight:500;font-display:swap;src:url({{S9A_BASE}}assets/pitstop-font-500.woff2) format('woff2')}
@font-face{font-family:'GmarketSans';font-weight:300;font-display:swap;src:url({{S9A_BASE}}assets/pitstop-font-300.woff2) format('woff2')}
:root{
  --brand:#2A634B;
  --brand-deep:#1B4433;
  --tint:#E9F1ED;
  --tint2:#F4F8F6;
  --gold:#A87621;
  --gold-tint:#F7EFDC;
  --paper:#F0F2F0;
  --card:#FFFFFF;
  --ink:#16211C;
  --ink2:#55645C;
  --ink3:#8A9791;
  --rule:#D8DFDA;
  --rule2:#E8EDEA;
  --sans:'GmarketSans','Apple SD Gothic Neo','Malgun Gothic',system-ui,sans-serif;
}

*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-text-size-adjust:100%}
body{
  background:var(--paper);color:var(--ink);
  font-family:var(--sans);font-weight:300;
  line-height:1.6;padding:0 0 72px;
  -webkit-font-smoothing:antialiased;
}
button,input,select{font-family:inherit;font-size:inherit;color:inherit}
button{cursor:pointer;border:none;background:none;font-weight:500}
:focus-visible{outline:2px solid var(--brand);outline-offset:2px}
.wrap{max-width:860px;margin:0 auto;padding:0 20px}

/* ── 헤더 ─────────────────────────────── */
.top{background:var(--card);border-bottom:1px solid var(--rule);position:sticky;top:0;z-index:20}
.top-in{display:flex;align-items:center;gap:16px;height:62px}
.logo{height:19px;width:auto;display:block;flex:none}
.divider{width:1px;height:16px;background:var(--rule);flex:none}
.ttl{font-weight:500;font-size:16px;letter-spacing:-.03em;color:var(--ink);display:flex;align-items:baseline;gap:8px}
.ttl em{font-style:normal;font-size:11px;font-weight:500;letter-spacing:.16em;color:var(--ink3)}
.tabs{margin-left:auto;display:flex;gap:3px}
.tab{font-size:14.5px;padding:7px 15px;color:var(--ink2);border-radius:3px;font-weight:500}
.tab[aria-selected="true"]{background:var(--brand);color:#fff}
.tab:hover:not([aria-selected="true"]){background:var(--tint);color:var(--brand-deep)}

/* ── 카드 ─────────────────────────────── */
.panel{display:none;padding-top:26px}
.panel.on{display:block}
.card{background:var(--card);border:1px solid var(--rule);border-radius:4px;margin-bottom:14px;overflow:hidden}
.card-h{display:flex;align-items:baseline;gap:10px;padding:14px 20px;border-bottom:1px solid var(--rule2)}
.card-h h2{font-size:15.5px;font-weight:500;letter-spacing:-.02em}
.card-h .sub{font-size:13px;color:var(--ink3);font-weight:300;letter-spacing:-.01em}
.card-b{padding:20px}

/* ── 직원 요약 ────────────────────────── */
.who{padding:22px 20px 0;display:flex;align-items:flex-start;gap:14px}
.who-name{font-size:27px;font-weight:700;letter-spacing:-.035em;line-height:1.2}
.who-meta{font-size:13.5px;color:var(--ink2);margin-top:6px;letter-spacing:-.015em;font-weight:300}
.who-meta b{font-weight:500;color:var(--ink)}
.who-meta.dim{color:var(--ink3);margin-top:2px}

.stats{display:grid;grid-template-columns:repeat(3,1fr);margin-top:20px;border-top:1px solid var(--rule2)}
.stat{padding:18px 20px 20px;border-left:1px solid var(--rule2)}
.stat:first-child{border-left:none}
.stat .n{font-weight:700;font-size:38px;line-height:1;letter-spacing:-.05em;font-variant-numeric:tabular-nums}
.stat .n.used{color:var(--brand)}
.stat .n.left{color:var(--ink)}
.stat .n small{font-size:17px;font-weight:500;letter-spacing:-.02em;margin-left:1px}
.stat .l{font-size:12.5px;color:var(--ink3);margin-top:9px;letter-spacing:.02em;font-weight:500}

/* ── 원장 (시그니처) ──────────────────── */
.ledger{padding:20px}
.months{display:grid;grid-template-columns:repeat(auto-fill,minmax(178px,1fr));gap:22px 16px}
.mo-h{display:flex;align-items:baseline;gap:5px;margin-bottom:8px;padding-bottom:6px;border-bottom:1.5px solid var(--rule)}
.mo-h b{font-size:15.5px;font-weight:700;letter-spacing:-.04em}
.mo-h .yr{font-size:11px;color:var(--brand);font-weight:500;letter-spacing:.02em}
.mo-h .cnt{margin-left:auto;font-size:12px;font-weight:500;color:var(--brand);letter-spacing:-.02em}
.wk{display:grid;grid-template-columns:repeat(7,1fr);gap:2px}
.wd{font-size:11px;text-align:center;color:var(--ink3);font-weight:500;padding-bottom:4px;letter-spacing:0}
.wd.sun{color:#B0524A}.wd.sat{color:#4A6C9E}
.dy{aspect-ratio:1;min-height:22px;display:grid;place-items:center;border-radius:3px;
  font-size:11.5px;font-weight:500;color:var(--ink2);font-variant-numeric:tabular-nums;position:relative}
.dy.void{visibility:hidden}
.dy.out{color:#C9D2CD}
.dy.sun{color:#B0524A}
.dy.sat{color:#4A6C9E}
.dy.hol{background:#FAEEEC;color:#B0524A;font-weight:700}
.dy.full{background:var(--brand);color:#fff;font-weight:700}
.dy.half{background:var(--gold-tint);color:#6B4A11;font-weight:700}
.dy.am::after{content:"";position:absolute;top:0;left:0;
  border-top:8px solid var(--gold);border-right:8px solid transparent;border-radius:3px 0 0 0}
.dy.pm::after{content:"";position:absolute;bottom:0;right:0;
  border-bottom:8px solid var(--gold);border-left:8px solid transparent;border-radius:0 0 3px 0}
.dy.today{box-shadow:0 0 0 1.5px var(--ink)}
.durs{display:flex;flex-wrap:wrap;gap:5px}
.dur{padding:7px 0;width:46px;text-align:center;border:1px solid var(--rule);border-radius:3px;font-size:14px;color:var(--ink2);letter-spacing:-.03em}
.dur[aria-pressed="true"]{background:var(--brand);border-color:var(--brand);color:#fff}
.dur:hover:not([aria-pressed="true"]){background:var(--tint2);border-color:var(--brand);color:var(--brand-deep)}
.dur.sum{width:auto;padding:7px 13px;border-color:var(--gold);color:#6B4A11;background:var(--gold-tint)}
.dur.sum[aria-pressed="true"]{background:var(--gold);border-color:var(--gold);color:#fff}
.dur.sum:hover:not([aria-pressed="true"]){background:#F0E3C6;border-color:var(--gold);color:#6B4A11}
.durs .sep{width:1px;background:var(--rule2);margin:2px 5px}
.tag.sum{background:var(--gold);color:#fff}
.rules{margin-top:20px;padding-top:16px;border-top:1px solid var(--rule2)}
.rules .rh{display:block;font-size:12.5px;font-weight:500;color:var(--ink3);letter-spacing:.05em;margin-bottom:10px}
.rules ul{list-style:none;display:grid;gap:7px}
.rules li{font-size:13.5px;color:var(--ink2);font-weight:300;line-height:1.55;padding-left:12px;position:relative}
.rules li::before{content:"";position:absolute;left:0;top:7px;width:3px;height:3px;border-radius:50%;background:var(--brand);opacity:.5}
.rules em{font-style:normal;font-weight:500;color:var(--brand-deep)}
.hint{font-size:13.5px;color:var(--ink2);font-weight:300;margin:14px 0 10px;padding:9px 12px;background:var(--tint2);border-radius:3px;display:flex;gap:8px;align-items:baseline}
.hint b{font-weight:500;color:var(--brand-deep)}
.hint button{margin-left:auto;font-size:13px;color:var(--ink3);font-weight:300;flex:none}
.hint button:hover{color:#9A3226}
.dy.tap{cursor:pointer}
.dy.tap:hover{box-shadow:0 0 0 1.5px var(--brand)}
.dy.pick{background:var(--tint);color:var(--brand-deep);font-weight:700;box-shadow:0 0 0 1.5px var(--brand)}
.dy.pick.head{background:var(--brand);color:#fff}
.legend{display:flex;flex-wrap:wrap;gap:8px 16px;margin-top:22px;padding-top:16px;
  border-top:1px solid var(--rule2);font-size:13px;color:var(--ink2);font-weight:300}
.legend span{display:flex;align-items:center;gap:7px}
.sw{width:21px;height:21px;flex:none;border-radius:3px;display:grid;place-items:center;
  font-size:11px;font-weight:700;position:relative}
.sw.am::after{content:"";position:absolute;top:0;left:0;border-top:8px solid var(--gold);border-right:8px solid transparent;border-radius:3px 0 0 0}
.sw.pm::after{content:"";position:absolute;bottom:0;right:0;border-bottom:8px solid var(--gold);border-left:8px solid transparent;border-radius:0 0 3px 0}

/* ── 폼 ───────────────────────────────── */
.field{margin-bottom:15px}
.field label{display:block;font-size:13.5px;color:var(--ink2);margin-bottom:7px;font-weight:500}
.field label i{font-style:normal;color:var(--ink3);font-weight:300}
.in{width:100%;padding:10px 12px;border:1px solid var(--rule);border-radius:3px;background:var(--card);font-size:16px;font-weight:500;letter-spacing:-.02em}
.in:focus{border-color:var(--brand);outline:none}
.in::placeholder{font-weight:300;color:var(--ink3)}
.row2{display:grid;grid-template-columns:1fr 1fr;gap:12px}

.seg{display:flex;border:1px solid var(--rule);border-radius:3px;overflow:hidden}
.seg button{flex:1;padding:10px 4px;font-size:14.5px;color:var(--ink2);border-right:1px solid var(--rule);letter-spacing:-.02em}
.seg button:last-child{border-right:none}
.seg button[aria-pressed="true"]{background:var(--brand);color:#fff}
.seg button:hover:not([aria-pressed="true"]){background:var(--tint2);color:var(--brand-deep)}

.btn{width:100%;padding:12px;background:var(--brand);color:#fff;font-size:15.5px;border-radius:3px;letter-spacing:-.02em}
.btn:hover{background:var(--brand-deep)}
.btn:disabled{background:var(--rule);color:var(--ink3);cursor:not-allowed}
.btn.ghost{background:none;color:var(--ink2);border:1px solid var(--rule)}
.btn.ghost:hover{background:var(--tint2);color:var(--brand-deep);border-color:var(--brand)}

.note{font-size:13.5px;line-height:1.6;padding:10px 12px;border-radius:3px;margin-bottom:12px;display:flex;gap:9px;font-weight:300}
.note b{font-weight:500}
.note .k{font-size:12px;flex:none;padding-top:1px;opacity:.55;font-weight:500;letter-spacing:-.02em}
.note.info{background:var(--tint2);color:var(--ink2)}
.note.warn{background:var(--gold-tint);color:#6B4A11}
.note.err{background:#FBECEA;color:#9A3226}
.note.ok{background:var(--tint);color:var(--brand-deep)}

/* ── 목록 ─────────────────────────────── */
.item{display:flex;align-items:center;gap:11px;padding:12px 20px;border-bottom:1px solid var(--rule2)}
.item:last-child{border-bottom:none}
.item .d{font-size:15px;letter-spacing:-.03em;flex:none;font-weight:500;font-variant-numeric:tabular-nums}
.item .dow{font-size:13px;color:var(--ink3);font-weight:300}
.tag{font-size:12.5px;padding:3px 8px;border-radius:2px;font-weight:500;letter-spacing:-.02em}
.tag.full{background:var(--tint);color:var(--brand-deep)}
.tag.half{background:var(--gold-tint);color:#6B4A11}
.item .amt{margin-left:auto;font-size:14px;color:var(--ink2);font-variant-numeric:tabular-nums;font-weight:500;letter-spacing:-.02em}
.del{font-size:13px;color:var(--ink3);padding:4px 8px;border-radius:2px;flex:none;font-weight:300}
.del:hover{color:#9A3226;background:#FBECEA}

.empty{padding:38px 20px;text-align:center;color:var(--ink3);font-size:14.5px;font-weight:300}
.empty img{height:38px;width:auto;opacity:.16;margin-bottom:14px}
.empty b{display:block;color:var(--ink2);font-size:16px;font-weight:500;margin-bottom:6px;letter-spacing:-.02em}

/* ── 관리 ─────────────────────────────── */
.emp{display:flex;align-items:center;gap:12px;padding:13px 20px;border-bottom:1px solid var(--rule2)}
.emp:last-child{border-bottom:none}
.emp .nm{font-weight:500;font-size:15.5px;flex:none;min-width:60px;letter-spacing:-.02em}
.emp .jd{font-size:13px;color:var(--ink3);font-weight:300;letter-spacing:-.01em}
.emp .bal{margin-left:auto;font-size:14.5px;font-variant-numeric:tabular-nums;text-align:right;letter-spacing:-.02em}
.emp .bal b{font-weight:700;color:var(--brand)}
.emp .bal i{font-style:normal;color:var(--ink3);font-weight:300}

.chips{display:flex;flex-wrap:wrap;gap:6px}
.chip{font-size:13px;padding:5px 9px;background:var(--tint2);border:1px solid var(--rule2);border-radius:2px;display:flex;align-items:center;gap:7px;font-weight:300;letter-spacing:-.02em}
.chip b{font-weight:500}
.chip button{color:var(--ink3);font-size:15px;line-height:1;font-weight:300}
.chip button:hover{color:#9A3226}

.foot{font-size:13px;color:var(--ink3);line-height:1.75;padding:18px 2px 0;font-weight:300}
.foot b{font-weight:500;color:var(--ink2)}

@media (max-width:560px){
  .wrap{padding:0 14px}
  .stat{padding:15px 12px 17px}
  .stat .n{font-size:31px}
  .row2{grid-template-columns:1fr}
  .who-name{font-size:24px}
  .months{grid-template-columns:repeat(2,1fr);gap:18px 10px}
  .ttl{display:none}
  .divider{display:none}
}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}

/* ══ 승인 워크플로 · 관리자 (v3 추가) ══════════════════ */
.stats.s4{grid-template-columns:repeat(4,1fr)}
.stats.s4 .stat{padding:16px 14px 18px}
.stats.s4 .n{font-size:32px}
.stat .n.wait{color:var(--gold)}

.tag.wait{background:var(--gold-tint);color:#6B4A11}
.tag.okk{background:var(--tint);color:var(--brand-deep)}
.tag.no{background:#FBECEA;color:#9A3226}

.dy.wait{background:repeating-linear-gradient(135deg,var(--brand) 0 3px,#8FB3A2 3px 6px)}
.dy.half.wait{background:repeating-linear-gradient(135deg,var(--gold-tint) 0 3px,#EADCBE 3px 6px)}
.sw.wait{background:repeating-linear-gradient(135deg,var(--brand) 0 3px,#8FB3A2 3px 6px)!important}

.item{flex-wrap:wrap}
.item .memo{flex-basis:100%;font-size:12.5px;color:var(--ink3);font-weight:300;
  margin:5px 0 0 0;display:flex;flex-wrap:wrap;gap:6px;align-items:center;line-height:1.5}
.item .rsn{color:var(--ink2)}
.item .nm2{font-weight:500;font-size:14.5px;min-width:52px;flex:none;letter-spacing:-.02em}
.item.pend{background:var(--tint2)}
.item .ck{width:15px;height:15px;flex:none;accent-color:var(--brand);margin:0 2px 0 0}
.item .act{margin-left:auto;display:flex;gap:6px;flex:none}

.fl{font-size:12px;font-weight:500;padding:2px 7px;border-radius:2px;background:var(--rule2);color:var(--ink2)}
.fl.gold{background:var(--gold-tint);color:#6B4A11}
.fl.red{background:#FBECEA;color:#9A3226}

.grp{border-bottom:1px solid var(--rule)}
.grp:last-child{border-bottom:none}
.grp-h{display:flex;align-items:baseline;gap:10px;padding:11px 20px;background:var(--card);
  border-bottom:1px solid var(--rule2);flex-wrap:wrap}
.grp-h b{font-size:15.5px;font-weight:700;letter-spacing:-.03em}
.grp-h .jd{font-size:12.5px;color:var(--ink3);font-weight:300}
.grp-h .bal{margin-left:auto;font-size:13.5px;color:var(--ink2);font-weight:300;letter-spacing:-.02em}
.grp-h .bal b{font-size:15px;color:var(--brand)}

.bulk{margin-left:auto;display:flex;gap:6px}
.btn.sm{width:auto;padding:6px 12px;font-size:13.5px;border-radius:3px}
.emp .bal em{font-style:normal}
.emp .bal .wt{color:var(--gold);font-weight:500;margin-left:6px}

.badge{font-style:normal;display:inline-grid;place-items:center;min-width:16px;height:16px;
  padding:0 4px;margin-left:6px;border-radius:8px;background:var(--gold);color:#fff;
  font-size:11.5px;font-weight:700;vertical-align:1px}
.tab[aria-selected="true"] .badge{background:#fff;color:var(--brand)}

.row3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px}
body.admin .top{border-bottom-color:var(--brand)}

@media (max-width:600px){
  .stats.s4{grid-template-columns:repeat(2,1fr)}
  .stats.s4 .stat:nth-child(3){border-left:none}
  .stats.s4 .stat:nth-child(n+3){border-top:1px solid var(--rule2)}
  .row3{grid-template-columns:1fr}
  .item .act{margin-left:0;flex-basis:100%;margin-top:7px}
}

/* ══ 관리자 바로가기 ══════════════════════════════════ */
.adm{font-size:13.5px;color:var(--ink3);font-weight:300;letter-spacing:-.02em;
  padding:7px 11px;border-radius:3px;text-decoration:none;display:flex;align-items:center;gap:5px;white-space:nowrap}
.adm:hover{color:var(--brand);background:var(--tint2)}
.adm svg{width:11px;height:11px;flex:none;opacity:.6}
.adm:hover svg{opacity:1}
.adm.lead{margin-left:auto}
body.admin .tabs{margin-left:4px}
.emp .bal .cy{color:var(--ink3);font-weight:400;margin-left:6px}
.dy.restday{color:var(--ink3)}
.wd.off{color:var(--ink3)}
.dows{display:flex;gap:5px;flex-wrap:wrap}
.dw{width:42px;padding:9px 0;text-align:center;border:1px solid var(--rule);border-radius:3px;
  font-size:14.5px;color:var(--ink2);letter-spacing:-.02em}
.dw[aria-pressed="true"]{background:var(--brand);border-color:var(--brand);color:#fff}
.dw:hover:not([aria-pressed="true"]){background:var(--tint2);border-color:var(--brand);color:var(--brand-deep)}
.dw.sun[aria-pressed="false"]{color:#B0524A}
.dw.sat[aria-pressed="false"]{color:#4A6C9E}

/* ══ 규정 전문 ════════════════════════════════════════ */
.reglink{display:inline-flex;align-items:center;gap:5px;margin-top:14px;padding:8px 13px;
  border:1px solid var(--rule);border-radius:3px;background:var(--card);
  font-size:13.5px;font-weight:500;color:var(--brand-deep);letter-spacing:-.02em}
.reglink:hover{background:var(--tint2);border-color:var(--brand)}
.reglink i{font-style:normal;font-size:15px;line-height:1;opacity:.5}

.ovl{position:fixed;inset:0;background:rgba(22,33,28,.55);z-index:50;
  display:flex;align-items:flex-start;justify-content:center;padding:36px 16px;overflow-y:auto}
.ovl[hidden]{display:none}
.doc{background:var(--card);border-radius:6px;max-width:660px;width:100%;
  box-shadow:0 14px 44px rgba(0,0,0,.22)}
.doc-h{position:sticky;top:0;z-index:2;background:var(--card);border-bottom:1px solid var(--rule);
  padding:16px 22px;display:flex;align-items:baseline;gap:9px;border-radius:6px 6px 0 0}
.doc-h b{font-size:17px;font-weight:700;letter-spacing:-.035em}
.doc-h span{font-size:12.5px;color:var(--ink3);font-weight:300}
.doc-x{margin-left:auto;font-size:21px;color:var(--ink3);line-height:1;padding:3px 9px;border-radius:3px}
.doc-x:hover{background:var(--paper);color:var(--ink)}
.doc-b{padding:20px 22px 30px}
.art{margin-bottom:24px}
.art:last-child{margin-bottom:0}
.art h3{font-size:15px;font-weight:500;letter-spacing:-.02em;margin-bottom:10px;
  padding-bottom:6px;border-bottom:1.5px solid var(--rule)}
.art h3 i{font-style:normal;color:var(--ink3);font-weight:300;font-size:13px;margin-left:6px}
.art ol{list-style:none;counter-reset:n}
.art>ol>li{counter-increment:n;font-size:14.5px;font-weight:300;color:var(--ink2);
  line-height:1.75;padding-left:21px;position:relative;margin-bottom:6px}
.art>ol>li::before{content:counter(n);position:absolute;left:0;top:1px;
  font-size:12px;font-weight:500;color:var(--brand)}
.art em{font-style:normal;font-weight:500;color:var(--ink)}
.art ul{list-style:none;margin:5px 0 0}
.art ul li{font-size:14px;padding-left:11px;position:relative;margin-bottom:3px;color:var(--ink2)}
.art ul li::before{content:"·";position:absolute;left:2px;color:var(--ink3)}
table.reg{width:100%;border-collapse:collapse;font-size:14px}
table.reg th{text-align:left;font-weight:500;font-size:12px;color:var(--ink3);
  padding:6px 9px;border-bottom:1px solid var(--rule);letter-spacing:.02em}
table.reg td{padding:6px 9px;border-bottom:1px solid var(--rule2);font-weight:300;color:var(--ink2)}
table.reg td.k{font-weight:500;color:var(--ink)}
table.reg tr:last-child td{border-bottom:none}
.doc-f{font-size:13px;color:var(--ink3);font-weight:300;line-height:1.6;
  padding-top:16px;margin-top:22px;border-top:1px solid var(--rule2)}
@media (max-width:560px){
  .ovl{padding:0}
  .doc{border-radius:0;min-height:100%}
  .doc-h{border-radius:0}
  .doc-b{padding:18px 16px 40px}
}
/* ══ 전체 일정 ════════════════════════════════════════ */
.vtabs{display:flex;gap:3px;margin-right:4px}
.vtabs[hidden]{display:none}
.vtab{font-size:14.5px;padding:7px 14px;color:var(--ink2);border-radius:3px;font-weight:500;
  letter-spacing:-.02em;white-space:nowrap}
.vtab[aria-selected="true"]{background:var(--brand);color:#fff}
.vtab:hover:not([aria-selected="true"]){background:var(--tint);color:var(--brand-deep)}

.wrap.w2{max-width:1420px}
.pickbar{display:flex;gap:12px;align-items:flex-end;flex-wrap:wrap}
.pickbar .field{margin:0;flex:1;min-width:150px;max-width:260px}
.pickbar .btn{width:auto;padding:10px 26px;flex:none}
.tmonths{display:grid;grid-template-columns:repeat(3,1fr);gap:26px 22px;padding:20px}
.tm-h{display:flex;align-items:baseline;gap:8px;margin-bottom:11px;
  padding-bottom:7px;border-bottom:1.5px solid var(--rule)}
.tm-h b{font-size:17px;font-weight:700;letter-spacing:-.04em}
.tm-h .yr{font-size:11.5px;color:var(--brand);font-weight:500;letter-spacing:.02em}
.tm-h .cnt{margin-left:auto;font-size:12.5px;color:var(--ink3);font-weight:300;letter-spacing:-.02em}
.tm-h .cnt b{font-weight:500;color:var(--brand)}

.tg{display:grid;grid-template-columns:repeat(7,1fr);gap:2px}
.tw{font-size:11.5px;text-align:center;color:var(--ink3);font-weight:500;padding-bottom:5px}
.tw.sun{color:#B0524A}.tw.sat{color:#4A6C9E}.tw.off{color:var(--ink3)}
.tc{min-height:68px;border:1px solid var(--rule2);border-radius:3px;
  padding:4px 4px 5px;display:flex;flex-direction:column;gap:2px;background:var(--card)}
.tc.void{visibility:hidden}
.tc.rest{background:var(--paper);border-color:transparent}
.tc.hol{background:#FCF1EF;border-color:transparent}
.tc.today{box-shadow:0 0 0 1.5px var(--ink)}
.tc.busy{border-color:#C08E2C;border-width:1.5px;background:#FFFCF4}
.tc.clash{border-color:#B0524A;border-width:1.5px;background:#FDF3F2}
.tc .dn{font-size:11.5px;font-weight:500;color:var(--ink2);line-height:1;padding:1px 2px 1px}
.tc.sun .dn{color:#B0524A}
.tc.sat .dn{color:#4A6C9E}
.tc.hol .dn{color:#B0524A;font-weight:700}
.tc.out .dn{color:#C9D2CD}

.tchip{font-size:11.5px;font-weight:500;line-height:1.35;padding:2px 4px;border-radius:2px;
  letter-spacing:-.05em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;
  background:var(--brand);color:#fff;border:1px solid var(--brand)}
.tchip.am{background:linear-gradient(90deg,#E3BE72 0 50%,#FBF3E2 50%);
  border-color:#C08E2C;color:#4A3309}
.tchip.pm{background:linear-gradient(90deg,#FBF3E2 0 50%,#E3BE72 50%);
  border-color:#C08E2C;color:#4A3309}
.tchip.wait{border-style:dashed;background:var(--tint);color:var(--brand-deep)}
.tchip.wait.am{background:linear-gradient(90deg,#F6E8C8 0 50%,#fff 50%);color:#6B4A11}
.tchip.wait.pm{background:linear-gradient(90deg,#fff 0 50%,#F6E8C8 50%);color:#6B4A11}
.tchip.mine{box-shadow:0 0 0 1.5px var(--ink)}
.tmore{font-size:11px;color:var(--ink3);font-weight:500;padding:1px 3px;letter-spacing:-.03em}

.tlegend{display:flex;flex-wrap:wrap;gap:9px 16px;padding:0 20px 20px;
  font-size:13px;color:var(--ink2);font-weight:300}
.tlegend span{display:flex;align-items:center;gap:6px}
.tsw{width:30px;height:18px;flex:none;border-radius:2px;border:1px solid var(--brand);background:var(--brand)}
.tsw.am{background:linear-gradient(90deg,#E3BE72 0 50%,#FBF3E2 50%);border-color:#C08E2C}
.tsw.pm{background:linear-gradient(90deg,#FBF3E2 0 50%,#E3BE72 50%);border-color:#C08E2C}
.tsw.wait{border-style:dashed;background:var(--tint)}
.tsw.busy{background:#FFFCF4;border-color:#C08E2C;border-width:1.5px}
.tsw.clash{background:#FDF3F2;border-color:#B0524A;border-width:1.5px}
.tsw.hol{background:#FCF1EF;border-color:transparent}

.tsum{display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid var(--rule2)}
.tsum .tsi{padding:16px 20px 18px;border-left:1px solid var(--rule2)}
.tsum .tsi:first-child{border-left:none}
.tsum .n{font-weight:700;font-size:30px;line-height:1;letter-spacing:-.05em;font-variant-numeric:tabular-nums}
.tsum .n small{font-size:16px;font-weight:500;margin-left:1px}
.tsum .n.gold{color:var(--gold)}
.tsum .l{font-size:12.5px;color:var(--ink3);margin-top:8px;font-weight:500}
.tsum .who2{font-size:13px;color:var(--ink2);font-weight:300;margin-top:6px;line-height:1.5;letter-spacing:-.02em}

@media (max-width:1120px){ .tmonths{grid-template-columns:1fr 1fr} }
@media (max-width:720px){ .tmonths{grid-template-columns:1fr;padding:16px} }
@media (max-width:560px){
  .tsum{grid-template-columns:1fr 1fr}
  .tsum .tsi:nth-child(n+3){border-top:1px solid var(--rule2)}
  .tsum .tsi:nth-child(3){border-left:none}
  .tsum .n{font-size:26px}
  .tc{min-height:60px}
  .vtab{padding:6px 9px;font-size:13.5px}
  .top-in{gap:9px}
  .tabs{gap:1px}
  .tab{white-space:nowrap;padding:6px 9px;font-size:13.5px}
  .adm{padding:6px 7px;gap:0}
  .adm span,.adm{font-size:0}
  .adm svg{width:14px;height:14px;opacity:.85}
  .logo{height:16px}
}`;
  var st = document.createElement('style'); st.setAttribute('data-s9a', NAME);
  st.textContent = CSS.split('{{S9A_BASE}}').join(BASE); put(st);
  var HTML = `<div class="top"><div class="wrap hdr-wrap"><div class="top-in">
  <img class="logo" src="{{S9A_BASE}}assets/pitstop-logo.png" alt="S9 MOTORS">
  <span class="divider"></span>
  <span class="ttl">피트스톱<em>PIT&nbsp;STOP</em></span>
  <div class="tabs">
    <div class="vtabs" id="vtabs" hidden>
      <button class="vtab" data-v="mine" aria-selected="true">내 연차</button>
      <button class="vtab" data-v="team" aria-selected="false">전체 일정</button>
    </div>
    <button class="tab" id="btnOut" hidden>직원 변경</button>
    <a class="adm" id="admLink" href="/pit_stop_admin/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>관리자</a>
  </div>
</div></div></div>

<div class="wrap app-wrap"><div id="app"><div class="card"><div class="empty">불러오는 중…</div></div></div></div>

<div class="ovl" id="regDoc" hidden>
<div class="doc" role="dialog" aria-modal="true" aria-label="S9 연차 및 휴무 관리 규정">
  <div class="doc-h"><b>S9 연차 및 휴무 관리 규정</b><span>발췌</span>
    <button class="doc-x" id="regClose" aria-label="닫기">&times;</button></div>
  <div class="doc-b">

    <div class="art"><h3>제5조 (연차휴가 발생 기준)</h3><ol>
      <li>계속근로 <em>1년 이상</em>이고 출근율 <em>80% 이상</em>인 경우 — <em>15일</em></li>
      <li>계속근로 <em>1년 미만</em> — 1개월 개근 시마다 <em>1일</em> (1년간 최대 11일)</li>
      <li>계속근로 1년 이상이나 출근율 80% 미만 — 1개월 개근 시마다 <em>1일</em></li>
      <li>가산휴가 — 계속근로 <em>3년 이상</em>인 직원에게 최초 1년을 초과하는 계속근로연수
          <em>매 2년마다 1일</em>을 가산한다. 가산휴가를 포함한 총 휴가일수는 <em>25일</em>을 한도로 한다.</li>
    </ol></div>

    <div class="art"><h3>제6조 (근속연수별 연차휴가 일수)</h3>
      <table class="reg">
        <tr><th>근속연수</th><th>연차일수</th><th>근속연수</th><th>연차일수</th></tr>
        <tr><td class="k">1년 미만</td><td>월 1일 (최대 11일)</td><td class="k">11~12년</td><td>20일</td></tr>
        <tr><td class="k">1~2년</td><td>15일</td><td class="k">13~14년</td><td>21일</td></tr>
        <tr><td class="k">3~4년</td><td>16일</td><td class="k">15~16년</td><td>22일</td></tr>
        <tr><td class="k">5~6년</td><td>17일</td><td class="k">17~18년</td><td>23일</td></tr>
        <tr><td class="k">7~8년</td><td>18일</td><td class="k">19~20년</td><td>24일</td></tr>
        <tr><td class="k">9~10년</td><td>19일</td><td class="k">21년 이상</td><td>25일 (상한)</td></tr>
      </table>
    </div>

    <div class="art"><h3>제7조 (출근율과 연차 일수)</h3><ol>
      <li>1년간 출근율이 <em>80% 미만</em>이면 15일이 발생하지 않고,
          <em>1개월 개근 시마다 1일</em>씩만 발생한다.</li>
      <li>다음 기간은 <em>출근한 것으로 본다.</em>
        <ul><li>업무상 부상 · 질병으로 휴업한 기간</li>
            <li>출산전후휴가, 유산 · 사산휴가</li>
            <li>육아휴직 기간</li>
            <li>배우자 출산휴가</li>
            <li>예비군 · 민방위 훈련 등 법령상 공가</li></ul></li>
      <li><em>지각 · 조퇴 · 외출은 결근으로 처리하지 아니하며</em>, 연차 발생에 영향을 주지 않는다.
          다만 미근로 시간에 상응하는 임금은 공제할 수 있다.</li>
      <li>무단결근이 있는 달은 개근에 해당하지 않아 <em>그 달의 연차가 발생하지 않는다.</em>
          이미 발생한 연차를 삭감한다는 의미가 아니다.</li>
    </ol></div>

    <div class="art"><h3>제10조 (연속 사용)</h3><ol>
      <li>직원은 연차휴가를 연속하여 사용할 수 있다.</li>
      <li>업무 인수인계 및 인력 배치를 위하여, 연속 <em>3일 이상</em>의 연차는 사용 예정일
          <em>14일 전까지</em> 신청하고 부서장과 <em>사전 협의할 것을 권장</em>한다.</li>
    </ol></div>

    <div class="art"><h3>제12조 (반차)</h3><ol>
      <li>반차는 1일 소정근로시간의 2분의 1(<em>4시간</em>)로 하며, 연차휴가 <em>0.5일</em>을 차감한다.</li>
      <li>반차 구분
        <ul><li>오전반차 <em>09:00 ~ 13:00</em></li>
            <li>오후반차 <em>14:00 ~ 18:00</em></li></ul></li>
    </ol></div>

    <div class="art"><h3>제14조 (여름휴가)</h3><ol>
      <li>별도의 유급 여름휴가를 두지 아니하며, 여름휴가는 <em>연차휴가에서 차감</em>한다.</li>
      <li>여름휴가는 <em>3박 4일</em>을 기준으로 하되, 실제 차감은 해당 기간 중
          <em>소정근로일 수</em>만큼으로 한다. (휴무일·공휴일은 차감하지 않음)</li>
    </ol></div>

    <div class="art"><h3>제15조 (로테이션 휴가)</h3><ol>
      <li>부서별 업무 공백 방지를 위해 순번제 휴가를 운영할 수 있다.</li>
      <li>순번은 매년 부서별 협의로 정하고, 직원 사정에 따른 <em>순번 교대를 허용</em>한다.</li>
    </ol></div>

    <div class="art"><h3>제17조 (소멸)</h3><ol>
      <li>연차휴가는 발생일부터 <em>1년간</em> 사용하지 않으면 소멸한다.</li>
      <li>계속근로 1년 미만 기간에 발생한 연차는 <em>입사일부터 1년간</em> 사용할 수 있다.</li>
      <li>차기 연도 이월은 원칙적으로 인정하지 아니한다.</li>
    </ol></div>

    <div class="art"><h3>제22조 (경조사휴가)<i>약정휴가 · 연차에서 차감하지 않음</i></h3>
      <table class="reg">
        <tr><th>구분</th><th>대상</th><th>일수</th></tr>
        <tr><td class="k">결혼</td><td>본인</td><td>5일</td></tr>
        <tr><td></td><td>자녀</td><td>1일</td></tr>
        <tr><td></td><td>형제자매</td><td>1일</td></tr>
        <tr><td class="k">사망</td><td>배우자, 본인 및 배우자의 부모, 자녀</td><td>5일</td></tr>
        <tr><td></td><td>본인 및 배우자의 조부모, 형제자매</td><td>3일</td></tr>
        <tr><td></td><td>자녀의 배우자</td><td>3일</td></tr>
      </table>
    </div>

    <div class="doc-f">경조사휴가는 유급 약정휴가로 연차에서 차감되지 않으며, 이 시스템이 아닌
      별도 절차로 신청합니다. 증빙서류를 함께 제출해 주세요.<br>
      이 화면은 규정 중 연차 사용과 직접 관련된 조문만 발췌한 것입니다. 전문은 관리부에 문의하세요.</div>
  </div>
</div></div>
`;
  var tpl = document.createElement('template');
  tpl.innerHTML = HTML.split('{{S9A_BASE}}').join(BASE);
  put(tpl.content);
})();

/* ───────── 원본 스크립트 (그대로) ───────── */
/* PIT STOP — 접속 설정 */
window.PITSTOP = {
  url:   "https://sdzcpjogqvhqkrbvzoxx.supabase.co",
  key:   "sb_publishable_LyJzLPc51UEWHtPtLJqqIg_ugA1D_78",
  admin: "/pit_stop_admin/",      // 관리자 페이지 주소
  home:  "/pit_stop/"             // 직원 신청 페이지 주소
};

/* ============================================================
   PIT STOP — 공용 로직 (사용자 · 관리자 페이지 공통)
   ============================================================ */
(function (w) {
  "use strict";

  var CFG = w.PITSTOP || {};
  var DOW = ["일", "월", "화", "수", "목", "금", "토"];
  var S = { employees: [], requests: [], holidays: {}, basis: "join", workdays: "1,2,3,4,5", today: "" };

  /* ---------- Supabase RPC ------------------------------- */
  function rpc(fn, args) {
    if (!CFG.url || !CFG.key)
      return Promise.reject(new Error("config.js 에 Supabase 주소와 anon 키를 입력하세요."));
    var hd = { "Content-Type": "application/json", "apikey": CFG.key };
    // 구형 anon 키(JWT)는 Bearer 도 함께 보내고,
    // 신형 sb_publishable_ 키는 apikey 헤더만 사용합니다.
    if (/^eyJ/.test(CFG.key)) hd["Authorization"] = "Bearer " + CFG.key;
    return fetch(CFG.url.replace(/\/+$/, "") + "/rest/v1/rpc/" + fn, {
      method: "POST", headers: hd, body: JSON.stringify(args || {})
    }).then(function (r) {
      return r.text().then(function (t) {
        var j = null; try { j = t ? JSON.parse(t) : null; } catch (e) { j = t; }
        if (!r.ok) {
          var m = (j && (j.message || j.hint || j.details)) || ("서버 오류 (" + r.status + ")");
          throw new Error(String(m).replace(/^.*?:\s*/, "").trim() || m);
        }
        return j;
      });
    }, function () { throw new Error("네트워크에 연결할 수 없습니다."); });
  }

  function loadState() {
    return rpc("ps_state", {}).then(function (j) {
      if (!j) throw new Error("데이터를 불러올 수 없습니다.");
      S.employees = j.employees || []; S.requests = j.requests || [];
      S.holidays = j.holidays || {}; S.basis = j.basis || "join";
      S.workdays = j.workdays || "1,2,3,4,5"; S.today = j.today;
      return S;
    });
  }

  /* ---------- 날짜 ---------------------------------------- */
  function iso(d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function parse(s) { var p = String(s).split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function today() { return S.today ? parse(S.today) : (function () { var t = new Date(); return new Date(t.getFullYear(), t.getMonth(), t.getDate()); })(); }
  function holiday(s) { return S.holidays[s] || null; }
  function offDow(w) { return S.workdays.split(",").indexOf(String(w)) < 0; }   // 휴무 요일 여부
  function isWorkday(s) { return !offDow(parse(s).getDay()) && !holiday(s); }
  function fmt(s) { return String(s).replace(/-/g, "."); }
  function num(n) { return (Math.round(n * 10) / 10).toString(); }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }

  /* ---------- 근속 · 연차 산정 (규정 제5조·제6조) ---------- */
  function tenure(joinISO, ref) {
    var j = parse(joinISO);
    var m = (ref.getFullYear() - j.getFullYear()) * 12 + (ref.getMonth() - j.getMonth());
    if (ref.getDate() < j.getDate()) m--;
    if (m < 0) m = 0;
    return { months: m, years: Math.floor(m / 12), rem: m % 12 };
  }
  function tenureText(joinISO, ref) {
    var t = tenure(joinISO, ref);
    return t.years > 0 ? t.years + "년 " + t.rem + "개월" : t.months + "개월";
  }
  function entitlement(joinISO, ref) {
    var j = parse(joinISO), t = tenure(joinISO, ref);
    if (S.basis === "fiscal") {
      // 근속 1년 미만(신입) → 1개월 개근 1일. 회계연도 초기화 대상이 아님
      if (t.months < 12) return Math.min(t.months, 11);
      var y = ref.getFullYear(), ys = new Date(y, 0, 1);
      // 작년 입사 → 올해 1월 1일에 15일 × (작년 재직일수 / 365) 비례 부여
      if (j > new Date(y - 1, 0, 1) && j < ys) {
        var days = Math.round((ys - j) / 86400000);
        return Math.ceil(15 * days / 365 * 2) / 2;
      }
    }
    if (t.years < 1) return Math.min(t.months, 11);   // 1개월 개근 1일, 최대 11일
    if (t.years <= 2) return 15;
    return Math.min(15 + Math.floor((t.years - 1) / 2), 25);  // 3년차부터 2년마다 +1, 상한 25
  }
  function period(joinISO, ref) {
    if (S.basis === "fiscal") {
      var j0 = parse(joinISO);
      // 근속 1년 미만(신입)은 입사일 기준 유지 — 월 단위 연차는 입사일부터 1년간 유효
      if (tenure(joinISO, ref).months < 12) {
        return { start: j0,
                 end: addDays(new Date(j0.getFullYear() + 1, j0.getMonth(), j0.getDate()), -1) };
      }
      var y = ref.getFullYear(), s0 = new Date(y, 0, 1);
      if (j0 > s0) s0 = j0;
      return { start: s0, end: new Date(y, 11, 31) };
    }
    var j = parse(joinISO), st = new Date(ref.getFullYear(), j.getMonth(), j.getDate());
    if (st > ref) st = new Date(ref.getFullYear() - 1, j.getMonth(), j.getDate());
    if (st < j) st = j;
    return { start: st, end: addDays(new Date(st.getFullYear() + 1, st.getMonth(), st.getDate()), -1) };
  }

  /* ---------- 집계 ---------------------------------------- */
  function reqsFor(empId, per) {
    var a = iso(per.start), b = iso(per.end);
    return S.requests.filter(function (r) { return r.empId === empId && r.date >= a && r.date <= b; })
      .sort(function (x, y) { return x.date < y.date ? 1 : -1; });
  }
  function cost(r) { return r.type === "full" ? 1 : 0.5; }
  function sum(list, status) {
    return list.reduce(function (s, r) { return s + (!status || r.status === status ? cost(r) : 0); }, 0);
  }
  function summary(emp) {
    var ref = today(), per = period(emp.joinDate, ref), list = reqsFor(emp.id, per);
    var total = entitlement(emp.joinDate, ref);
    var logged = sum(list, "approved"), pending = sum(list, "pending");
    var carry = Number(emp.carry || 0);          // 도입 전 사용분 (날짜 미상)
    var approved = logged + carry;
    return {
      per: per, list: list, total: total, logged: logged, carry: carry,
      approved: approved, pending: pending,
      left: Math.max(0, total - approved - pending),
      over: (total - approved - pending) < 0, ref: ref
    };
  }

  /* ---------- 같은 시간대 겹침 판정 ------------------------- */
  // 종일은 무엇과도 겹치고, 오전은 오전끼리, 오후는 오후끼리만 겹칩니다.
  function clash(t1, t2) { return t1 === "full" || t2 === "full" || t1 === t2; }

  // 그날 같은 직무끼리 겹치는 조합이 있으면 그 직무 목록을 돌려줍니다.
  function clashRoles(list, roleOf) {
    var byRole = {}, out = [];
    list.forEach(function (r) {
      var ro = roleOf(r.empId) || "미지정";
      (byRole[ro] = byRole[ro] || []).push(r);
    });
    Object.keys(byRole).forEach(function (ro) {
      var v = byRole[ro];
      for (var a = 0; a < v.length; a++)
        for (var b = a + 1; b < v.length; b++)
          if (clash(v[a].type, v[b].type)) { out.push(ro); return; }
    });
    return out;
  }

  /* ---------- 연속 사용 일수 (규정 제10조) ------------------ */
  function runLength(a, z, taken, per) {
    var back = 0, fwd = 0, g = 0, d = addDays(parse(a), -1);
    while (g++ < 80 && d >= per.start) {
      var s = iso(d);
      if (!isWorkday(s)) { d = addDays(d, -1); continue; }
      if (taken[s]) { back++; d = addDays(d, -1); } else break;
    }
    g = 0; d = addDays(parse(z), 1);
    while (g++ < 80 && d <= per.end) {
      var s2 = iso(d);
      if (!isWorkday(s2)) { d = addDays(d, 1); continue; }
      if (taken[s2]) { fwd++; d = addDays(d, 1); } else break;
    }
    return back + fwd;
  }

  /* ---------- 달력 ---------------------------------------- */
  /* opts: { marks:{date:{type,status,tag}}, picks:[date], tappable:bool } */
  function calendar(per, opts) {
    opts = opts || {};
    var marks = opts.marks || {}, picks = {}, out = [], prevYear = null;
    (opts.picks || []).forEach(function (d, i) { picks[d] = (i === 0); });
    var tISO = iso(today());
    var cur = new Date(per.start.getFullYear(), per.start.getMonth(), 1);
    var last = new Date(per.end.getFullYear(), per.end.getMonth(), 1);

    while (cur <= last) {
      var y = cur.getFullYear(), m = cur.getMonth();
      var dim = new Date(y, m + 1, 0).getDate(), lead = new Date(y, m, 1).getDay();
      var cells = "", monthUsed = 0;

      for (var v = 0; v < lead; v++) cells += '<i class="dy void"></i>';
      for (var d = 1; d <= dim; d++) {
        var day = new Date(y, m, d), s = iso(day), w = day.getDay();
        var cls = "dy", hol = holiday(s), tip = s + " (" + DOW[w] + ")";
        var inPer = (day >= per.start && day <= per.end), mk = marks[s];

        if (!inPer) { cls += " out"; tip += " · 사용기간 밖"; }
        else if (picks[s] !== undefined) { cls += " pick" + (picks[s] ? " head" : ""); tip += " · 선택 중"; }
        else if (mk) {
          if (mk.type === "full") cls += " full"; else cls += " half " + mk.type;
          if (mk.status === "pending") cls += " wait";
          tip += " · " + ({ full: "종일", am: "오전 반차", pm: "오후 반차" }[mk.type]) +
                 " · " + ({ pending: "승인 대기", approved: "승인", rejected: "반려" }[mk.status] || "");
        }
        else if (hol) { cls += " hol"; tip += " · " + hol; }
        else if (offDow(w)) { cls += (w === 0 ? " sun" : w === 6 ? " sat" : " restday"); tip += " · 휴무"; }

        if (mk && mk.status !== "rejected") monthUsed += (mk.type === "full" ? 1 : 0.5);
        if (s === tISO) { cls += " today"; tip += " · 오늘"; }
        if (inPer && opts.tappable) { cls += " tap"; tip += " — 클릭해 시작일 지정"; }
        cells += '<i class="' + cls + '"' + (inPer && opts.tappable ? ' data-d="' + s + '"' : '') + ' title="' + tip + '">' + d + '</i>';
      }

      var showYear = (prevYear === null || y !== prevYear);
      out.push('<div class="mo"><div class="mo-h">' +
        (showYear ? '<span class="yr">' + y + '</span>' : '') +
        '<b>' + (m + 1) + '월</b>' +
        (monthUsed ? '<span class="cnt">' + num(monthUsed) + '일</span>' : '') +
        '</div><div class="wk">' +
        DOW.map(function (n, i) {
          return '<span class="wd' + (offDow(i) ? (i === 0 ? ' sun' : i === 6 ? ' sat' : ' off') : '') + '">' + n + '</span>';
        }).join("") + cells + '</div></div>');
      prevYear = y; cur = new Date(y, m + 1, 1);
    }
    return '<div class="months">' + out.join("") + '</div>';
  }

  function legend(extra) {
    return '<div class="legend">' +
      '<span><i class="sw" style="background:var(--brand);color:#fff">9</i>종일 연차</span>' +
      '<span><i class="sw am" style="background:var(--gold-tint);color:#6B4A11">9</i>오전 반차</span>' +
      '<span><i class="sw pm" style="background:var(--gold-tint);color:#6B4A11">9</i>오후 반차</span>' +
      '<span><i class="sw wait" style="background:var(--brand);color:#fff">9</i>승인 대기</span>' +
      '<span><i class="sw" style="background:#FAEEEC;color:#B0524A">9</i>공휴일</span>' +
      '<span><i class="sw" style="color:#B0524A">일</i>' +
        (offDow(6) ? '<i class="sw" style="color:#4A6C9E;margin-left:-9px">토</i>' : '') + '휴무일</span>' +
      (extra || '') + '</div>';
  }

  function statusTag(r) {
    var m = { pending: ["wait", "승인 대기"], approved: ["okk", "승인"], rejected: ["no", "반려"] };
    var v = m[r.status] || m.pending;
    return '<span class="tag ' + v[0] + '">' + v[1] + '</span>';
  }

  w.PS = {
    S: S, DOW: DOW, rpc: rpc, loadState: loadState,
    iso: iso, parse: parse, addDays: addDays, today: today, fmt: fmt, num: num, esc: esc,
    holiday: holiday, isWorkday: isWorkday, offDow: offDow,
    clash: clash, clashRoles: clashRoles,
    tenure: tenure, tenureText: tenureText, entitlement: entitlement, period: period,
    reqsFor: reqsFor, cost: cost, sum: sum, summary: summary, runLength: runLength,
    calendar: calendar, legend: legend, statusTag: statusTag
  };
})(window);

/* ============================================================
   PIT STOP — 사용자 페이지
   ============================================================ */
(function () {
  "use strict";
  var P = window.PS, app = document.getElementById("app");
  var me = sessionStorage.getItem("ps_emp") || "";
  var draft = { type: "full", start: "", days: 1, reason: "" };
  var view = "mine";
  var busy = false, flash = "";

  /* ---------- 넓은 폭 전환 ------------------------------- */
  function setWide(on) {
    ["hdr-wrap", "app-wrap"].forEach(function (c) {
      var el = document.querySelector("." + c);
      if (el) el.classList.toggle("w2", !!on);
    });
  }

  /* ---------- 메인 (본인 선택 + 전체 일정) ----------------- */
  function renderLogin() {
    document.getElementById("btnOut").hidden = true;
    document.getElementById("vtabs").hidden = true;
    setWide(true);

    if (!P.S.employees.length) {
      app.innerHTML = '<div class="card"><div class="empty"><img src="' + window.S9A_BASE + 'assets/pitstop-icon.png" alt="">' +
        '<b>등록된 직원이 없습니다</b>관리자 페이지에서 직원을 먼저 등록해 주세요.</div></div>';
      return;
    }

    app.innerHTML =
      '<div class="card"><div class="card-h"><h2>연차 신청</h2>' +
        '<span class="sub">본인을 고르면 신청 화면으로 들어갑니다</span></div>' +
        '<div class="card-b"><div class="pickbar">' +
          '<div class="field"><label for="who">성함</label><select class="in" id="who">' +
            P.S.employees.map(function (e) { return '<option value="' + e.id + '">' + P.esc(e.name) + '</option>'; }).join("") +
          '</select></div>' +
          '<button class="btn" id="go">시작하기</button>' +
        '</div></div>' +
      '</div>' + teamBody("");

    document.getElementById("go").onclick = function () {
      me = document.getElementById("who").value;
      sessionStorage.setItem("ps_emp", me);
      view = "mine";
      render();
    };
  }

  /* ---------- 본 화면 -------------------------------------- */
  function render() {
    var emp = P.S.employees.filter(function (e) { return e.id === me; })[0];
    if (!emp) { me = ""; sessionStorage.removeItem("ps_emp"); renderLogin(); return; }

    document.getElementById("btnOut").hidden = false;
    var vt = document.getElementById("vtabs");
    vt.hidden = false;
    vt.querySelectorAll("[data-v]").forEach(function (b) {
      b.setAttribute("aria-selected", b.dataset.v === view);
    });
    if (view === "team") { team(); return; }
    setWide(false);

    var s = P.summary(emp), res = collect(emp, s);

    var marks = {};
    s.list.forEach(function (r) { if (r.status !== "rejected") marks[r.date] = r; });

    var chips = "";
    for (var n = 1; n <= 2; n++)
      chips += '<button class="dur" data-dur="' + n + '" aria-pressed="' + (draft.days === n) + '">' + n + '일</button>';

    var hint;
    if (!draft.start) hint = '<div class="hint"><span>아래 달력에서 <b>시작일</b>을 클릭하세요.</span></div>';
    else {
      var sd = P.parse(draft.start);
      hint = '<div class="hint"><span><b>' + P.fmt(draft.start) + ' (' + P.DOW[sd.getDay()] + ')</b> 시작' +
        (draft.type === "full" ? ' · ' + draft.days + '일' : '') +
        '</span><button id="clr">선택 해제</button></div>';
    }

    var perTxt = P.fmt(P.iso(s.per.start)) + " – " + P.fmt(P.iso(s.per.end));

    app.innerHTML =
      '<div class="card">' +
        '<div class="who"><div style="flex:1">' +
          '<div class="who-name">' + P.esc(emp.name) + '</div>' +
          '<div class="who-meta">' + P.fmt(emp.joinDate) + ' 입사 · 근속 <b>' + P.tenureText(emp.joinDate, s.ref) + '</b>' +
            (emp.role ? ' · ' + P.esc(emp.role) : '') + '</div>' +
          '<div class="who-meta dim">사용기간 ' + perTxt +
            (s.carry ? ' · 도입 전 사용 ' + P.num(s.carry) + '일 포함' : '') + '</div>' +
        '</div></div>' +
        '<div class="stats s4">' +
          '<div class="stat"><div class="n">' + P.num(s.total) + '<small>일</small></div><div class="l">발생 연차</div></div>' +
          '<div class="stat"><div class="n used">' + P.num(s.approved) + '<small>일</small></div><div class="l">승인 사용</div></div>' +
          '<div class="stat"><div class="n wait">' + P.num(s.pending) + '<small>일</small></div><div class="l">승인 대기</div></div>' +
          '<div class="stat"><div class="n left">' + P.num(s.left) + '<small>일</small></div><div class="l">잔여</div></div>' +
        '</div>' +
      '</div>' +

      (flash ? '<div class="card"><div class="card-b" style="padding-bottom:6px">' + flash + '</div></div>' : '') +

      '<div class="card"><div class="card-h"><h2>연차 신청</h2><span class="sub">' + perTxt + '</span></div>' +
        '<div class="card-b" style="padding-bottom:0">' +
          '<div class="field"><label>구분</label><div class="seg" id="typeSeg">' +
            '<button data-type="full" aria-pressed="' + (draft.type === "full") + '">종일</button>' +
            '<button data-type="am" aria-pressed="' + (draft.type === "am") + '">오전 반차 09–13</button>' +
            '<button data-type="pm" aria-pressed="' + (draft.type === "pm") + '">오후 반차 14–18</button>' +
          '</div></div>' +
          (draft.type === "full"
            ? '<div class="field"><label>기간 <i>연차는 최대 2일 연속 · 휴무일과 공휴일은 건너뜁니다</i></label>' +
              '<div class="durs" id="durRow">' + chips + '</div></div>' : '') +
          hint +
        '</div>' +
        '<div class="ledger">' + P.calendar(s.per, { marks: marks, picks: res.days || [], tappable: true }) +
          P.legend('<span><i class="sw" style="background:var(--tint);color:var(--brand-deep);box-shadow:0 0 0 1.5px var(--brand)">9</i>선택 중</span>') +
        '</div>' +
        '<div class="card-b" style="padding-top:4px">' +
          '<div class="field"><label for="rsn">사유 <i>선택 · 관리자에게 함께 전달됩니다</i></label>' +
            '<input class="in" id="rsn" maxlength="60" placeholder="예: 가족 행사" value="' + P.esc(draft.reason) + '"></div>' +
          previewHTML(res) +
          '<button class="btn" id="go"' + (res.empty || res.errs.length || busy ? ' disabled' : '') + '>' +
            (busy ? '신청 중…' : '연차 신청') + '</button>' +
          '<div class="rules"><span class="rh">특이사항</span><ul>' +
            '<li>연차는 <em>최대 2일 연속</em> 사용을 원칙으로 합니다.</li>' +
            '<li>연속 <em>3일 이상</em>은 부서장 <em>사전 협의를 권장</em>합니다. 협의를 거쳤다면 그대로 신청하세요.</li>' +
            '<li>반차는 <em>0.5일</em> 차감되며, 휴무일과 공휴일은 차감되지 않습니다. ' +
              '병원 · 관공서 · 은행처럼 <em>반나절이면 끝나는 일</em>은 반차를 써 주세요. ' +
              '종일 연차로 처리하면 그만큼 쓸 수 있는 날이 줄어듭니다.</li>' +
            '<li><em>같은 직무 2명</em>이 같은 날 쉬는 것은 원칙적으로 불가합니다. ' +
              '업무보조 1명과 현장정비사 1명이 같은 날 쉬는 것은 괜찮습니다.</li>' +
            '<li><em>월요일</em>은 주말 입고가 몰립니다. 화~목요일을 먼저 검토해 주세요.</li>' +
            '<li>사전 신청은 <em>7일 전</em>이 원칙입니다. 질병 · 경조사 등 긴급 사유는 사후 신청할 수 있습니다.</li>' +
            '<li>신청 후 <em>3영업일</em> 안에 처리되지 않으면 자동 승인됩니다.</li>' +
          '</ul>' +
          '<button class="reglink" id="regOpen">S9 연차 및 휴무 관리 규정<i>→</i></button>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="card"><div class="card-h"><h2>신청 내역</h2><span class="sub">' + s.list.length + '건</span></div>' +
        (s.list.length ? s.list.map(itemHTML).join("")
          : '<div class="empty"><b>아직 신청한 연차가 없습니다</b>달력에서 날짜를 고르고 신청하세요.</div>') +
      '</div>';

    flash = "";
    bind(emp, s, res);
  }


  /* ---------- 전체 일정 ------------------------------------ */
  function team() {
    setWide(true);
    app.innerHTML = teamBody(me);
    bindTabs();
  }

  /* meId: 본인 일정을 검은 테두리로 표시할 직원 id (없으면 "") */
  function teamBody(meId) {
    var ref = P.today();
    var names = {}, roles = {};
    P.S.employees.forEach(function (e) { names[e.id] = e.name; roles[e.id] = e.role || "미지정"; });
    var roleOf = function (id) { return roles[id]; };

    var byDate = {};
    P.S.requests.forEach(function (r) {
      if (r.status === "rejected") return;
      (byDate[r.date] = byDate[r.date] || []).push(r);
    });
    Object.keys(byDate).forEach(function (d) {
      byDate[d].sort(function (x, y) {
        var p = (names[x.empId] || ""), q = (names[y.empId] || "");
        return p < q ? -1 : p > q ? 1 : 0;
      });
    });

    var ms = [-1, 0, 1].map(function (k) {
      return new Date(ref.getFullYear(), ref.getMonth() + k, 1);
    });
    var labels = ["저번 달", "이번 달", "다음 달"];

    var tISO = P.iso(ref);
    var offToday = (byDate[tISO] || []).map(function (r) {
      return (names[r.empId] || "?") +
        (r.type === "am" ? " 오전" : r.type === "pm" ? " 오후" : "");
    });

    /* 앞으로 2명 이상 겹치는 날 */
    var endISO = P.iso(new Date(ms[2].getFullYear(), ms[2].getMonth() + 1, 0));
    var busy = 0;
    Object.keys(byDate).forEach(function (d) {
      if (d >= tISO && d <= endISO && P.clashRoles(byDate[d], roleOf).length) busy++;
    });

    return '<div class="card">' +
        '<div class="who" style="padding-bottom:4px"><div style="flex:1">' +
          '<div class="who-name">전체 일정</div>' +
          '<div class="who-meta">직원 ' + P.S.employees.length + '명 · ' +
            (ms[0].getMonth() + 1) + '월 – ' + (ms[2].getMonth() + 1) + '월 휴무 현황</div>' +
        '</div></div>' +
        '<div class="tsum">' +
          '<div class="tsi"><div class="n' + (offToday.length ? ' gold' : '') + '">' +
            offToday.length + '<small>명</small></div><div class="l">오늘 휴무</div>' +
            (offToday.length ? '<div class="who2">' + P.esc(offToday.join(", ")) + '</div>' : '') +
          '</div>' +
          ms.map(function (m, i) {
            return '<div class="tsi"><div class="n">' + P.num(monthUsed(byDate, m)) +
              '<small>일</small></div><div class="l">' + labels[i] + ' ' +
              (i === 2 ? '예정' : '사용') + '</div></div>';
          }).join("") +
        '</div>' +
      '</div>' +

      (busy ? '<div class="card"><div class="card-b" style="padding-bottom:6px">' +
        '<div class="note err"><span class="k">!</span><span>오늘 이후로 <b>같은 직무 2명</b>이 함께 쉬는 날이 ' +
        '<b>' + busy + '일</b> 있습니다. 달력에서 <b>빨간 테두리</b>로 표시됩니다. ' +
        '원칙적으로 불가하니 해당 날짜는 조정해 주세요.</span></div></div></div>' : '') +

      '<div class="card">' +
        '<div class="tmonths">' +
          ms.map(function (m, i) { return teamMonth(m, byDate, names, meId, labels[i], roleOf); }).join("") +
        '</div>' +
        '<div class="tlegend">' +
          '<span><i class="tsw"></i>종일</span>' +
          '<span><i class="tsw am"></i>오전 반차</span>' +
          '<span><i class="tsw pm"></i>오후 반차</span>' +
          '<span><i class="tsw wait"></i>승인 대기</span>' +
          '<span><i class="tsw clash"></i>같은 직무 겹침</span>' +
          '<span><i class="tsw busy"></i>2명 이상 (직무 다름)</span>' +
          '<span><i class="tsw hol"></i>공휴일</span>' +
        '</div>' +
      '</div>';
  }

  function monthUsed(byDate, m) {
    var pre = P.iso(m).slice(0, 7), n = 0;
    Object.keys(byDate).forEach(function (d) {
      if (d.slice(0, 7) !== pre) return;
      byDate[d].forEach(function (r) { n += (r.type === "full" ? 1 : 0.5); });
    });
    return n;
  }

  function teamMonth(m, byDate, names, meId, label, roleOf) {
    var y = m.getFullYear(), mo = m.getMonth();
    var dim = new Date(y, mo + 1, 0).getDate(), lead = new Date(y, mo, 1).getDay();
    var tISO = P.iso(P.today()), cells = "";

    for (var v = 0; v < lead; v++) cells += '<i class="tc void"></i>';
    for (var d = 1; d <= dim; d++) {
      var day = new Date(y, mo, d), s = P.iso(day), w = day.getDay();
      var hol = P.holiday(s), list = byDate[s] || [];
      var cls = "tc";

      if (hol) cls += " hol";
      else if (P.offDow(w)) cls += (w === 0 ? " sun" : w === 6 ? " sat" : " rest");
      var cr = list.length >= 2 ? P.clashRoles(list, roleOf) : [];
      if (cr.length) cls += " clash";
      else if (list.length >= 2) cls += " busy";
      if (s === tISO) cls += " today";

      var chips = "";
      list.slice(0, 3).forEach(function (r) {
        var c = "tchip" + (r.type === "full" ? "" : " " + r.type) +
                (r.status === "pending" ? " wait" : "") +
                (meId && r.empId === meId ? " mine" : "");
        var lbl = { full: "종일", am: "오전 반차", pm: "오후 반차" }[r.type];
        var stt = { pending: "승인 대기", approved: "승인", rejected: "반려" }[r.status] || "";
        chips += '<span class="' + c + '" title="' + P.esc(names[r.empId] || "?") +
          ' · ' + lbl + ' · ' + stt + '">' + P.esc(names[r.empId] || "?") + '</span>';
      });
      if (list.length > 3) chips += '<span class="tmore">+' + (list.length - 3) + '</span>';

      var tip = s + " (" + P.DOW[w] + ")" + (hol ? " · " + hol : "") +
        (cr.length ? " · 같은 직무 겹침: " + cr.join(", ") : "");
      cells += '<div class="' + cls + '" title="' + tip + '">' +
        '<span class="dn">' + d + '</span>' + chips + '</div>';
    }

    return '<div class="tm"><div class="tm-h">' +
      '<span class="yr">' + y + '</span><b>' + (mo + 1) + '월</b>' +
      '<span class="cnt">' + (label ? label + ' · ' : '') +
        '휴무 <b>' + P.num(monthUsed(byDate, m)) + '일</b></span>' +
      '</div><div class="tg">' +
      P.DOW.map(function (n, i) {
        return '<span class="tw' + (i === 0 ? ' sun' : i === 6 ? ' sat' : P.offDow(i) ? ' off' : '') +
          '">' + n + '</span>';
      }).join("") + cells + '</div></div>';
  }

  function bindTabs() {
    document.getElementById("vtabs").querySelectorAll("[data-v]").forEach(function (b) {
      b.onclick = function () { view = b.dataset.v; render(); };
    });
  }

  function itemHTML(r) {
    var d = P.parse(r.date), lbl = { full: "종일", am: "오전 반차", pm: "오후 반차" }[r.type];
    return '<div class="item"><span class="d">' + P.fmt(r.date.slice(2)) + '</span>' +
      '<span class="dow">' + P.DOW[d.getDay()] + '</span>' +
      '<span class="tag ' + (r.type === "full" ? "full" : "half") + '">' + lbl + '</span>' +
      (r.tag === "summer" ? '<span class="tag sum">여름휴가</span>' : '') +
      P.statusTag(r) +
      '<span class="amt">−' + (r.type === "full" ? "1.0" : "0.5") + '일</span>' +
      (r.status === "pending" ? '<button class="del" data-del="' + r.id + '">취소</button>' : '<span class="del" style="opacity:.35">—</span>') +
      (r.memo ? '<div class="memo">' + P.esc(r.approver || "관리자") + ' · ' + P.esc(r.memo) + '</div>' : '') +
      '</div>';
  }

  /* ---------- 신청 계산 ----------------------------------- */
  function collect(emp, s) {
    if (!draft.start) return { empty: true, days: [], errs: [], warns: [] };
    var taken = {};
    s.list.forEach(function (r) { if (r.status !== "rejected") taken[r.date] = r.type; });

    var want = (draft.type !== "full") ? 1 : draft.days;
    var errs = [], warns = [], days = [], cur = P.parse(draft.start), g = 0;

    while (days.length < want && g++ < 400) {
      var d = P.iso(cur);
      if (cur > s.per.end) { errs.push("사용기간(" + P.fmt(P.iso(s.per.end)) + ")을 넘어갑니다. 기간을 줄이세요."); break; }
      if (P.isWorkday(d)) {
        if (taken[d] && (draft.type === "full" || taken[d] === "full" || taken[d] === draft.type))
          errs.push(P.fmt(d) + "은 이미 신청되어 있습니다.");
        else days.push(d);
      }
      cur = P.addDays(cur, 1);
    }

    var c = days.length * (draft.type === "full" ? 1 : 0.5);
    if (c > s.left) errs.push("잔여 연차가 부족합니다. 필요 " + P.num(c) + "일 · 잔여 " + P.num(s.left) + "일.");

    if (days.length && !errs.length) {
      var lead = Math.round((P.parse(days[0]) - P.today()) / 86400000);
      var run = days.length + P.runLength(days[0], days[days.length - 1], taken, s.per);
      if (run >= 3) warns.push({ k: "§10", t: (run > days.length ? "기존 연차와 이어져 " : "") +
        "연속 <b>" + run + "일</b>이 됩니다. 3일 이상은 <b>부서장 사전 협의</b>를 권장합니다. 신청은 그대로 접수됩니다." });
      if (lead < 0) warns.push({ k: "§9", t: "지난 날짜입니다. 질병 · 경조사 등 <b>사후 신청</b>으로 처리됩니다." });
      else if (lead < 7) warns.push({ k: "§9", t: "사전 신청 원칙은 <b>7일 전</b>입니다. 긴급 사유에 해당하면 그대로 신청하세요." });

      // 월요일 안내
      var mon = days.filter(function (d) { return P.parse(d).getDay() === 1; });
      if (mon.length) warns.push({ k: "월", t: "<b>월요일</b>은 주말 동안 쌓인 입고가 몰리는 날입니다. " +
        "화~목요일로 옮길 수 있는지 한 번만 검토해 주세요. 그대로 신청하셔도 됩니다." });

      // 같은 직무 겹침
      var roleOf = {}, myRole = emp.role || "미지정";
      P.S.employees.forEach(function (e) { roleOf[e.id] = e.role || "미지정"; });
      var hits = [];
      days.forEach(function (d) {
        var same = P.S.requests.filter(function (r) {
          return r.date === d && r.status !== "rejected" && r.empId !== emp.id &&
                 (roleOf[r.empId] || "미지정") === myRole && P.clash(r.type, draft.type);
        });
        if (same.length) hits.push({ d: d, who: same.map(function (r) {
          var n = (P.S.employees.filter(function (e) { return e.id === r.empId; })[0] || {}).name;
          return n || "?"; }) });
      });
      if (hits.length) warns.push({ k: "겹침", cls: "err", t:
        "같은 직무(<b>" + P.esc(myRole) + "</b>)에 이미 휴무가 있습니다 — " +
        hits.map(function (x) { return P.fmt(x.d) + " " + P.esc(x.who.join(", ")); }).join(" · ") +
        ". <b>같은 직무 2명이 같은 날 쉬는 것은 원칙적으로 불가</b>합니다. " +
        "부서장과 협의한 뒤 신청하시고, 협의 없이 신청하면 반려될 수 있습니다." });
    }
    return { days: days, cost: c, left: s.left, errs: errs, warns: warns, empty: false };
  }

  function previewHTML(r) {
    if (r.empty) return "";
    var h = "";
    r.errs.slice(0, 3).forEach(function (m) { h += '<div class="note err"><span class="k">!</span><span>' + m + '</span></div>'; });
    if (!r.errs.length && r.days.length) {
      var a = P.fmt(r.days[0]), z = P.fmt(r.days[r.days.length - 1]);
      h += '<div class="note ok"><span class="k">=</span><span>' + (r.days.length > 1 ? a + ' – ' + z : a) +
        ' · 소정근로일 <b>' + r.days.length + '일</b> · 차감 <b>' + P.num(r.cost) +
        '일</b> · 신청 후 잔여 <b>' + P.num(r.left - r.cost) + '일</b></span></div>';
      r.warns.forEach(function (w) {
        h += '<div class="note ' + (w.cls || "warn") + '"><span class="k">' + w.k + '</span><span>' + w.t + '</span></div>'; });
    }
    return h;
  }

  /* ---------- 이벤트 -------------------------------------- */
  function bind(emp, s, res) {
    bindTabs();
    var seg = document.getElementById("typeSeg");
    if (seg) seg.onclick = function (e) {
      var b = e.target.closest("button[data-type]"); if (!b) return;
      draft.type = b.dataset.type;
      if (draft.type !== "full") draft.days = 1;
      render();
    };
    var dur = document.getElementById("durRow");
    if (dur) dur.onclick = function (e) {
      var b = e.target.closest("button[data-dur]"); if (!b) return;
      draft.days = +b.dataset.dur; render();
    };
    var clr = document.getElementById("clr");
    if (clr) clr.onclick = function () { draft.start = ""; render(); };

    document.querySelectorAll(".dy[data-d]").forEach(function (c) {
      c.onclick = function () {
        var v = c.dataset.d;
        if (draft.start === v) { draft.start = ""; render(); return; }
        var d = P.parse(v), g = 0;
        while (!P.isWorkday(P.iso(d)) && g++ < 40) d = P.addDays(d, 1);
        draft.start = P.iso(d); render();
      };
    });

    var rb = document.getElementById("regOpen");
    if (rb) rb.onclick = function () { document.getElementById("regDoc").hidden = false; };

    var rsn = document.getElementById("rsn");
    if (rsn) rsn.oninput = function () { draft.reason = this.value; };

    var go = document.getElementById("go");
    if (go) go.onclick = function () {
      if (busy || res.empty || res.errs.length) return;
      busy = true; render();
      P.rpc("ps_apply", { p_emp: me, p_dates: res.days,
                          p_type: draft.type, p_tag: "", p_reason: draft.reason })
        .then(function (n) {
          flash = '<div class="note ok"><span class="k">✓</span><span><b>' + n +
            '일</b> 신청되었습니다. 관리자 승인을 기다리는 중입니다.</span></div>';
          draft.start = ""; draft.days = 1; draft.reason = "";
        })
        .catch(function (e) { flash = '<div class="note err"><span class="k">!</span><span>' + P.esc(e.message) + '</span></div>'; })
        .then(function () { busy = false; return P.loadState(); })
        .then(render);
    };

    document.querySelectorAll("[data-del]").forEach(function (b) {
      b.onclick = function () {
        if (!confirm("이 신청을 취소하시겠습니까?")) return;
        P.rpc("ps_cancel", { p_emp: me, p_id: b.dataset.del })
          .catch(function (e) { flash = '<div class="note err"><span class="k">!</span><span>' + P.esc(e.message) + '</span></div>'; })
          .then(function () { return P.loadState(); }).then(render);
      };
    });
  }

  document.getElementById("btnOut").onclick = function () {
    sessionStorage.removeItem("ps_emp"); me = ""; renderLogin();
  };

  P.loadState().then(function () { me ? render() : renderLogin(); })
    .catch(function (e) {
      app.innerHTML = '<div class="card"><div class="empty"><b>연결할 수 없습니다</b>' + P.esc(e.message) + '</div></div>';
    });

  var _l = document.getElementById("admLink");
  if (_l) _l.href = (window.PITSTOP && window.PITSTOP.admin) || "/pit_stop_admin/";
})();

(function () {
  var ov = document.getElementById("regDoc");
  if (!ov) return;
  function close() { ov.hidden = true; }
  document.getElementById("regClose").onclick = close;
  ov.onclick = function (e) { if (e.target === ov) close(); };
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
})();

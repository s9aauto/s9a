/* S9 피트스톱 연차 관리자 — 실제 화면 (원본 pit_stop_admin.html · 옮김 2026-12-15)
   아임웹 /pit_stop_admin 위젯에는 아래 세 줄만 둡니다. 부르는 쪽은 로더 pit_stop_admin.js 입니다.
     <div id="s9-pit_stop_admin" data-cfg='{"pitstopAdminPw":"(값)"}'></div>
     <script>window.S9_CFG=Object.assign(window.S9_CFG||{},{pitstopAdminPw:"(값)"});</script>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/pit_stop_admin.js"></script>
   · 키·비밀번호는 이 저장소에 없습니다. 아임웹 설정 줄에서만 읽습니다: pitstopAdminPw
   · 고칠 때는 이 파일(pit_stop_admin.app.js)을 고칩니다. 로더는 건드리지 않습니다.
   수정 후: git push → 5분쯤 뒤 https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/pit_stop_admin.app.js */
(function () {
  'use strict';
  var NAME = "pit_stop_admin";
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
.wrap{max-width:900px;margin:0 auto;padding:0 20px}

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
  .months{grid-template-columns:repeat(2,1fr);gap:18px 12px}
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
.emp .rl{font-size:12px;font-weight:500;color:var(--brand-deep);background:var(--tint);padding:3px 8px;border-radius:2px;flex:none;letter-spacing:-.02em}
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


/* ══ 관리자 법령 탭 ═══════════════════════════════════ */
.law{border-bottom:1px solid var(--rule2)}
.law:last-child{border-bottom:none}
.law-h{width:100%;display:flex;align-items:baseline;gap:10px;padding:14px 20px;text-align:left}
.law-h:hover{background:var(--tint2)}
.law-h b{font-size:15px;font-weight:500;letter-spacing:-.02em;color:var(--ink)}
.law-h .src{font-size:12px;color:var(--ink3);font-weight:300}
.law-h .arw{margin-left:auto;font-size:12px;color:var(--ink3);flex:none;padding-top:2px}
.law-b{padding:0 20px 20px;font-size:14.5px;font-weight:300;color:var(--ink2);line-height:1.8}
.law-b p{margin-bottom:11px}
.law-b p:last-child{margin-bottom:0}
.law-b em{font-style:normal;font-weight:500;color:var(--ink)}
.law-b .q{background:var(--tint2);border-left:2px solid var(--brand);padding:11px 14px;
  border-radius:0 3px 3px 0;font-size:14px;margin-bottom:12px;line-height:1.75}
.law-b .q b{display:block;font-weight:500;color:var(--brand-deep);font-size:12.5px;
  margin-bottom:5px;letter-spacing:.02em}
.law-b .impl{background:var(--gold-tint);color:#6B4A11;padding:10px 13px;border-radius:3px;
  font-size:13.5px;line-height:1.7;margin-bottom:11px}
.law-b .impl b{font-weight:500}
.law-b .warn2{background:#FBECEA;color:#9A3226;padding:10px 13px;border-radius:3px;
  font-size:13.5px;line-height:1.7;margin-bottom:11px}
.law-b .warn2 b{font-weight:500}
.law-b ul{list-style:none;margin:0 0 11px}
.law-b ul li{padding-left:12px;position:relative;margin-bottom:4px}
.law-b ul li::before{content:"\\00B7";position:absolute;left:3px;color:var(--ink3)}
table.lw{width:100%;border-collapse:collapse;font-size:13.5px;margin-bottom:11px}
table.lw th{text-align:left;font-weight:500;font-size:12px;color:var(--ink3);
  padding:6px 9px;border-bottom:1px solid var(--rule);letter-spacing:.02em}
table.lw td{padding:6px 9px;border-bottom:1px solid var(--rule2);font-weight:300}
table.lw td.k{font-weight:500;color:var(--ink)}
table.lw tr:last-child td{border-bottom:none}`;
  var st = document.createElement('style'); st.setAttribute('data-s9a', NAME);
  st.textContent = CSS.split('{{S9A_BASE}}').join(BASE); put(st);
  var HTML = `<div class="top"><div class="wrap"><div class="top-in">
  <img class="logo" src="{{S9A_BASE}}assets/pitstop-logo.png" alt="S9 MOTORS">
  <span class="divider"></span>
  <span class="ttl">피트스톱<em>ADMIN</em></span>
  <a class="adm lead" id="homeLink" href="/pit_stop/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>신청 페이지</a>
  <div class="tabs" id="nav" hidden>
    <button class="tab" data-p="inbox" aria-selected="true">승인함<i class="badge" id="bdg"></i></button>
    <button class="tab" data-p="hist" aria-selected="false">이력</button>
    <button class="tab" data-p="staff" aria-selected="false">직원</button>
    <button class="tab" data-p="conf" aria-selected="false">설정</button>
    <button class="tab" data-p="law" aria-selected="false">법령</button>
  </div>
</div></div></div>

<div class="wrap"><div id="app"><div class="card"><div class="empty">불러오는 중…</div></div></div></div>
`;
  var tpl = document.createElement('template');
  tpl.innerHTML = HTML.split('{{S9A_BASE}}').join(BASE);
  put(tpl.content);
  var NEED = [["pitstopAdminPw", "피트스톱 관리자 비밀번호"]];
  /* 원본 스크립트는 아래 CODE 문자열 그대로. 키 설정이 늦게 와도(아임웹 실행 순서) 최대 6초 기다렸다가 실행 */
  var CODE = `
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
    return fetch(CFG.url.replace(/\\/+$/, "") + "/rest/v1/rpc/" + fn, {
      method: "POST", headers: hd, body: JSON.stringify(args || {})
    }).then(function (r) {
      return r.text().then(function (t) {
        var j = null; try { j = t ? JSON.parse(t) : null; } catch (e) { j = t; }
        if (!r.ok) {
          var m = (j && (j.message || j.hint || j.details)) || ("서버 오류 (" + r.status + ")");
          throw new Error(String(m).replace(/^.*?:\\s*/, "").trim() || m);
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
    var t = tenure(joinISO, ref);
    if (t.years < 1) return Math.min(t.months, 11);   // 1개월 개근 1일, 최대 11일
    if (t.years <= 2) return 15;
    return Math.min(15 + Math.floor((t.years - 1) / 2), 25);  // 3년차부터 2년마다 +1, 상한 25
  }
  function period(joinISO, ref) {
    if (S.basis === "fiscal") {
      var y = ref.getFullYear(), s0 = new Date(y, 0, 1);
      if (parse(joinISO) > s0) s0 = parse(joinISO);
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
    tenure: tenure, tenureText: tenureText, entitlement: entitlement, period: period,
    reqsFor: reqsFor, cost: cost, sum: sum, summary: summary, runLength: runLength,
    calendar: calendar, legend: legend, statusTag: statusTag
  };
})(window);

/* ============================================================
   PIT STOP — 관리자 페이지
   ============================================================ */
(function () {
  "use strict";
  var P = window.PS, app = document.getElementById("app"), nav = document.getElementById("nav");
  var pw = (window.S9_CFG && window.S9_CFG.pitstopAdminPw) || (window.PITSTOP && window.PITSTOP.adminPw) || "";
  var page = "inbox", sel = {}, flash = "", who = (function(){ try { return localStorage.getItem("ps_by") || "관리자"; } catch(e){ return "관리자"; } })();
  var hEmp = "", hType = "full", hPick = {};
  var ROLES = ["현장정비사", "업무보조", "관리직", "미지정"];

  function note(kind, msg) { flash = '<div class="note ' + kind + '"><span class="k">' + (kind === "err" ? "!" : "✓") + '</span><span>' + msg + '</span></div>'; }
  function refresh() { return P.loadState().then(draw); }

  /* ---------- 접속 실패 안내 ------------------------------- */
  function lock(msg) {
    nav.hidden = true;
    app.innerHTML =
      '<div class="card" style="max-width:420px;margin:40px auto">' +
        '<div class="empty"><b>연결할 수 없습니다</b>' + P.esc(msg || "잠시 후 다시 시도해 주세요.") +
        '<div style="margin-top:16px"><button class="btn sm ghost" id="rty">다시 시도</button></div>' +
      '</div></div>';
    var r = document.getElementById("rty");
    if (r) r.onclick = function () { P.loadState().then(draw).catch(function (e) { lock(e.message); }); };
  }

  function guard(p) {
    return p.catch(function (e) {
      note("err", P.esc(e.message)); return refresh();
    });
  }

  /* ---------- 라우팅 --------------------------------------- */
  function draw() {
    nav.hidden = false;
    var pend = P.S.requests.filter(function (r) { return r.status === "pending"; });
    var bdg = document.getElementById("bdg");
    bdg.textContent = pend.length || ""; bdg.hidden = !pend.length;
    nav.querySelectorAll("[data-p]").forEach(function (b) { b.setAttribute("aria-selected", b.dataset.p === page); });
    ({ inbox: inbox, hist: hist, staff: staff, conf: conf, law: law })[page]();
    flash = "";
  }

  /* ---------- 승인함 --------------------------------------- */
  function inbox() {
    var ref = P.today();
    var byEmp = {};
    P.S.employees.forEach(function (e) { byEmp[e.id] = e; });

    var pend = P.S.requests.filter(function (r) { return r.status === "pending"; })
      .sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    var done = P.S.requests.filter(function (r) { return r.status !== "pending"; })
      .sort(function (a, b) { return (b.decidedAt || "") < (a.decidedAt || "") ? -1 : 1; }).slice(0, 60);

    /* 직원별로 묶기 */
    var groups = {};
    pend.forEach(function (r) { (groups[r.empId] = groups[r.empId] || []).push(r); });

    var body = Object.keys(groups).map(function (id) {
      var e = byEmp[id]; if (!e) return "";
      var s = P.summary(e), rows = groups[id];
      var taken = {}; s.list.forEach(function (r) { if (r.status !== "rejected") taken[r.date] = r.type; });

      return '<div class="grp"><div class="grp-h">' +
          '<b>' + P.esc(e.name) + '</b>' +
          '<span class="jd">' + P.fmt(e.joinDate) + ' 입사 · 근속 ' + P.tenureText(e.joinDate, ref) + '</span>' +
          '<span class="bal">잔여 <b>' + P.num(s.left) + '</b> / ' + P.num(s.total) + '일</span>' +
        '</div>' +
        rows.map(function (r) { return rowHTML(r, taken, s); }).join("") +
      '</div>';
    }).join("");

    app.innerHTML = flash +
      '<div class="card"><div class="card-h"><h2>승인 대기</h2><span class="sub">' + pend.length + '건</span>' +
        (pend.length ? '<div class="bulk">' +
          '<button class="btn sm ghost" id="allSel">전체 선택</button>' +
          '<button class="btn sm" id="okSel">선택 승인</button></div>' : '') +
      '</div>' +
      (pend.length ? body : '<div class="empty"><b>대기 중인 신청이 없습니다</b>새 신청이 들어오면 여기에 표시됩니다.</div>') +
      '</div>' +

      '<div class="card"><div class="card-h"><h2>처리 내역</h2><span class="sub">최근 ' + done.length + '건</span></div>' +
        (done.length ? done.map(function (r) {
          var e = byEmp[r.empId] || { name: "(삭제됨)" };
          return '<div class="item"><span class="nm2">' + P.esc(e.name) + '</span>' +
            '<span class="d">' + P.fmt(r.date.slice(2)) + '</span>' +
            '<span class="dow">' + P.DOW[P.parse(r.date).getDay()] + '</span>' +
            '<span class="tag ' + (r.type === "full" ? "full" : "half") + '">' +
              ({ full: "종일", am: "오전", pm: "오후" }[r.type]) + '</span>' +
            (r.tag === "summer" ? '<span class="tag sum">여름</span>' : '') +
            P.statusTag(r) +
            '<span class="amt">' + P.esc(r.approver || "") + '</span>' +
            '<button class="del" data-undo="' + r.id + '">되돌리기</button>' +
            '<button class="del" data-rdel="' + r.id + '">삭제</button>' +
            (r.memo ? '<div class="memo">' + P.esc(r.memo) + '</div>' : '') + '</div>';
        }).join("") : '<div class="empty">아직 처리한 신청이 없습니다.</div>') +
      '</div>';

    bindInbox();
  }

  function rowHTML(r, taken, s) {
    var d = P.parse(r.date), lead = Math.round((d - P.today()) / 86400000);
    var run = 1 + P.runLength(r.date, r.date, taken, s.per);
    var flags = [];
    if (r.tag === "summer") flags.push('<span class="fl gold">여름휴가</span>');
    else if (run >= 3) flags.push('<span class="fl gold">연속 ' + run + '일 · 협의 권장</span>');
    if (lead < 0) flags.push('<span class="fl">사후 신청</span>');
    else if (lead < 7) flags.push('<span class="fl">' + lead + '일 전 신청</span>');
    if (s.over) flags.push('<span class="fl red">잔여 초과</span>');
    if (P.parse(r.date).getDay() === 1) flags.push('<span class="fl">월요일</span>');
    var roleOf = {}; P.S.employees.forEach(function (x) { roleOf[x.id] = x.role || "미지정"; });
    var myRole = roleOf[r.empId];
    var same = P.S.requests.filter(function (o) {
      return o.date === r.date && o.id !== r.id && o.status !== "rejected" &&
             roleOf[o.empId] === myRole && P.clash(o.type, r.type);
    });
    if (same.length) {
      var who = same.map(function (o) {
        return (P.S.employees.filter(function (x) { return x.id === o.empId; })[0] || {}).name || "?"; });
      flags.push('<span class="fl red">같은 직무 겹침 · ' + P.esc(myRole) + ' ' + P.esc(who.join(", ")) + '</span>');
    }

    return '<div class="item pend">' +
      '<input type="checkbox" class="ck" data-ck="' + r.id + '"' + (sel[r.id] ? " checked" : "") + '>' +
      '<span class="d">' + P.fmt(r.date.slice(2)) + '</span>' +
      '<span class="dow">' + P.DOW[d.getDay()] + '</span>' +
      '<span class="tag ' + (r.type === "full" ? "full" : "half") + '">' +
        ({ full: "종일", am: "오전 반차", pm: "오후 반차" }[r.type]) + '</span>' +
      '<span class="amt">−' + (r.type === "full" ? "1.0" : "0.5") + '일</span>' +
      '<div class="act"><button class="btn sm" data-ok="' + r.id + '">승인</button>' +
        '<button class="btn sm ghost" data-no="' + r.id + '">반려</button>' +
        '<button class="del" data-rdel="' + r.id + '">삭제</button></div>' +
      (flags.length || r.reason
        ? '<div class="memo">' + flags.join("") + (r.reason ? '<span class="rsn">“' + P.esc(r.reason) + '”</span>' : '') + '</div>'
        : '') +
      '</div>';
  }

  function bindInbox() {
    document.querySelectorAll("[data-ck]").forEach(function (c) {
      c.onchange = function () { sel[c.dataset.ck] = c.checked; };
    });
    var all = document.getElementById("allSel");
    if (all) all.onclick = function () {
      var on = document.querySelectorAll("[data-ck]:checked").length === 0;
      document.querySelectorAll("[data-ck]").forEach(function (c) { c.checked = on; sel[c.dataset.ck] = on; });
    };
    var okS = document.getElementById("okSel");
    if (okS) okS.onclick = function () {
      var ids = Object.keys(sel).filter(function (k) { return sel[k]; });
      if (!ids.length) { note("err", "승인할 신청을 선택하세요."); draw(); return; }
      decide(ids, "approved", "");
    };
    document.querySelectorAll("[data-ok]").forEach(function (b) {
      b.onclick = function () { decide([b.dataset.ok], "approved", ""); };
    });
    document.querySelectorAll("[data-no]").forEach(function (b) {
      b.onclick = function () {
        var m = prompt("반려 사유를 입력하세요.\\n규정 제11조 ②에 따라 사유와 대체 사용일 협의 내용을 남겨야 합니다.", "");
        if (m === null) return;
        if (!m.trim()) { note("err", "반려 사유는 필수입니다."); draw(); return; }
        decide([b.dataset.no], "rejected", m.trim());
      };
    });
    bindFix();
  }

  /* 잘못 들어온 기록을 지우거나 승인 대기로 되돌립니다 */
  function bindFix() {
    document.querySelectorAll("[data-rdel]").forEach(function (b) {
      b.onclick = function () {
        if (!confirm("이 기록을 완전히 삭제합니다. 되돌릴 수 없습니다.")) return;
        guard(P.rpc("ps_req_del", { p_pw: pw, p_id: b.dataset.rdel })
          .then(function () { note("ok", "삭제되었습니다."); return refresh(); }));
      };
    });
    document.querySelectorAll("[data-undo]").forEach(function (b) {
      b.onclick = function () {
        if (!confirm("승인 대기 상태로 되돌립니다.")) return;
        decide([b.dataset.undo], "pending", "");
      };
    });
  }

  function decide(ids, status, memo) {
    guard(P.rpc("ps_decide", { p_pw: pw, p_ids: ids, p_status: status, p_memo: memo, p_by: who })
      .then(function (n) {
        sel = {};
        note("ok", '<b>' + n + '건</b>이 ' + ({ approved: "승인", rejected: "반려", pending: "대기로 변경" }[status]) + '되었습니다.');
        return refresh();
      }));
  }

  /* ---------- 과거 이력 ------------------------------------ */
  function hist() {
    if (!P.S.employees.length) {
      app.innerHTML = '<div class="card"><div class="empty"><b>직원이 없습니다</b>직원 탭에서 먼저 등록하세요.</div></div>';
      return;
    }
    if (!hEmp || !P.S.employees.some(function (e) { return e.id === hEmp; })) hEmp = P.S.employees[0].id;
    var emp = P.S.employees.filter(function (e) { return e.id === hEmp; })[0];
    var s = P.summary(emp);
    var marks = {};
    s.list.forEach(function (r) { if (r.status !== "rejected") marks[r.date] = r; });
    var picks = Object.keys(hPick).filter(function (k) { return hPick[k]; }).sort();
    var cost = picks.length * (hType === "full" ? 1 : 0.5);
    var perTxt = P.fmt(P.iso(s.per.start)) + " – " + P.fmt(P.iso(s.per.end));

    app.innerHTML = flash +
      '<div class="card"><div class="card-h"><h2>과거 이력 등록</h2><span class="sub">도입 전 사용분</span></div>' +
        '<div class="card-b" style="padding-bottom:0">' +
          '<div class="note info"><span class="k">§26</span><span>시스템을 쓰기 전에 이미 사용한 연차를 달력에서 골라 등록합니다. ' +
            '<b>승인 완료</b> 상태로 바로 기록되며 승인자는 "기초 이력"으로 남습니다.</span></div>' +
          '<div class="row2">' +
            '<div class="field"><label for="he">직원</label><select class="in" id="he">' +
              P.S.employees.map(function (e) {
                return '<option value="' + e.id + '"' + (e.id === hEmp ? ' selected' : '') + '>' + P.esc(e.name) + '</option>';
              }).join("") + '</select></div>' +
            '<div class="field"><label>구분</label><div class="seg" id="ht">' +
              '<button data-t="full" aria-pressed="' + (hType === "full") + '">종일</button>' +
              '<button data-t="am" aria-pressed="' + (hType === "am") + '">오전</button>' +
              '<button data-t="pm" aria-pressed="' + (hType === "pm") + '">오후</button>' +
            '</div></div>' +
          '</div>' +
          '<div class="hint"><span>' + P.esc(emp.name) + ' · 사용기간 <b>' + perTxt + '</b> · 발생 ' + P.num(s.total) + '일 · 기록됨 ' + P.num(s.logged) + '일</span>' +
            (picks.length ? '<button id="hclr">선택 해제</button>' : '') + '</div>' +
        '</div>' +
        '<div class="ledger">' + P.calendar(s.per, { marks: marks, picks: picks, tappable: true }) + P.legend() + '</div>' +
        '<div class="card-b" style="padding-top:4px">' +
          (picks.length
            ? '<div class="note ok"><span class="k">=</span><span><b>' + picks.length + '일</b> 선택 · 차감 <b>' + P.num(cost) +
              '일</b> · 등록 후 잔여 <b>' + P.num(Math.max(0, s.left - cost)) + '일</b></span></div>'
            : '<div class="note info"><span class="k">i</span><span>달력에서 이미 사용한 날짜를 눌러 여러 개 고를 수 있습니다. 다시 누르면 해제됩니다.</span></div>') +
          '<button class="btn" id="hgo"' + (picks.length ? '' : ' disabled') + '>과거 이력 등록</button>' +

          '<div class="rules"><span class="rh">날짜를 알 수 없는 경우</span><ul>' +
            '<li>사용 일수만 알고 <em>어느 날</em> 썼는지 모른다면 아래에 일수만 입력하세요. 달력에는 표시되지 않고 <em>잔여 계산에만</em> 반영됩니다.</li>' +
            '<li>가능하면 날짜별 등록을 권합니다. 연차수당 정산이나 분쟁 시 <em>어느 날 사용했는지</em>가 기록으로 남아야 합니다.</li>' +
          '</ul>' +
          '<div class="row2" style="margin-top:12px;align-items:end">' +
            '<div class="field" style="margin:0"><label for="hc">도입 전 사용 일수 <i>0.5 단위</i></label>' +
              '<input class="in" id="hc" type="number" step="0.5" min="0" max="40" value="' + P.num(s.carry) + '"></div>' +
            '<button class="btn ghost" id="hcgo">일수 저장</button>' +
          '</div></div>' +
        '</div>' +
      '</div>' +

      '<div class="card"><div class="card-h"><h2>' + P.esc(emp.name) + ' 기록</h2>' +
        '<span class="sub">사용기간 내 ' + s.list.length + '건</span></div>' +
        (s.list.length ? s.list.map(function (r) {
          return '<div class="item"><span class="d">' + P.fmt(r.date.slice(2)) + '</span>' +
            '<span class="dow">' + P.DOW[P.parse(r.date).getDay()] + '</span>' +
            '<span class="tag ' + (r.type === "full" ? "full" : "half") + '">' +
              ({ full: "종일", am: "오전 반차", pm: "오후 반차" }[r.type]) + '</span>' +
            P.statusTag(r) +
            '<span class="amt">−' + (r.type === "full" ? "1.0" : "0.5") + '일</span>' +
            (r.status !== "pending" ? '<button class="del" data-undo="' + r.id + '">대기로</button>' : '') +
            '<button class="del" data-rdel="' + r.id + '">삭제</button>' +
            ((r.approver || r.memo) ? '<div class="memo">' + P.esc(r.approver || "") +
              (r.memo ? ' · ' + P.esc(r.memo) : '') + '</div>' : '') +
          '</div>';
        }).join("") : '<div class="empty">이 사용기간에 기록이 없습니다.</div>') +
      '</div>';

    document.getElementById("he").onchange = function () { hEmp = this.value; hPick = {}; draw(); };
    document.getElementById("ht").onclick = function (e) {
      var b = e.target.closest("button[data-t]"); if (!b) return;
      hType = b.dataset.t; draw();
    };
    var hc = document.getElementById("hclr");
    if (hc) hc.onclick = function () { hPick = {}; draw(); };

    document.querySelectorAll(".dy[data-d]").forEach(function (c) {
      c.onclick = function () {
        var v = c.dataset.d;
        if (marks[v]) { note("err", P.fmt(v) + " 은 이미 기록이 있습니다. 아래 <b>기록</b> 목록에서 삭제한 뒤 다시 등록하세요."); draw(); return; }
        if (!P.isWorkday(v)) { note("err", "휴무일과 공휴일은 연차에서 차감되지 않습니다."); draw(); return; }
        hPick[v] = !hPick[v]; draw();
      };
    });

    var go = document.getElementById("hgo");
    if (go) go.onclick = function () {
      if (!picks.length) return;
      guard(P.rpc("ps_backfill", { p_pw: pw, p_emp: hEmp, p_dates: picks, p_type: hType })
        .then(function (n) { hPick = {}; note("ok", "<b>" + n + "일</b>이 과거 이력으로 등록되었습니다."); return refresh(); }));
    };
    bindFix();
    document.getElementById("hcgo").onclick = function () {
      guard(P.rpc("ps_set_carry", { p_pw: pw, p_emp: hEmp, p_carry: String(document.getElementById("hc").value || "0") })
        .then(function () { note("ok", "도입 전 사용 일수가 저장되었습니다."); return refresh(); }));
    };
  }

  /* ---------- 직원 ----------------------------------------- */
  function staff() {
    var ref = P.today();
    app.innerHTML = flash +
      '<div class="card"><div class="card-h"><h2>직원 등록</h2><span class="sub">성함 · 입사일 · 직무</span></div>' +
        '<div class="card-b"><div class="row3">' +
          '<div class="field"><label for="n">성함</label><input class="in" id="n" placeholder="홍길동"></div>' +
          '<div class="field"><label for="j">입사일</label><input class="in" id="j" type="date"></div>' +
          '<div class="field"><label for="ro">직무</label><select class="in" id="ro">' +
            ROLES.map(function (x) { return '<option>' + x + '</option>'; }).join("") + '</select></div>' +
        '</div>' +
        '<div class="note info"><span class="k">i</span><span>직무는 <b>같은 직무 2명이 같은 날 쉬는 것</b>을 ' +
          '경고하는 데 씁니다. 업무보조 1명과 현장정비사 1명이 겹치는 것은 괜찮습니다.</span></div>' +
        '<button class="btn" id="add">직원 추가</button></div></div>' +

      '<div class="card"><div class="card-h"><h2>직원 현황</h2><span class="sub">' + P.S.employees.length + '명</span></div>' +
        (P.S.employees.length ? P.S.employees.map(function (e) {
          var s = P.summary(e);
          return '<div class="emp"><span class="nm">' + P.esc(e.name) + '</span>' +
            '<span class="rl">' + P.esc(e.role || "미지정") + '</span>' +
            '<span class="jd">' + P.fmt(e.joinDate) + ' · ' + P.tenureText(e.joinDate, ref) + '</span>' +
            '<span class="bal"><b>' + P.num(s.left) + '</b><i> / ' + P.num(s.total) + '일</i>' +
              (s.pending ? '<em class="wt"> 대기 ' + P.num(s.pending) + '</em>' : '') +
              (s.carry ? '<em class="cy"> 이전 ' + P.num(s.carry) + '</em>' : '') + '</span>' +
            '<button class="del" data-role="' + e.id + '">직무 변경</button>' +
            '<button class="del" data-del="' + e.id + '">삭제</button></div>';
        }).join("") : '<div class="empty"><b>직원이 없습니다</b>위 양식에서 등록하세요.</div>') +
      '</div>';

    document.getElementById("add").onclick = function () {
      guard(P.rpc("ps_emp_save", { p_pw: pw, p_id: null,
        p_name: document.getElementById("n").value,
        p_join: document.getElementById("j").value || null,
        p_role: document.getElementById("ro").value }).then(function () { note("ok", "직원이 등록되었습니다."); return refresh(); }));
    };
    document.querySelectorAll("[data-role]").forEach(function (b) {
      b.onclick = function () {
        var e = P.S.employees.filter(function (x) { return x.id === b.dataset.role; })[0];
        var cur = ROLES.indexOf(e.role || "현장정비사");
        var v = prompt(e.name + " 직원의 직무를 고르세요.\\n" +
          ROLES.map(function (x, i) { return (i + 1) + ". " + x; }).join("\\n"), String(cur + 1 || 1));
        if (!v) return;
        var ro = ROLES[parseInt(v, 10) - 1];
        if (!ro) { note("err", "1에서 " + ROLES.length + " 사이로 입력하세요."); draw(); return; }
        guard(P.rpc("ps_emp_save", { p_pw: pw, p_id: e.id, p_name: e.name,
          p_join: e.joinDate, p_role: ro })
          .then(function () { note("ok", P.esc(e.name) + " → <b>" + P.esc(ro) + "</b>"); return refresh(); }));
      };
    });
    document.querySelectorAll("[data-del]").forEach(function (b) {
      b.onclick = function () {
        var e = P.S.employees.filter(function (x) { return x.id === b.dataset.del; })[0];
        if (!confirm(e.name + " 직원과 모든 연차 신청 내역을 삭제합니다.")) return;
        guard(P.rpc("ps_emp_del", { p_pw: pw, p_id: b.dataset.del }).then(function () { note("ok", "삭제되었습니다."); return refresh(); }));
      };
    });
  }


  /* ---------- 법령 ----------------------------------------- */
  var lawOpen = 0;
  var LAWS = [{t:'제60조 — 연차 유급휴가',s:'근로기준법',b:'<div class="q"><b>조문 요지</b>사용자는 1년간 80퍼센트 이상 출근한 근로자에게 15일의 유급휴가를 주어야 한다. 계속하여 근로한 기간이 1년 미만인 근로자 또는 1년간 80퍼센트 미만 출근한 근로자에게는 1개월 개근 시 1일의 유급휴가를 주어야 한다. 3년 이상 계속하여 근로한 근로자에게는 최초 1년을 초과하는 계속 근로 연수 매 2년에 대하여 1일을 가산한 유급휴가를 주어야 하며, 가산휴가를 포함한 총 휴가 일수는 25일을 한도로 한다.</div><p>휴가는 <em>근로자가 청구한 시기에</em> 주어야 한다. 다만 그 시기에 휴가를 주는 것이 <em>사업 운영에 막대한 지장</em>이 있는 경우에는 그 시기를 변경할 수 있다.</p><p>다음 기간은 <em>출근한 것으로 본다.</em></p><ul><li>업무상 부상 또는 질병으로 휴업한 기간</li><li>출산전후휴가 및 유산 · 사산휴가 기간</li><li>육아휴직 기간</li></ul><div class="impl"><b>피트스톱 반영</b> 근속연수별 발생 일수가 자동 계산되며 25일에서 멈춥니다. 지각 · 조퇴는 결근으로 처리하지 않습니다.</div>'},
    {t:'연차 일수의 증감',s:'근로기준법 제60조',b:'<p>연차 일수는 <em>근속연수</em>와 <em>출근율</em> 두 가지로 결정됩니다. 그 밖의 사유로 임의로 늘리거나 줄일 수 없습니다.</p><div class="q"><b>증가 — 가산휴가</b>계속근로 <em>3년 이상</em>부터 최초 1년을 초과하는 계속근로연수 <em>매 2년마다 1일</em>이 가산됩니다. 가산은 근속 3년차에 처음 붙고, 이후 5년 · 7년 · 9년차에 1일씩 늘어 <em>25일에서 멈춥니다</em>. 회사가 법정 일수보다 <em>더 주는 것은 가능</em>하지만, 한 번 관행이 되면 근로조건이 되어 일방적으로 되돌리기 어렵습니다.</div><div class="q"><b>감소 — 출근율 80% 미만</b>1년간 출근율이 <em>80% 미만</em>이면 15일이 발생하지 않고, 대신 <em>1개월 개근할 때마다 1일</em>씩만 발생합니다. 예를 들어 12개월 중 7개월만 개근했다면 그 해 연차는 <em>7일</em>입니다.</div><p><em>출근율 계산에서 출근으로 보는 기간</em></p><ul><li>업무상 부상 · 질병으로 휴업한 기간</li><li>출산전후휴가, 유산 · 사산휴가</li><li>육아휴직 기간</li><li>배우자 출산휴가</li><li>예비군 · 민방위 훈련, 공민권 행사 등 법령상 공가</li></ul><p><em>소정근로일수에서 빼고 비례 계산하는 기간</em></p><ul><li>회사 귀책사유로 인한 휴업기간</li><li>적법한 쟁의행위 기간</li><li>회사가 승인한 개인 사유 휴직기간</li></ul><div class="warn2"><b>줄일 수 없는 것</b><b>지각 · 조퇴 · 외출은 결근이 아닙니다.</b> 횟수가 많아도 개근 판단에 영향을 주지 않으며, 이를 이유로 연차를 깎으면 위법입니다. 미근로 시간만큼 임금을 공제하는 것은 가능합니다.<br><br><b>이미 발생한 연차는 징계로 삭감할 수 없습니다.</b> 연차는 임금에 준하는 권리입니다. 무단결근 등에 대한 조치는 인사 · 징계 절차로 처리하세요.<br><br><b>무단결근을 연차로 임의 대체할 수 없습니다.</b> 본인이 사후에 연차 사용을 신청하고 회사가 승인하는 절차를 거쳐야 합니다.</div><div class="impl"><b>무단결근의 효과</b> 무단결근이 있는 달은 <b>개근이 아니므로 그 달의 1일이 발생하지 않습니다.</b> 이미 쌓인 연차가 줄어드는 것이 아니라, <b>앞으로 생길 것이 안 생기는</b> 방식입니다. 결근일 자체는 무급 처리합니다.</div><div class="impl"><b>피트스톱 반영</b> 발생 일수는 입사일과 근속연수로 자동 계산됩니다. 출근율 80% 미만인 직원은 개별 관리가 필요하므로 <b>이력 탭</b>에서 실제 일수에 맞게 조정하세요. 지각 · 조퇴는 어떤 방식으로도 연차 계산에 반영되지 않습니다.</div>'},
    {t:'제61조 — 연차 사용촉진',s:'근로기준법',b:'<p>사용자가 아래 절차를 모두 이행했음에도 근로자가 휴가를 사용하지 않아 소멸된 경우, 사용자는 <em>미사용 휴가에 대한 보상 의무를 면한다.</em></p><table class="lw"><tr><th>대상</th><th>1차 촉구</th><th>2차 지정</th></tr><tr><td class="k">1년 이상 (15일 이상)</td><td>소멸 6개월 전 기준 10일 이내</td><td>소멸 2개월 전까지</td></tr><tr><td class="k">1년 미만 (최초 9일)</td><td>만료 3개월 전 기준 10일 이내</td><td>만료 1개월 전까지</td></tr><tr><td class="k">1년 미만 (나머지 2일)</td><td>만료 1개월 전 기준 5일 이내</td><td>만료 10일 전까지</td></tr></table><p>촉구는 <em>근로자별로 서면</em>으로 하여야 한다. 게시판 공지나 단체 메일은 효력이 없다.</p><div class="warn2"><b>미구현</b> 사용촉진 기능은 아직 들어 있지 않습니다. 발송 시점 원문을 변경 불가능한 형태로 보존해야 효력이 인정되므로 별도 설계가 필요합니다. 소멸 6개월 전이 오기 전에 준비하세요.</div>'},
    {t:'제62조 — 유급휴가의 대체',s:'근로기준법',b:'<div class="q"><b>조문 요지</b>사용자는 <em>근로자대표와의 서면 합의</em>에 따라 연차 유급휴가일을 갈음하여 특정한 근로일에 근로자를 휴무시킬 수 있다.</div><div class="warn2"><b>확인 필요</b> 여름휴가나 로테이션 휴가를 <b>회사가 날짜를 지정해</b> 일괄 차감하려면 이 서면 합의가 반드시 있어야 합니다. 합의 없이 일방적으로 차감하면 위법입니다. 직원이 스스로 날짜를 골라 신청하는 방식이면 합의가 필요 없습니다.</div>'},
    {t:'제55조 — 휴일 · 공휴일',s:'근로기준법',b:'<p>사용자는 근로자에게 <em>1주에 평균 1회 이상의 유급휴일</em>을 보장하여야 한다.</p><p>관공서의 공휴일에 관한 규정에 따른 공휴일 및 대체공휴일도 <em>유급휴일</em>로 보장하여야 한다. 2022년 1월 1일부터 5인 이상 사업장에 전면 적용된다.</p><div class="warn2"><b>주의</b> 공휴일은 <b>연차휴가로 대체할 수 없습니다.</b> 빨간날에 쉬었다고 연차를 차감하면 위법입니다.</div><div class="impl"><b>피트스톱 반영</b> 공휴일은 연차 차감 대상에서 자동 제외됩니다. 근무 요일은 설정 탭에서 지정하며, 주 1회 이상 휴일이 필요해 7일 모두 선택할 수 없습니다.</div>'},
    {t:'제54조 — 휴게시간',s:'근로기준법',b:'<p>사용자는 근로시간이 <em>4시간인 경우 30분 이상</em>, 8시간인 경우 1시간 이상의 휴게시간을 근로시간 도중에 주어야 한다.</p><div class="impl"><b>반차 운영</b> 오전반차(09–13) 후 14–18시 근무는 정확히 4시간이라 현행법상 30분 휴게를 거쳐야 퇴근할 수 있습니다. <b>2026년 12월 10일부터</b> 근로자가 명시적으로 요청하면 휴게 없이 즉시 퇴근할 수 있도록 개정됩니다. 회사가 강제하거나 일괄 적용할 수는 없습니다.</div>'},
    {t:'제53조 — 연장근로의 제한',s:'근로기준법',b:'<p>1주간의 근로시간은 휴게시간을 제외하고 <em>40시간</em>을 초과할 수 없다. 당사자 간에 합의하면 <em>1주 12시간</em>을 한도로 연장할 수 있다.</p><p>연장 · 야간 · 휴일 근로에 대하여는 통상임금의 <em>100분의 50 이상</em>을 가산하여 지급하여야 한다. (제56조)</p><div class="warn2"><b>확인 필요</b> 현재 근무 요일이 <b>월~토</b>로 설정되어 있습니다. 하루 8시간 기준이면 주 48시간이 되어 8시간이 연장근로에 해당하며 가산수당 지급 대상입니다. 토요일이 단축 근무라면 실제 소정근로시간을 확인하고, 토요일 연차를 1일로 차감하는 것이 실질에 맞는지 함께 점검하세요.</div>'},
    {t:'제36조 — 금품 청산',s:'근로기준법',b:'<p>근로자가 퇴직한 경우 사용자는 그 지급 사유가 발생한 때부터 <em>14일 이내</em>에 임금 · 보상금 등 일체의 금품을 지급하여야 한다.</p><p>미사용 연차수당도 이에 포함된다. 계산은 <em>통상임금</em> 기준이다.</p><div class="impl"><b>주의</b> 근속 1년(365일)만 채우고 퇴직하면 15일 연차는 발생하지 않습니다. <b>1년 + 1일(366일)</b> 이상 근무해야 발생합니다. (대법원 2021다227100)<br>회계연도 기준으로 운영 중이라면 퇴직 시 <b>입사일 기준으로 재산정</b>해 차액을 정산해야 합니다.</div>'},
    {t:'제94조 — 취업규칙의 변경',s:'근로기준법',b:'<p>사용자는 취업규칙 작성 · 변경 시 근로자 과반수의 <em>의견을 들어야</em> 한다. 근로자에게 <em>불리하게</em> 변경하는 경우에는 <em>동의를 받아야</em> 한다.</p><p>상시 <em>10인 이상</em> 근로자를 사용하는 사업장은 취업규칙을 작성해 고용노동부에 신고해야 한다. (제93조)</p><div class="impl"><b>확인</b> 인원이 10명에 근접하면 이 연차 규정을 취업규칙에 편입해 신고해야 합니다. 기존보다 불리한 내용으로 바꿀 때는 직원 과반수 동의 절차가 필요합니다.</div>'},
    {t:'최근 · 예정 개정사항',s:'시행일 기준',b:'<table class="lw"><tr><th>시행일</th><th>내용</th></tr><tr><td class="k">2026.05.11</td><td><em>제헌절 공휴일 부활.</em> 7월 17일이 유급휴일이 되며 대체공휴일 대상에도 포함됩니다.</td></tr><tr><td class="k">2026.12.10</td><td>근로시간이 <em>정확히 4시간</em>인 경우, 근로자가 요청하면 휴게시간 없이 즉시 퇴근 가능</td></tr><tr><td class="k">2027.06.10</td><td>연차휴가의 <em>시간 단위 사용</em> 허용</td></tr><tr><td class="k">2027.06.10</td><td>연차 <em>청구 · 사용을 이유로 한 불리한 처우 금지</em> 명문화. 위반 시 500만원 이하 벌금</td></tr></table><div class="impl"><b>대응</b> 제헌절은 이미 공휴일 목록에 반영되어 있습니다. 시간 단위 연차는 시행령 확정 후 기능 추가가 필요합니다.</div>'},
    {t:'연차에서 차감하지 않는 휴가',s:'법정휴가',b:'<p>아래 휴가는 법정휴가 또는 유급 약정휴가로, <em>연차에서 차감하지 않습니다.</em> 이 시스템이 아닌 별도 절차로 처리하세요.</p><table class="lw"><tr><th>휴가</th><th>기간</th><th>비고</th></tr><tr><td class="k">출산전후휴가</td><td>90일 (다태아 120일)</td><td>유급 · 고용보험 지원</td></tr><tr><td class="k">배우자 출산휴가</td><td><em>20일</em></td><td>유급 · 3회 분할 가능 · 소정근로일 기준</td></tr><tr><td class="k">육아휴직</td><td>최대 1년 6개월</td><td>6개월 미만 근속 외에는 거부 불가</td></tr><tr><td class="k">난임치료휴가</td><td>연 6일</td><td>최초 2일 유급</td></tr><tr><td class="k">가족돌봄휴가</td><td>연 10일</td><td>무급</td></tr><tr><td class="k">경조사휴가</td><td>규정 제22조</td><td>유급 약정휴가</td></tr></table><div class="warn2"><b>주의</b> 배우자 출산휴가 <b>20일</b>과 육아휴직은 <b>상시 근로자 수와 무관하게</b> 부여 의무가 있습니다. 회사 규정으로 줄일 수 없으며, 육아휴직을 법정 사유 외로 거부하면 500만원 이하의 벌금 대상입니다.</div><div class="impl"><b>연차 산정 시</b> 출산전후휴가 · 육아휴직 · 배우자 출산휴가 기간은 출근한 것으로 보아 출근율에 반영합니다.</div>'}];

  function law() {
    app.innerHTML =
      '<div class="card"><div class="card-h"><h2>근로기준 법령</h2>' +
        '<span class="sub">연차 운영 관련 조문</span></div>' +
        '<div class="card-b" style="padding-bottom:14px">' +
          '<div class="note info"><span class="k">i</span><span>' +
            '연차 승인과 규정 운영에 필요한 조문을 정리했습니다. 조문 요지는 이해를 돕기 위해 ' +
            '풀어 쓴 것으로, <b>법적 판단의 근거로는 원문을 확인</b>하세요. ' +
            '<a href="https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EA%B7%BC%EB%A1%9C%EA%B8%B0%EC%A4%80%EB%B2%95" ' +
            'target="_blank" rel="noopener">국가법령정보센터</a>에서 전문을 볼 수 있습니다.' +
          '</span></div>' +
        '</div>' +
        LAWS.map(function (a, i) {
          var on = (lawOpen === i);
          return '<div class="law"' + (on ? ' open' : '') + '>' +
            '<button class="law-h" data-l="' + i + '" aria-expanded="' + on + '">' +
              '<b>' + a.t + '</b><span class="src">' + a.s + '</span>' +
              '<span class="arw">' + (on ? '\\u2212' : '+') + '</span></button>' +
            (on ? '<div class="law-b">' + a.b + '</div>' : '') + '</div>';
        }).join("") +
      '</div>' +
      '<div class="foot">이 내용은 관련 법령에 기초한 참고 자료이며 법률 자문이 아닙니다. ' +
      '개별 사안의 적법성은 공인노무사 또는 관할 고용노동지청의 검토를 받으시기 바랍니다.</div>';

    document.querySelectorAll("[data-l]").forEach(function (b) {
      b.onclick = function () {
        var i = +b.dataset.l;
        lawOpen = (lawOpen === i) ? -1 : i;
        draw();
      };
    });
  }

  /* ---------- 설정 ----------------------------------------- */
  function conf() {
    var y = P.today().getFullYear();
    var keys = Object.keys(P.S.holidays).filter(function (k) { return k.slice(0, 4) == y || k.slice(0, 4) == (y + 1); }).sort();

    app.innerHTML = flash +
      '<div class="card"><div class="card-h"><h2>연차 산정 기준</h2><span class="sub">규정 제8조</span></div>' +
        '<div class="card-b"><div class="seg" id="bs" style="margin-bottom:13px">' +
          '<button data-b="join" aria-pressed="' + (P.S.basis === "join") + '">입사일 기준</button>' +
          '<button data-b="fiscal" aria-pressed="' + (P.S.basis === "fiscal") + '">회계연도 기준</button>' +
        '</div><div class="note info"><span class="k">§8</span><span>' +
        (P.S.basis === "join"
          ? "입사 기념일부터 1년이 연차 사용기간입니다. 개인별로 정확하지만 만료일이 제각각입니다."
          : "매년 1월 1일에 일괄 발생합니다. 관리는 편하지만 <b>퇴직 시 입사일 기준으로 재산정해 차액을 정산</b>해야 합니다.") +
        '</span></div></div></div>' +

      '<div class="card"><div class="card-h"><h2>담당자 이름</h2><span class="sub">승인자로 기록됩니다</span></div>' +
        '<div class="card-b"><div class="row2" style="align-items:end">' +
          '<div class="field" style="margin:0"><label for="byn">이름</label>' +
            '<input class="in" id="byn" maxlength="20" placeholder="김관리" value="' + P.esc(who) + '"></div>' +
          '<button class="btn ghost" id="bygo">저장</button>' +
        '</div>' +
        '<div class="note info" style="margin-top:13px"><span class="k">i</span><span>' +
          '승인 · 반려 시 여기 입력한 이름이 기록에 남습니다. 이 브라우저에만 저장되므로 ' +
          '담당자마다 각자 기기에서 본인 이름을 넣어 주세요.</span></div>' +
        '</div></div>' +

      '<div class="card"><div class="card-h"><h2>근무 요일</h2><span class="sub">소정근로일</span></div>' +
        '<div class="card-b">' +
          '<div class="dows" id="dw">' + P.DOW.map(function (n, i) {
            var on = !P.offDow(i);
            return '<button class="dw' + (i === 0 ? ' sun' : i === 6 ? ' sat' : '') +
              '" data-w="' + i + '" aria-pressed="' + on + '">' + n + '</button>';
          }).join("") + '</div>' +
          '<div class="note info" style="margin-top:13px"><span class="k">§55</span><span>' +
            '선택한 요일만 <b>소정근로일</b>로 보아 연차에서 차감합니다. 선택하지 않은 요일과 공휴일은 차감되지 않습니다. ' +
            '주 1회 이상의 유급휴일이 필요하므로 <b>7일 모두 선택할 수 없습니다.</b></span></div>' +
          '<div class="note warn"><span class="k">!</span><span>' +
            '토요일을 근무일로 두면 <b>주 소정근로시간이 40시간을 넘을 수 있습니다.</b> 초과분은 연장근로로 보아 ' +
            '가산수당 지급 대상이며, 1주 12시간의 연장근로 한도도 함께 확인하세요.</span></div>' +
        '</div></div>' +

      '<div class="card"><div class="card-h"><h2>공휴일</h2><span class="sub">' + y + ' – ' + (y + 1) + '</span></div>' +
        '<div class="card-b">' +
          '<div class="note info"><span class="k">§16</span><span>2025 – 2027년 공휴일은 대체공휴일과 음력 명절까지 내장되어 있습니다. 임시공휴일이나 회사 휴무일을 추가하세요. <b>공휴일은 연차로 대체할 수 없습니다.</b></span></div>' +
          '<div class="row3" style="margin-bottom:13px">' +
            '<div class="field" style="margin:0"><label for="hd">날짜</label><input class="in" id="hd" type="date"></div>' +
            '<div class="field" style="margin:0;grid-column:span 2"><label for="hn">이름</label><input class="in" id="hn" placeholder="임시공휴일"></div>' +
          '</div>' +
          '<button class="btn ghost" id="ha" style="margin-bottom:17px">공휴일 추가</button>' +
          '<div class="chips">' + keys.map(function (k) {
            return '<span class="chip">' + k.slice(2) + ' <b>' + P.esc(P.S.holidays[k]) + '</b>' +
              '<button data-hd="' + k + '" aria-label="삭제">×</button></span>';
          }).join("") + '</div>' +
        '</div></div>' +

      '<div class="foot"><b>자동 승인</b> 신청 후 3영업일 안에 처리되지 않은 건은 자동 승인됩니다 (규정 제9조 ⑤).<br>' +
      '<b>기록 보존</b> 모든 신청 · 승인 · 반려 이력은 data/db.json 에 남습니다. 정기 백업을 권장합니다 (규정 제26조).</div>';

    document.getElementById("bs").onclick = function (e) {
      var b = e.target.closest("button[data-b]"); if (!b) return;
      guard(P.rpc("ps_set_basis", { p_pw: pw, p_v: b.dataset.b }).then(refresh));
    };
    document.getElementById("bygo").onclick = function () {
      who = document.getElementById("byn").value.trim() || "관리자";
      try { localStorage.setItem("ps_by", who); } catch (e) {}
      note("ok", "담당자 이름이 <b>" + P.esc(who) + "</b>(으)로 저장되었습니다.");
      draw();
    };
    document.getElementById("dw").onclick = function (e) {
      var b = e.target.closest("button[data-w]"); if (!b) return;
      var on = [];
      document.querySelectorAll("#dw button").forEach(function (x) {
        var v = x === b ? x.getAttribute("aria-pressed") !== "true" : x.getAttribute("aria-pressed") === "true";
        if (v) on.push(x.dataset.w);
      });
      if (!on.length) { note("err", "근무 요일을 하나 이상 선택하세요."); draw(); return; }
      if (on.length > 6) { note("err", "주 1회 이상의 휴일이 필요합니다 (근로기준법 제55조)."); draw(); return; }
      guard(P.rpc("ps_set_workdays", { p_pw: pw, p_v: on.join(",") })
        .then(function () { note("ok", "근무 요일이 저장되었습니다."); return refresh(); }));
    };
    document.getElementById("ha").onclick = function () {
      guard(P.rpc("ps_hol_save", { p_pw: pw, p_d: document.getElementById("hd").value || null, p_name: document.getElementById("hn").value })
        .then(function () { note("ok", "공휴일이 추가되었습니다."); return refresh(); }));
    };
    document.querySelectorAll("[data-hd]").forEach(function (b) {
      b.onclick = function () { guard(P.rpc("ps_hol_del", { p_pw: pw, p_d: b.dataset.hd }).then(refresh)); };
    });
  }

  /* ---------- 시작 ----------------------------------------- */
  nav.onclick = function (e) {
    var b = e.target.closest("[data-p]"); if (!b) return;
    page = b.dataset.p; draw();
  };

  P.loadState().then(draw).catch(function (e) { lock(e.message); });

  var _l = document.getElementById("homeLink");
  if (_l) _l.href = (window.PITSTOP && window.PITSTOP.home) || "/pit_stop/";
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

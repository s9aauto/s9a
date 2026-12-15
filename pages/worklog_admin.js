/* S9 작업시간 변경요청 승인 (관리자) — jsDelivr 로더용 (원본 worklog_admin.html · 옮김 2026-12-15)
   아임웹 /worklog_admin 페이지 코드 위젯에는 아래 줄만 둡니다 (첫 줄 = 화면을 그릴 자리. 키는 자리 div와 설정 줄 두 곳에 같이 넣어, 아임웹이 한쪽을 지워도 동작).
     <div id="s9-worklog_admin" data-cfg='{"laborAdminKey":"(값)"}'></div>
     <script>window.S9_CFG=Object.assign(window.S9_CFG||{},{laborAdminKey:"(값)"});</script>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/worklog_admin.js"></script>
   · 키·비밀번호는 이 저장소에 없습니다. 아임웹 설정 줄(window.S9_CFG, 또는 자리 div의 data-cfg)에서만 읽습니다. 설정이 늦게 실행돼도 최대 6초 기다립니다: laborAdminKey(작업시간 변경요청 관리자 키)
   · 화면(CSS·HTML)과 동작(아래 원본 스크립트)은 원본 그대로입니다. 접근 제한은 아임웹 회원 등급으로 합니다.
   수정 후: git push → https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/worklog_admin.js */
(function () {
  'use strict';
  var NAME = "worklog_admin";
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
  var CSS = `  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:'Pretendard',-apple-system,'Apple SD Gothic Neo','Malgun Gothic',sans-serif;background:#eef2ef;color:#111827;padding:18px}
  .wrap{max-width:860px;margin:0 auto}
  .hd{background:linear-gradient(135deg,#073f2a,#0b5d3b);color:#fff;border-radius:12px;padding:18px 22px;margin-bottom:14px}
  .hd .eb{font-size:11px;letter-spacing:.14em;color:#f7dfa0}
  .hd h1{font-size:19px;margin-top:4px}
  .bar{display:flex;gap:8px;align-items:center;margin-bottom:14px;flex-wrap:wrap}
  .seg{display:inline-flex;background:#fff;border:1px solid #d5ddd8;border-radius:9px;overflow:hidden}
  .seg button{border:none;background:#fff;padding:9px 16px;font-family:inherit;font-size:13.5px;color:#374151;cursor:pointer}
  .seg button.on{background:#0b5d3b;color:#fff}
  .rf{margin-left:auto;border:1px solid #0b5d3b;background:#fff;color:#0b5d3b;border-radius:8px;padding:9px 14px;font-family:inherit;font-size:13px;cursor:pointer}
  .rf:hover{background:#0b5d3b;color:#fff}
  .card{background:#fff;border:1px solid #e2e8e4;border-radius:12px;padding:15px 17px;margin-bottom:10px;box-shadow:0 1px 4px rgba(2,6,23,.05)}
  .top{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:7px}
  .model{font-weight:700;font-size:14.5px;color:#073f2a}
  .cat{font-size:11.5px;background:#f3faf6;color:#0b5d3b;border:1px solid #cfe4d8;border-radius:5px;padding:2px 8px}
  .date{margin-left:auto;font-size:11.5px;color:#9ca3af}
  .job{font-size:15px;margin-bottom:6px}
  .time{font-size:14px;margin-bottom:4px}
  .time b{color:#0b5d3b}
  .time .old{color:#9ca3af;text-decoration:line-through;margin-right:6px}
  .time .arrow{color:#c7a54b;margin:0 4px}
  .ev{display:inline-block;font-size:11.5px;border-radius:999px;padding:2px 10px;margin-left:8px}
  .ev.long{background:#fef2f2;color:#b91c1c}
  .ev.short{background:#eff6ff;color:#1d4ed8}
  .ev.ok{background:#ecfdf5;color:#047857}
  .cmt{font-size:12.5px;color:#6b7280;background:#f9fafb;border-radius:7px;padding:8px 10px;margin:7px 0}
  .btns{display:flex;gap:8px;margin-top:10px}
  .ap{background:#0b5d3b;color:#fff;border:none;border-radius:8px;padding:10px 20px;font-family:inherit;font-size:13.5px;font-weight:600;cursor:pointer}
  .ap:hover{background:#073f2a}
  .rj{background:#fff;color:#b91c1c;border:1px solid #fca5a5;border-radius:8px;padding:10px 16px;font-family:inherit;font-size:13.5px;cursor:pointer}
  .rj:hover{background:#fef2f2}
  .ap:disabled,.rj:disabled{opacity:.5;cursor:default}
  .st{font-size:12px;border-radius:999px;padding:3px 11px;font-weight:600}
  .st.approved{background:#ecfdf5;color:#047857}
  .st.rejected{background:#fef2f2;color:#b91c1c}
  .note{font-size:12px;color:#6b7280;margin-top:6px}
  .empty{background:#fff;border:1px dashed #cbd5d1;border-radius:12px;padding:40px 20px;text-align:center;color:#6b7280}
  .toast{position:fixed;left:50%;bottom:26px;transform:translateX(-50%) translateY(16px);background:#1f2937;color:#fff;font-size:13.5px;padding:12px 20px;border-radius:9px;opacity:0;pointer-events:none;transition:.25s;z-index:99}
  .toast.show{opacity:1;transform:translateX(-50%) translateY(0)}
  .toast.err{background:#b91c1c}`;
  var st = document.createElement('style'); st.setAttribute('data-s9a', NAME);
  st.textContent = CSS.split('{{S9A_BASE}}').join(BASE); put(st);
  var HTML = `<div class="wrap">
  <div class="hd"><div class="eb">S9 정비연구소 · 관리자</div><h1>작업시간 변경요청 승인</h1></div>
  <div class="bar">
    <div class="seg">
      <button class="on" data-st="pending">대기중</button>
      <button data-st="approved">승인됨</button>
      <button data-st="rejected">거절됨</button>
    </div>
    <button class="rf" id="refresh">새로고침</button>
  </div>
  <div id="list"><div class="empty">불러오는 중...</div></div>
</div>
<div class="toast" id="toast"></div>
`;
  var tpl = document.createElement('template');
  tpl.innerHTML = HTML.split('{{S9A_BASE}}').join(BASE);
  put(tpl.content);
  var NEED = [["laborAdminKey", "작업시간 변경요청 관리자 키"]];
  /* 원본 스크립트는 아래 CODE 문자열 그대로. 키 설정이 늦게 와도(아임웹 실행 순서) 최대 6초 기다렸다가 실행 */
  var CODE = `
(function(){
  // ── 설정 ──────────────────────────────────────────────
  var FN = 'https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/labor-request';
  var ADMIN_KEY = (window.S9_CFG && window.S9_CFG.laborAdminKey) || ''; // labor-request 함수 상단 ADMIN_KEY와 동일
  // ─────────────────────────────────────────────────────
  var curSt='pending', busy=false;
  var $=function(id){return document.getElementById(id);};
  var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
  function toast(msg,err){ var t=$('toast'); t.textContent=msg; t.className='toast show'+(err?' err':''); clearTimeout(t._tm); t._tm=setTimeout(function(){t.className='toast';},2800); }
  function api(payload){ return fetch(FN,{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify(Object.assign({admin_key:ADMIN_KEY},payload))})
    .then(function(r){return r.json().then(function(d){return {ok:r.ok,d:d};});}); }
  function fmtH(v){ if(v==null) return '-'; var s=String(v); return s.replace(/\\.0$/,'')+'h'; }
  function evCls(e){ if(e==='너무 김') return 'long'; if(e==='너무 짧음') return 'short'; return 'ok'; }
  function dstr(iso){ if(!iso) return ''; var d=new Date(iso); return (d.getMonth()+1)+'/'+d.getDate()+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'); }
  function render(items){
    var el=$('list');
    if(!items||!items.length){ el.innerHTML='<div class="empty">'+(curSt==='pending'?'대기 중인 요청이 없습니다.':'내역이 없습니다.')+'</div>'; return; }
    el.innerHTML=items.map(function(r){
      var timeHtml = (r.proposed_hours!=null)
        ? '<span class="old">'+fmtH(r.current_hours)+'</span><span class="arrow">→</span><b>'+fmtH(r.proposed_hours)+'</b>'
        : '현재 '+fmtH(r.current_hours)+' <span style="color:#9ca3af">(제안시간 없음)</span>';
      var btns='';
      if(r.status==='pending'){
        btns='<div class="btns"><button class="ap" data-ap="'+r.id+'"'+(r.proposed_hours==null?' disabled title="제안 시간이 없어 자동 적용 불가 — 거절 또는 SQL 수동 처리"':'')+'>✓ 승인 (즉시 적용)</button><button class="rj" data-rj="'+r.id+'">거절</button></div>';
      } else {
        btns='<div class="note"><span class="st '+esc(r.status)+'">'+(r.status==='approved'?'승인됨':'거절됨')+'</span>'
          +(r.applied_rows!=null?(' · '+r.applied_rows+'행 적용'):'')
          +(r.apply_note?(' · '+esc(r.apply_note)):'')
          +(r.decided_at?(' · '+dstr(r.decided_at)):'')+'</div>';
      }
      return '<div class="card">'
        +'<div class="top"><span class="model">'+esc(r.model||'-')+'</span>'
        +(r.category?'<span class="cat">'+esc(r.category)+'</span>':'')
        +'<span class="date">#'+r.id+' · '+dstr(r.created_at)+'</span></div>'
        +'<div class="job">'+esc(r.work_name)+'</div>'
        +'<div class="time">'+timeHtml
        +(r.evaluation?'<span class="ev '+evCls(r.evaluation)+'">'+esc(r.evaluation)+'</span>':'')+'</div>'
        +(r.comment?'<div class="cmt">'+esc(r.comment)+'</div>':'')
        +btns+'</div>';
    }).join('');
  }
  function load(){
    $('list').innerHTML='<div class="empty">불러오는 중...</div>';
    api({action:'list',status:curSt}).then(function(x){
      if(!x.ok){ toast(x.d&&x.d.error||'조회 실패',1); $('list').innerHTML='<div class="empty">조회 실패 — 새로고침 해보세요.</div>'; return; }
      render(x.d.items||[]);
    }).catch(function(e){ toast('네트워크 오류: '+e,1); });
  }
  document.querySelectorAll('.seg button').forEach(function(b){
    b.onclick=function(){ document.querySelectorAll('.seg button').forEach(function(x){x.classList.toggle('on',x===b);});
      curSt=b.dataset.st; load(); };
  });
  $('refresh').onclick=load;
  document.addEventListener('click',function(e){
    var ap=e.target.closest&&e.target.closest('[data-ap]');
    var rj=e.target.closest&&e.target.closest('[data-rj]');
    if(!ap&&!rj) return;
    if(busy) return; busy=true;
    var id=+((ap||rj).dataset.ap||(ap||rj).dataset.rj);
    var act=ap?'approve':'reject';
    if(rj&&!confirm('#'+id+' 요청을 거절할까요?')){ busy=false; return; }
    (ap||rj).disabled=true;
    api({action:act,id:id}).then(function(x){
      busy=false;
      if(x.ok){ toast(ap?('✓ 승인 완료 — '+(x.d.note||x.d.applied+'행 적용')):'거절 처리됨'); load(); }
      else { toast(x.d&&x.d.error||'처리 실패',1); (ap||rj).disabled=false; }
    }).catch(function(e){ busy=false; toast('오류: '+e,1); (ap||rj).disabled=false; });
  });
  load();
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

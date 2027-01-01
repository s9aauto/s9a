/* XIO 전용 진단기 온라인 과정 (@@BRAND@@) — jsDelivr 로더 (tools/build_xio.py · tools/rewrap_xio.py 가 tools/xio_loader.js 로 만듦, 직접 고치지 마세요)
   아임웹 페이지 코드 위젯:
     <div id="s9xio-@@BRAND@@"></div>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/xio/@@BRAND@@.js"></script>
   화면만 공개 저장소에 있고, 강의 영상 번호·문제·정답은 Supabase 함수 xio-course 가 권한을 확인한 뒤에만 보냅니다.
   권한 확인 (2027-01-02 부터 S9 회원 로그인):
     · 게시판 좌측 「내 기여 카드」의 S9 로그인과 같은 로그인입니다(같은 저장 자리 s9_member_session_v1). 이 파일은 로그인 토큰만 서버에 보내고,
       누구인지·수강권이 있는지는 서버가 확인합니다. 수강권은 과정 결제가 확인되면(s9-pay) 결제한 계정에 자동으로 들어갑니다.
     · 수강권이 있으면 「교육생 확인」(이름·휴대폰 뒷자리) 없이 바로 열리고, 진도는 서버가 알려 준 교육생 번호(s9:회원번호)로 저장됩니다.
     · 로그인 전: 로그인 안내. 좌측 카드가 보이는 화면에서는 [S9 로그인]이 카드의 로그인을 열고(카드가 가로챔 — data-s9-login),
       카드가 없는 화면(좁은 화면)에서는 이 자리에서 로그인합니다(처음 비밀번호 바꾸기 · 비밀번호 다시 정하기 포함).
     · 수강권이 없는 계정: 결제 안내와 「결제했어요 · 결제 확인」(s9-pay 의 check — 좌측 카드와 같은 호출)
   예전 방식(위젯의 data-token)은 서버에서 그 과정의 토큰이 켜져 있을 때만 통합니다(그때는 예전처럼 「교육생 확인」 화면이 나옵니다). */
(function(){
  'use strict';
  var BRAND=/*@brand*/"bmw"/*@*/, TITLE=/*@title*/"BMW 전용진단기 기본과정"/*@*/, URL_PAY=/*@pay*/"https://s9a.co.kr/1524/?idx=320"/*@*/;
  var ROOT='s9xio-'+BRAND;
  var SB='https://sdzcpjogqvhqkrbvzoxx.supabase.co', KEY='sb_publishable_LyJzLPc51UEWHtPtLJqqIg_ugA1D_78';   // 다른 페이지 파일(side.js · cases.app.js)에 이미 들어 있는 공개 값
  var FUNC=SB+'/functions/v1/xio-course', FN_PAY=SB+'/functions/v1/s9-pay', URL_ASK='https://pf.kakao.com/_xnmmjxj/chat', LS='s9_member_session_v1';
  var cs=document.currentScript;
  var root=document.getElementById(ROOT);
  if(!root){ root=document.createElement('div'); root.id=ROOT; (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(root, cs||null); }
  if(root.getAttribute('data-s9-done')) return; root.setAttribute('data-s9-done','1');
  var token=(root.getAttribute('data-token')||'').trim();
  var HTML=/*@html*/""/*@*/;
  /* iframe 안에서 쓰는 도우미: (1) 화면 전환 때 바깥 페이지를 과정 화면 위쪽으로 올림
     (2) Vimeo 영상이 끝나면 알려 줌(시청 완료 → 강의 시험) */
  var HELP="(function(){var fe=window.frameElement;if(fe){window.scrollTo=function(a,b){try{var y=(a&&typeof a==='object')?(a.top||0):(+b||0);var P=fe.ownerDocument.defaultView;var t=fe.getBoundingClientRect().top+y;if(t<0||t>P.innerHeight*0.5){P.scrollTo({top:Math.max(0,P.pageYOffset+t-140),behavior:'smooth'});}}catch(e){}};}"
   +"var cur=null;function hook(){if(!cur)return;['ended','timeupdate'].forEach(function(n){try{cur.f.contentWindow.postMessage(JSON.stringify({method:'addEventListener',value:n}),'*');}catch(e){}});}"
   +"window.addEventListener('message',function(e){if(!cur||!/^https:\\/\\/player\\.vimeo\\.com$/.test(e.origin)||e.source!==cur.f.contentWindow)return;var d=e.data;if(typeof d==='string'){try{d=JSON.parse(d);}catch(x){return;}}if(!d||!d.event)return;if(d.event==='ready'){hook();return;}"
   +"var x=d.data||{};var end=d.event==='ended'||(d.event==='timeupdate'&&x.duration>30&&(x.duration-x.seconds<=1.5||x.percent>=0.99));if(end&&!cur.done){cur.done=true;try{cur.cb();}catch(y){}}});"
   +"window.__s9VimeoEnd=function(f,cb){if(!f)return;cur={f:f,cb:cb,done:false};f.addEventListener('load',function(){setTimeout(hook,300);});hook();};})();";

  // ── S9 회원 로그인 (정비제원·정비사례 화면의 S9Member 와 같은 방식, 같은 저장 키). 이미 있으면 그것을 쓴다 ──
  //   좌측 카드는 이 값이 있는 페이지를 「S9 로그인을 쓰는 화면」으로 보고, 카드에서 로그인·로그아웃·비밀번호 바꾸기를 마치면 페이지를 새로 불러온다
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
  var M=window.S9Member;
  window.S9Xio={ brand:BRAND, title:TITLE };   // 좌측 카드가 이 페이지가 강의실임을 알고 로그인 전 문구를 맞춘다

  // ── 모양: 사이트 공통 모양(단추·입력 칸)에 덮이지 않게 모든 규칙을 자리(#s9xio-…) 아래에 두고, 이름 앞에 s9xg- 를 붙인다 ──
  var P='#'+ROOT;
  var CSS=[
    P+' .s9xg{display:block;box-sizing:border-box;max-width:560px;margin:36px auto 56px;padding:0 0 26px;border:1px solid #dfe5e1;border-radius:12px;background:#fff;text-align:left;font:15px/1.65 Pretendard,-apple-system,BlinkMacSystemFont,"Malgun Gothic","맑은 고딕",sans-serif;color:#1b2521;letter-spacing:0;word-break:keep-all;overflow-wrap:anywhere;overflow:hidden}',
    P+' .s9xg *{box-sizing:border-box;font-family:inherit;letter-spacing:0}',
    P+' .s9xg>*{margin-left:26px;margin-right:26px}',
    P+' .s9xg-bar{display:flex;height:5px;margin:0 0 22px;padding:0}',
    P+' .s9xg-bar span{display:block;flex:1 1 0;height:5px}',
    P+' .s9xg-bar span:nth-child(1){background:#0F3D2E}',
    P+' .s9xg-bar span:nth-child(2){background:#1A5A43}',
    P+' .s9xg-bar span:nth-child(3){background:#C6A15B}',
    P+' .s9xg-eb{display:block;margin-top:0;margin-bottom:2px;padding:0;font-size:12px;line-height:1.5;font-weight:700;color:#7a5410}',
    P+' .s9xg-ti{display:block;margin-top:0;margin-bottom:12px;padding:0;font-size:21px;line-height:1.35;font-weight:800;color:#0F3D2E}',
    P+' .s9xg-p{display:block;margin-top:0;margin-bottom:8px;padding:0;font-size:15px;line-height:1.65;color:#1b2521}',
    P+' .s9xg-ul{display:block;margin-top:0;margin-bottom:10px;padding:0 0 0 18px;list-style:disc;font-size:13.5px;line-height:1.65;color:#5b6660}',
    P+' .s9xg-ul li{display:list-item;margin:0;padding:0;list-style:disc}',
    P+' .s9xg-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;margin-bottom:0;padding:0}',
    P+' .s9xg-btn{display:inline-flex;align-items:center;justify-content:center;flex:1 1 180px;width:auto;height:auto;min-height:46px;float:none;margin:0;padding:10px 14px;border:1px solid #0F3D2E;border-radius:10px;background:#0F3D2E;color:#fff;font-size:15px;line-height:1.4;font-weight:700;text-align:center;text-decoration:none;text-transform:none;text-indent:0;text-shadow:none;white-space:normal;vertical-align:baseline;box-shadow:none;opacity:1;cursor:pointer}',
    P+' .s9xg-btn:hover{background:#1A5A43;border-color:#1A5A43;color:#fff;text-decoration:none}',
    P+' .s9xg-btn.s9xg-line{background:#fff;color:#0F3D2E}',
    P+' .s9xg-btn.s9xg-line:hover{background:#f1f6f3;border-color:#0F3D2E;color:#0F3D2E}',
    P+' .s9xg-btn[disabled]{opacity:.55;cursor:default}',
    P+' .s9xg-form{display:block;margin-top:0;margin-bottom:0;padding:0}',
    P+' .s9xg-form .s9xg-btn{display:flex;width:100%;margin:14px 0 0}',
    P+' .s9xg-lb{display:block;margin:12px 0 4px;padding:0;font-size:13px;line-height:1.4;font-weight:700;color:#5b6660}',
    P+' .s9xg-lb span{font-weight:400;color:#8a948f}',
    P+' .s9xg-in{display:block;width:100%;height:46px;min-height:0;float:none;margin:0;padding:0 12px;border:1px solid #cfd8d3;border-radius:8px;background:#fff;color:#1b2521;font-size:16px;line-height:44px;text-align:left;text-transform:none;text-indent:0;box-shadow:none;opacity:1;outline:0}',
    P+' .s9xg-in:focus{border-color:#0F3D2E;box-shadow:0 0 0 2px rgba(15,61,46,.15)}',
    P+' .s9xg-in[disabled]{background:#f1f6f3;color:#5b6660}',
    P+' .s9xg-er{display:block;margin-top:8px;margin-bottom:0;padding:0;font-size:13.5px;line-height:1.5;color:#b42318}',
    P+' .s9xg-er:empty{display:none}',
    P+' .s9xg-msg{display:block;margin-top:8px;margin-bottom:0;padding:0;font-size:13.5px;line-height:1.5;color:#33423b}',
    P+' .s9xg-msg:empty{display:none}',
    P+' .s9xg-note{display:block;margin-top:14px;margin-bottom:0;padding:12px 0 0;border-top:1px solid #eef2ef;font-size:13px;line-height:1.6;color:#5b6660}',
    P+' .s9xg-note a,'+P+' .s9xg-lk{display:inline;width:auto;height:auto;min-height:0;float:none;margin:0;padding:0;border:0;border-radius:0;background:none;color:#0F3D2E;font-size:13px;line-height:1.6;font-weight:700;text-align:left;text-decoration:underline;text-transform:none;text-indent:0;text-shadow:none;white-space:nowrap;vertical-align:baseline;box-shadow:none;opacity:1;cursor:pointer}',
    P+' .s9xg-ft{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:14px 0 0;padding:12px 0 0;border-top:1px solid #eef2ef}',
    P+' .s9xg-btn:focus-visible,'+P+' .s9xg-lk:focus-visible,'+P+' .s9xg-note a:focus-visible{outline:2px solid #0F3D2E;outline-offset:2px}',
    P+' .s9xg-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 14px;box-sizing:border-box;margin:0;padding:9px 14px;border:1px solid #dfe5e1;border-bottom:0;border-radius:10px 10px 0 0;background:#f1f6f3;font:13.5px/1.5 Pretendard,-apple-system,BlinkMacSystemFont,"Malgun Gothic","맑은 고딕",sans-serif;color:#33423b;letter-spacing:0;word-break:keep-all}',
    P+' .s9xg-top b{font-weight:700;color:#0F3D2E}',
    P+' .s9xg-top .s9xg-lk{font-weight:400;color:#5b6660}',
    P+' .s9xg-wait{display:block;margin:0;padding:40px 16px;text-align:center;font:15px/1.6 sans-serif;color:#555}',
    '@media (max-width:600px){'+P+' .s9xg{margin:18px 10px 36px}'+P+' .s9xg>*{margin-left:18px;margin-right:18px}'+P+' .s9xg-ti{font-size:19px}}'
  ].join('\n');
  if(!document.querySelector('style[data-s9xg-css="'+BRAND+'"]')){ var st=document.createElement('style'); st.setAttribute('data-s9xg-css',BRAND); st.textContent=CSS; (document.head||document.documentElement).appendChild(st); }

  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function kdate(x){ var t=(x instanceof Date?x:new Date(x)).getTime(); return isFinite(t)?new Date(t+9*3600000).toISOString().slice(0,10):''; }   // 한국 날짜 YYYY-MM-DD
  function cleanName(s){ return String(s==null?'':s).replace(/[<>&"'`\\]/g,' ').replace(/\s+/g,' ').trim().slice(0,40); }
  var MSG={ network:'연결이 고르지 않아요. 잠시 뒤에 다시 해 주세요.', later:'지금은 강의실을 열지 못했어요. 잠시 뒤에 다시 열어 주세요.', expired:'로그인 시간이 지났어요. 다시 로그인해 주세요.' };

  // ── 화면 ──
  //   view: wait(여는 중) · login(로그인 안내) · form(이 자리 로그인) · pw(처음 비밀번호 바꾸기) · rs1/rs2(비밀번호 다시 정하기) · grant(수강권 없음) · error · open(강의실)
  var S={ view:'', msg:'', busy:false, note:'', ended:'', rmail:'', rver:false, payTried:false, seq:0, sig:'' };
  function sigNow(){ try{ var x=JSON.parse(localStorage.getItem(LS)||'null'); return (x&&typeof x.a==='string'&&x.a)?'1|'+String(x.m||''):''; }catch(e){ return ''; } }
  function head(){ return '<div class="s9xg-bar" aria-hidden="true"><span></span><span></span><span></span></div><span class="s9xg-eb">수강생 전용 강의실</span><h2 class="s9xg-ti">'+esc(TITLE)+'</h2>'; }
  function er(){ return '<span class="s9xg-er" role="alert" data-err>'+esc(S.msg)+'</span>'; }
  function askLink(t){ return '<a href="'+URL_ASK+'" target="_blank" rel="noopener">'+t+'</a>'; }
  function html(){
    var v=S.view, mail=M.email(), dis=S.busy?' disabled':'';
    if(v==='login') return head()
      +'<span class="s9xg-p">과정을 결제한 계정으로 <b>S9 로그인</b>하면 강의실이 바로 열립니다.</span>'
      +'<ul class="s9xg-ul"><li>아이디는 결제할 때 쓴 사이트 가입 이메일입니다.</li><li>처음 비밀번호는 가입하신 휴대폰 번호 뒤 네 자리이고, 처음 로그인할 때 새 비밀번호로 바꿉니다.</li><li>결제는 5분 안에 자동으로 확인됩니다.</li></ul>'+er()
      +'<div class="s9xg-row"><button type="button" class="s9xg-btn" data-s9-login data-x="login">S9 로그인</button><a class="s9xg-btn s9xg-line" data-pay href="'+URL_PAY+'" target="_blank" rel="noopener">과정 결제하기</a></div>'
      +'<span class="s9xg-note">로그인이 안 되면 '+askLink('카카오톡으로 문의')+'해 주세요.</span>';
    if(v==='form') return head()
      +'<form class="s9xg-form" novalidate data-xf="login">'
      +'<span class="s9xg-p">정비제원·정비사례와 같은 S9 회원 계정이에요. 사이트 로그인과는 따로예요.</span>'
      +'<span class="s9xg-p">처음 비밀번호는 가입하신 휴대폰 번호 뒤 네 자리예요.</span>'
      +'<label class="s9xg-lb" for="s9xg-e">아이디(이메일)</label><input class="s9xg-in" id="s9xg-e" type="email" name="e" autocomplete="username" required>'
      +'<label class="s9xg-lb" for="s9xg-p">비밀번호</label><input class="s9xg-in" id="s9xg-p" type="password" name="p" autocomplete="current-password" required>'+er()
      +'<button type="submit" class="s9xg-btn"'+dis+'>로그인</button>'
      +'<div class="s9xg-ft"><button type="button" class="s9xg-lk" data-x="forgot">비밀번호가 기억나지 않아요</button><button type="button" class="s9xg-lk" data-x="back">닫기</button></div></form>';
    if(v==='pw') return head()
      +'<form class="s9xg-form" novalidate data-xf="pw">'
      +'<span class="s9xg-p">처음 비밀번호 상태예요. 새 비밀번호(6자 이상)를 정하면 강의실이 열립니다.</span>'
      +'<label class="s9xg-lb" for="s9xg-n1">새 비밀번호</label><input class="s9xg-in" id="s9xg-n1" type="password" name="p" autocomplete="new-password" required>'
      +'<label class="s9xg-lb" for="s9xg-n2">한 번 더</label><input class="s9xg-in" id="s9xg-n2" type="password" name="q" autocomplete="new-password" required>'+er()
      +'<button type="submit" class="s9xg-btn"'+dis+'>비밀번호 바꾸기</button>'
      +'<div class="s9xg-ft"><span>'+esc(mail)+'</span><button type="button" class="s9xg-lk" data-x="logout">로그아웃</button></div></form>';
    if(v==='rs1') return head()
      +'<form class="s9xg-form" novalidate data-xf="rs1">'
      +'<span class="s9xg-p">S9 로그인에 쓰는 이메일로 인증번호를 보내 드려요. 그 번호를 넣으면 새 비밀번호를 정할 수 있어요.</span>'
      +'<label class="s9xg-lb" for="s9xg-re">아이디(이메일)</label><input class="s9xg-in" id="s9xg-re" type="email" name="e" autocomplete="username" required value="'+esc(S.rmail)+'">'+er()
      +'<button type="submit" class="s9xg-btn"'+dis+'>인증번호 받기</button>'
      +'<div class="s9xg-ft"><button type="button" class="s9xg-lk" data-x="havecode">인증번호가 있어요</button><button type="button" class="s9xg-lk" data-x="toform">로그인으로</button></div></form>'
      +'<span class="s9xg-note">메일이 오지 않으면 '+askLink('카카오톡으로 문의')+'해 주세요.</span>';
    if(v==='rs2') return head()
      +'<form class="s9xg-form" novalidate data-xf="rs2">'
      +'<span class="s9xg-p" data-rmail>'+esc(S.rmail)+' 주소로 받은 인증번호를 넣어 주세요. S9 로그인에 등록된 주소가 아니면 메일이 가지 않아요.</span>'
      +'<label class="s9xg-lb" for="s9xg-rc">인증번호</label><input class="s9xg-in" id="s9xg-rc" type="text" name="c" inputmode="numeric" autocomplete="one-time-code" maxlength="12" required'+(S.rver?' disabled':'')+'>'
      +'<label class="s9xg-lb" for="s9xg-r1">새 비밀번호 <span>(6자 이상)</span></label><input class="s9xg-in" id="s9xg-r1" type="password" name="p" autocomplete="new-password" required>'
      +'<label class="s9xg-lb" for="s9xg-r2">한 번 더</label><input class="s9xg-in" id="s9xg-r2" type="password" name="q" autocomplete="new-password" required>'+er()
      +'<button type="submit" class="s9xg-btn"'+dis+'>비밀번호 바꾸기</button>'
      +'<div class="s9xg-ft"><button type="button" class="s9xg-lk" data-x="resend">인증번호 다시 받기</button><button type="button" class="s9xg-lk" data-x="rcancel">취소</button></div></form>';
    if(v==='grant'){
      var ended=S.ended?kdate(S.ended):'';
      return head()
        +'<span class="s9xg-p" data-why>'+(mail?'<b>'+esc(mail)+'</b> 계정':'이 계정')+(ended?'의 수강 기간이 <b>'+esc(ended)+'</b>에 끝났습니다. 재수강은 문의해 주세요.':'에는 이 과정의 수강 권한이 없습니다.')+'</span>'
        +'<span class="s9xg-p">과정을 결제하면 결제한 계정에 수강 권한이 자동으로 들어옵니다(5분 안).</span>'+er()
        +'<div class="s9xg-row"><a class="s9xg-btn" data-pay href="'+URL_PAY+'" target="_blank" rel="noopener">과정 결제하기</a><button type="button" class="s9xg-btn s9xg-line" data-x="paycheck"'+dis+'>결제했어요 · 결제 확인</button></div>'
        +'<span class="s9xg-msg" role="status" data-paymsg>'+esc(S.note)+'</span>'
        +'<span class="s9xg-note">다른 계정으로 결제하셨다면 그 계정으로 다시 로그인해 주세요. <button type="button" class="s9xg-lk" data-x="logout">로그아웃</button> · '+askLink('카카오톡 문의')+'</span>';
    }
    if(v==='error') return head()+er()+'<div class="s9xg-row"><button type="button" class="s9xg-btn s9xg-line" data-x="retry">다시 열기</button></div>';
    return '';
  }
  function show(view, msg, focus){
    S.view=view; S.msg=msg||''; S.busy=false; S.sig=sigNow();
    if(view==='wait'){ root.innerHTML='<div class="s9xg-wait">강의를 불러오는 중입니다…</div>'; return; }
    root.innerHTML='<div id="s9-xio-'+BRAND+'-page" class="s9xg" data-view="'+view+'">'+html()+'</div>';   // 자리 이름(s9-…-page)과 data-s9-login: 좌측 카드가 이 단추를 자기 로그인으로 가로채는 표시
    if(focus){ var f=root.querySelector(focus); if(f){ try{ f.focus({ preventScroll:true }); }catch(e){} } }
  }
  function setErr(msg, keepBusy){
    S.msg=msg||''; if(!keepBusy) S.busy=false;
    var el=root.querySelector('[data-err]'); if(el) el.textContent=S.msg;
    var bs=root.querySelectorAll('form button[type="submit"], [data-x="paycheck"]'); for(var i=0;i<bs.length;i++) bs[i].disabled=!!S.busy;
  }
  function reload(){ try{ window.location.reload(); }catch(e){ start(); } }   // 로그인 상태가 바뀌면 페이지를 새로 불러 좌측 카드와 맞춘다

  // ── 강의실 열기 ──
  function topbar(j, name){
    var until=(typeof j.until==='string'&&j.until)?kdate(j.until):'', left=until?Math.round((Date.parse(until)-Date.parse(kdate(new Date())))/86400000):0;
    var t=until?'수강 기간 '+until+'까지 ('+(left>0?left+'일 남음':'오늘까지')+')':(j.ops?'운영진 계정으로 열람 중':'');
    var bar=document.createElement('div'); bar.className='s9xg-top'; bar.setAttribute('data-top','');
    bar.innerHTML='<span><b>'+esc(name)+'</b> 님'+(t?' · <span data-period>'+esc(t)+'</span>':'')+'</span><button type="button" class="s9xg-lk" data-x="logout">로그아웃</button>';
    return bar;
  }
  function open(j){
    var stu=(j.via==='member'&&j.student&&typeof j.student==='object'&&typeof j.student.id==='string'&&j.student.id)?j.student:null;
    var name=stu?(cleanName(stu.name)||'S9 회원'):'';
    var inject='<script>window.__S9XIO='+JSON.stringify(j.data).replace(/<\//g,'<\\/')+';';
    // 회원 로그인으로 열린 경우: 서버가 알려 준 교육생 번호·이름을 넘겨 「교육생 확인」을 건너뛴다(원본 화면의 IMWEB_MEMBER 자리). 예전 로그아웃 표시는 지운다
    if(stu) inject+='try{sessionStorage.removeItem("s9-signout");}catch(e){}window.IMWEB_MEMBER='+JSON.stringify({ id:stu.id, name:name }).replace(/<\//g,'<\\/')+';';
    inject+='<\/script><script>'+HELP+'<\/script>';
    if(stu) inject+='<style>#btnLogout{display:none!important}</style>';   // 로그아웃은 위쪽 줄(또는 좌측 카드)에서 한다
    var doc=HTML.replace(/<script>/, function(){ return inject+'<script>'; });
    var f=document.createElement('iframe');
    f.setAttribute('title','XIO 온라인 과정');
    f.setAttribute('allow','autoplay; fullscreen; picture-in-picture');
    f.setAttribute('allowfullscreen','');
    f.style.cssText='width:100%;border:0;display:block;min-height:600px';
    S.view='open'; S.msg=''; S.busy=false; S.sig=sigNow();
    root.innerHTML=''; if(stu) root.appendChild(topbar(j, name)); root.appendChild(f);
    f.srcdoc=doc;
    var fit=function(){ try{ var d=f.contentDocument; if(d&&d.documentElement){ f.style.height=Math.max(600,d.documentElement.scrollHeight)+'px'; } }catch(e){} };
    f.addEventListener('load',function(){ fit(); try{ new ResizeObserver(fit).observe(f.contentDocument.documentElement); }catch(e){ setInterval(fit,1000); } });
  }
  // 서버에 묻기: 로그인 토큰(있으면)과 예전 페이지 토큰(있으면)만 보낸다. 이메일·이름은 보내지 않는다
  function ask(){
    return Promise.resolve().then(function(){ return M.token(); }).then(function(t){
      if(!t&&!token) return { st:403, j:{ need:'login' }, had:false };
      var b={ brand:BRAND }; if(t) b.session=t; if(token) b.token=token;
      return fetch(FUNC,{ method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify(b) }).then(function(r){
        return r.json().then(function(j){ return { st:r.status, j:(j&&typeof j==='object')?j:{}, had:!!t }; }, function(){ return { st:r.status, j:{}, had:!!t }; }); });
    });
  }
  function start(note){
    var my=++S.seq; show('wait');
    ask().then(function(res){
      if(my!==S.seq) return;
      var j=res.j||{};
      if(res.st===200&&j.data){ open(j); return; }
      if(j.need==='pw'){ show('pw', '', 'input[name="p"]'); return; }
      if(j.need==='grant'){ S.ended=(typeof j.ended==='string')?j.ended:''; S.note=note||''; show('grant'); return; }
      if(j.need==='login'||res.st===403){ show('login', (res.had||M.signedIn())?MSG.expired:''); return; }
      show('error', (typeof j.message==='string'&&j.message)?j.message:(res.st===429?'요청이 많아요. 잠시 뒤에 다시 열어 주세요.':MSG.later));
    }, function(){ if(my===S.seq) show('error', MSG.network); });
  }
  function payCheck(){   // 결제 확인: 좌측 카드·정비사례 화면과 같은 호출(아무것도 안 실음). 서버가 주문을 조회해 결제가 확인된 계정에 수강권을 넣는다
    return fetch(FN_PAY,{ method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify({ action:'check' }) }).then(function(r){
      return r.json().then(function(d){ return (r.ok&&d&&typeof d==='object'&&!d.error&&d.ready!==false)?(d.throttled?'wait':'ok'):'off'; }, function(){ return 'off'; });
    }, function(){ return 'fail'; });
  }
  function fv(f,n){ var el=f.querySelector('[name="'+n+'"]'); return el?String(el.value||''):''; }

  root.addEventListener('submit', function(e){
    var f=e.target, kind=f&&f.getAttribute&&f.getAttribute('data-xf'); if(!kind) return; e.preventDefault();
    if(S.busy) return;
    if(kind==='login'){
      var mail=fv(f,'e').trim().toLowerCase(), pw=fv(f,'p');
      if(!mail||!pw){ setErr('아이디(이메일)와 비밀번호를 적어 주세요.'); return; }
      S.busy=true; setErr('', true);
      M.login(mail, pw).then(function(r){
        if(r.ok){ reload(); return; }
        if(S.payTried){ setErr(r.msg); return; }
        // 방금 결제한 분: 결제 확인을 한 번 돌리고(계정·수강권이 만들어짐) 다시 로그인한다. 페이지당 한 번만 (좌측 카드의 로그인과 같은 동작)
        S.payTried=true;
        return payCheck().then(function(p){
          if(p!=='ok'){ setErr(r.msg); return; }
          return M.login(mail, pw).then(function(r2){ if(r2.ok){ reload(); return; } setErr(r2.msg); });
        });
      }).catch(function(){ setErr(MSG.network); });
    } else if(kind==='pw'){
      var p1=fv(f,'p'), p2=fv(f,'q');
      if(p1.length<6){ setErr('새 비밀번호는 6자 이상으로 정해 주세요.'); return; }
      if(p1!==p2){ setErr('두 칸의 비밀번호가 서로 달라요.'); return; }
      S.busy=true; setErr('', true);
      M.setPassword(p1).then(function(r){ if(r.ok){ reload(); return; } setErr(r.msg); }).catch(function(){ setErr(MSG.network); });
    } else if(kind==='rs1'){
      var rm=fv(f,'e').trim().toLowerCase();
      if(!rm){ setErr('아이디(이메일)를 적어 주세요.'); return; }
      S.rmail=rm; S.rver=false; S.busy=true; setErr('', true);
      M.recover(rm).then(function(r){ if(r.ok){ show('rs2', '', 'input[name="c"]'); return; } setErr(r.msg); }).catch(function(){ setErr(MSG.network); });
    } else if(kind==='rs2'){
      var code=fv(f,'c').replace(/\D/g,''), n1=fv(f,'p'), n2=fv(f,'q');
      if(!S.rver&&!code){ setErr('메일로 받은 인증번호를 적어 주세요.'); return; }
      if(n1.length<6){ setErr('새 비밀번호는 6자 이상으로 정해 주세요.'); return; }
      if(n1!==n2){ setErr('두 칸의 비밀번호가 서로 달라요.'); return; }
      S.busy=true; setErr('', true);
      var setPw=function(){ return M.setPassword(n1).then(function(r){ if(r.ok){ S.rver=false; S.rmail=''; reload(); return; } setErr(r.msg); }); };
      if(S.rver){ setPw().catch(function(){ setErr(MSG.network); }); return; }   // 인증번호는 이미 확인됨(번호는 한 번만 쓸 수 있다) → 새 비밀번호만 다시
      M.verifyCode(S.rmail, code).then(function(r){
        if(r.ok){ S.rver=true; var ci=f.querySelector('[name="c"]'); if(ci) ci.disabled=true; return setPw(); }
        setErr(r.msg);
      }).catch(function(){ setErr(MSG.network); });
    }
  });
  root.addEventListener('click', function(e){
    var b=e.target&&e.target.closest&&e.target.closest('[data-x]'); if(!b||!root.contains(b)) return; var x=b.getAttribute('data-x');
    if(x==='login') show('form', '', 'input[name="e"]');          // 좌측 카드가 보이는 화면에서는 카드가 이 누름을 먼저 받아 자기 로그인을 연다(여기까지 오지 않음)
    else if(x==='back') show('login');
    else if(x==='toform') show('form', '', 'input[name="e"]');
    else if(x==='forgot'){ var fe=root.querySelector('form[data-xf="login"] [name="e"]'); S.rmail=fe?String(fe.value||'').trim().toLowerCase():''; S.rver=false; show('rs1', '', 'input[name="e"]'); }
    else if(x==='havecode'){ var he=root.querySelector('form[data-xf="rs1"] [name="e"]'), hm=he?String(he.value||'').trim().toLowerCase():''; if(!hm){ setErr('아이디(이메일)를 먼저 적어 주세요.'); return; } S.rmail=hm; S.rver=false; show('rs2', '', 'input[name="c"]'); }
    else if(x==='resend'){ if(!S.rver) show('rs1', '', 'input[name="e"]'); }
    else if(x==='rcancel'){ if(S.rver){ S.rver=false; Promise.resolve(M.logout()).then(reload, reload); } else show('login'); }   // 인증번호만 확인하고 그만두면 로그인된 채로 두지 않는다
    else if(x==='logout'){ if(S.busy) return; S.busy=true; Promise.resolve(M.logout()).then(reload, reload); }
    else if(x==='retry') start();
    else if(x==='paycheck'){
      if(S.busy) return; S.busy=true; b.disabled=true;
      var say=function(t){ S.note=t; var m=root.querySelector('[data-paymsg]'); if(m) m.textContent=t; };
      say('결제를 확인하는 중…');
      payCheck().then(function(p){
        if(p==='off'){ S.busy=false; b.disabled=false; say('결제 자동 확인은 준비 중이에요. 담당자가 결제를 확인한 뒤 열어 드려요.'); return; }
        if(p==='fail'){ S.busy=false; b.disabled=false; say('지금은 확인하지 못했어요. 잠시 뒤에 다시 눌러 주세요.'); return; }
        start(p==='wait'?'방금 확인한 내용이에요. 결제 직후라면 1분쯤 뒤에 다시 눌러 주세요.':'결제 확인을 마쳤어요. 이 계정의 결제가 아직 보이지 않아요 — 결제한 계정이 맞는지 확인해 주세요.');
      });
    }
  });
  // 로그인 상태가 바뀌면(좌측 카드·다른 탭에서 로그인/로그아웃) 안내 화면을 다시 묻는다. 강의실이 열려 있거나 이 자리에서 무언가 적는 중에는 건드리지 않는다
  function watch(){ if(S.busy||(S.view!=='login'&&S.view!=='grant'&&S.view!=='error')) return; if(sigNow()!==S.sig) start(); }
  setInterval(watch, 1500);
  window.addEventListener('storage', function(e){ if(!e||!e.key||e.key===LS) watch(); });

  start();
})();

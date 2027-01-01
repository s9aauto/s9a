/* S9 게시판 좌측 칸 — 내 기여 카드 v1 (2027-01-01)
   자리: 증상별 게시판 페이지의 좌측 칸(코드 위젯 2줄) → 로더 side.js → 이 파일
   · 로그인 전: 「S9 로그인」 단추 (정비제원·검수함과 같은 S9 회원 계정, 같은 저장 자리 s9_member_session_v1)
   · 로그인 뒤: 내 기여 — 작업일지(S9지점) · 작업시간 제안 · 제원정보 업로드 · 정비사례 · XIO 이수(운영자가 이어 준 경우)
   · 운영진: 검수 대기 · 계정 수 · 「회원 기여 현황 열기」
   · 보기만 하는 화면이다. 이 파일이 서버에 보내는 것은 로그인·비밀번호 바꾸기(Supabase 로그인 서버)와
     내 건수를 묻는 호출(member-profile 의 my_card, 로그인 토큰만 보냄)뿐이다. 이메일·회원번호·역할을 보내지 않는다
   · 받은 건수는 5분 동안 브라우저에 두었다가 다시 쓴다(s9_side_card_v1). 로그아웃하면 지운다
   · 좌측 칸이 숨겨지는 좁은 화면(아임웹이 991px 이하에서 숨김)에서는 서버를 부르지 않는다. 칸이 보이게 되면 그때 부른다
   · 이 파일에는 키가 없다. Supabase 주소와 공개 키는 로더(side.js)가 속성(data-sb, data-key)으로 넘긴다 */
(function(){
  'use strict';
  var cs=document.currentScript||document.querySelector('script[data-s9side-app]');
  var box=document.getElementById('s9-side');
  if(!cs||!box||box.getAttribute('data-s9side-on')) return;
  var SB=String(cs.getAttribute('data-sb')||'').replace(/\/+$/,''), KEY=String(cs.getAttribute('data-key')||'');
  if(!SB||!KEY) return;
  box.setAttribute('data-s9side-on','1');
  if(!/(^|\s)s9side(\s|$)/.test(box.className||'')) box.className=(box.className?box.className+' ':'')+'s9side';
  var FN=SB+'/functions/v1/member-profile';
  var LS='s9_member_session_v1', LS_PW='s9_member_mustpw', LS_CARD='s9_side_card_v1', KEEP_MS=5*60*1000;
  var URL_WORKLOG='https://s9a.co.kr/worklog', URL_CONTRIB='https://s9a.co.kr/s9team?view=contrib';

  // 사이트 공통 모양(단추·입력 칸 초기화)에 덮이지 않게 모든 규칙을 #s9-side.s9side 아래에 둔다
  // 위 여백 20px: 아임웹 좌측 칸은 섹션 맨 위에 붙어 시작한다. 본문 쪽 첫 위젯(다이어그램으로 돌아가기 단추)의 윗선과 맞춘다
  var P='#s9-side.s9side';
  var css=[
    P+'{display:block;box-sizing:border-box;width:100%;max-width:260px;margin:20px 0 16px;padding:0;text-align:left;font:13px/1.5 Pretendard,-apple-system,BlinkMacSystemFont,"Malgun Gothic","맑은 고딕",sans-serif;color:#1b2521;letter-spacing:0;word-break:keep-all;overflow-wrap:anywhere}',
    P+' *{box-sizing:border-box;font-family:inherit;letter-spacing:0}',
    P+' .s9side-card{display:block;margin:0;padding:12px;border:1px solid #dfe5e1;border-radius:12px;background:#fff}',
    P+' .s9side-hd{display:flex;align-items:center;justify-content:space-between;gap:6px;margin:0 0 4px;padding:0}',
    P+' .s9side-ti{margin:0;padding:0;font-size:14px;line-height:1.4;font-weight:700;color:#0F3D2E}',
    P+' .s9side-tag{display:inline-block;margin:0;padding:1px 7px;border-radius:999px;font-size:11px;line-height:1.5;font-weight:700;white-space:nowrap}',
    P+' .s9side-tag.br{background:#e6f1eb;color:#0F3D2E}',
    P+' .s9side-tag.op{background:#f6ead2;color:#7a5410}',
    P+' .s9side-nm{display:block;margin:0 0 6px;padding:0;font-size:12px;line-height:1.4;color:#5b6660;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    P+' .s9side-p{display:block;margin:0 0 2px;padding:0;font-size:12px;line-height:1.5;color:#5b6660}',
    P+' .s9side-row{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:0;padding:5px 0 0;border:0;border-top:1px solid #eef2ef}',
    P+' .s9side-row.first{border-top:0}',
    P+' .s9side-k{display:block;flex:1 1 auto;min-width:0;margin:0;padding:0;font-size:12px;line-height:1.4;font-weight:400;color:#5b6660}',
    P+' .s9side-v{display:block;flex:0 0 auto;margin:0;padding:0;font-size:13px;line-height:1.4;font-weight:700;color:#1b2521;white-space:nowrap}',
    P+' .s9side-sm{display:block;margin:0;padding:0;font-size:11px;line-height:1.4;font-weight:400;color:#8a948f;text-align:right}',
    P+' .s9side-gap{display:block;height:5px;margin:0;padding:0}',
    P+' .s9side-hint{display:block;margin:6px 0 0;padding:0;font-size:11px;line-height:1.5;color:#8a948f}',
    P+' .s9side-btn{display:block;width:100%;height:auto;min-height:36px;float:none;margin:10px 0 0;padding:7px 8px;border:1px solid #0F3D2E;border-radius:10px;background:#0F3D2E;color:#fff;font-size:13px;line-height:1.4;font-weight:700;text-align:center;text-decoration:none;text-transform:none;text-indent:0;text-shadow:none;white-space:normal;vertical-align:baseline;box-shadow:none;opacity:1;cursor:pointer}',
    P+' .s9side-btn:hover{background:#1A5A43;border-color:#1A5A43;color:#fff;text-decoration:none}',
    P+' .s9side-btn.line{background:#fff;color:#0F3D2E}',
    P+' .s9side-btn.line:hover{background:#f1f6f3;border-color:#0F3D2E;color:#0F3D2E}',
    P+' .s9side-btn[disabled]{opacity:.55;cursor:default}',
    P+' .s9side-lk{display:inline;width:auto;height:auto;min-height:0;float:none;margin:0;padding:0;border:0;border-radius:0;background:none;color:#5b6660;font-size:11px;line-height:1.5;font-weight:400;text-align:left;text-decoration:underline;text-transform:none;text-indent:0;text-shadow:none;white-space:nowrap;vertical-align:baseline;box-shadow:none;opacity:1;cursor:pointer}',
    P+' .s9side-lk:hover{background:none;color:#0F3D2E}',
    P+' .s9side-btn:focus-visible,'+P+' .s9side-lk:focus-visible{outline:2px solid #0F3D2E;outline-offset:2px}',
    P+' .s9side-ft{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:10px 0 0;padding:8px 0 0;border-top:1px solid #eef2ef}',
    P+' .s9side-form{display:block;margin:0}',
    P+' .s9side-lb{display:block;margin:8px 0 3px;padding:0;font-size:11px;line-height:1.4;font-weight:700;color:#5b6660}',
    P+' .s9side-in{display:block;width:100%;height:36px;min-height:0;float:none;margin:0;padding:0 8px;border:1px solid #cfd8d3;border-radius:8px;background:#fff;color:#1b2521;font-size:13px;line-height:34px;text-align:left;text-transform:none;text-indent:0;box-shadow:none;opacity:1;outline:0}',
    P+' .s9side-in:focus{border-color:#0F3D2E;box-shadow:0 0 0 2px rgba(15,61,46,.15)}',
    P+' .s9side-er{display:block;margin:6px 0 0;padding:0;font-size:11px;line-height:1.4;color:#b42318}',
    P+' .s9side-er:empty{display:none}',
    P+' .s9side-sec{display:block;margin:10px 0 0;padding:10px 0 0;border-top:1px solid #dfe5e1}',
    P+' .s9side-sub{display:block;margin:0 0 2px;padding:0;font-size:12px;line-height:1.4;font-weight:700;color:#7a5410}'
  ].join('\n');
  if(!document.querySelector('style[data-s9side-css]')){ var st=document.createElement('style'); st.setAttribute('data-s9side-css',''); st.textContent=css; (document.head||document.documentElement).appendChild(st); }

  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function num(v){ if(typeof v==='string'&&/^\d+(\.\d+)?$/.test(v)) v=+v; return (typeof v==='number'&&isFinite(v)&&v>0)?Math.floor(v):0; }   // 숫자(또는 숫자 글자)만 받는다. 그 밖의 값·음수는 0
  function cnt(v){ return num(v)+'건'; }
  function visible(){ return !!(box.offsetWidth||box.offsetHeight||(box.getClientRects&&box.getClientRects().length)); }

  // ── S9 회원 로그인 (정비제원·검수함·지점 페이지와 같은 저장 자리. 비밀번호는 Supabase 로그인 서버로만 보내고 어디에도 남기지 않는다) ──
  function sess(){ try{ var x=JSON.parse(localStorage.getItem(LS)||'null'); return (x&&typeof x.a==='string'&&x.a)?x:null; }catch(e){ return null; } }
  function keep(j,mail){ if(!j||!j.access_token) return null; var n=+j.expires_in; var x={ a:j.access_token, r:j.refresh_token||'', e:Math.floor(Date.now()/1000)+((isFinite(n)&&n>0)?n:3600), m:(j.user&&j.user.email)||mail||'' };
    try{ localStorage.setItem(LS, JSON.stringify(x)); }catch(e){} return x; }
  function cacheDrop(){ try{ localStorage.removeItem(LS_CARD); }catch(e){} }
  function drop(){ try{ localStorage.removeItem(LS); localStorage.removeItem(LS_PW); }catch(e){} cacheDrop(); }
  function cacheGet(mail){ try{ var x=JSON.parse(localStorage.getItem(LS_CARD)||'null'), age=x?Date.now()-(+x.t):-1;
      if(x&&typeof x.m==='string'&&x.m===mail&&x.d&&x.d.mine&&age>=0&&age<KEEP_MS) return x.d; }catch(e){} return null; }
  function cachePut(mail,d){ try{ localStorage.setItem(LS_CARD, JSON.stringify({ t:Date.now(), m:mail, d:d })); }catch(e){} }
  function auth(method, path, body, bearer){
    var h={ 'Content-Type':'application/json', 'apikey':KEY }; if(bearer) h.Authorization='Bearer '+bearer;
    return fetch(SB+'/auth/v1/'+path,{ method:method, headers:h, body:body?JSON.stringify(body):undefined }).then(function(r){
      return r.json().then(function(j){ return { ok:r.ok, st:r.status, j:(j&&typeof j==='object')?j:{} }; }, function(){ return { ok:r.ok, st:r.status, j:{} }; }); });
  }
  var refreshing=null;
  function token(){
    var x=sess(); if(!x) return Promise.resolve('');
    if((+x.e||0)-60 > Date.now()/1000) return Promise.resolve(x.a);
    if(!x.r) return Promise.resolve('');
    if(!refreshing) refreshing=auth('POST','token?grant_type=refresh_token',{ refresh_token:x.r }).then(function(r){
        refreshing=null;
        if(r.ok){ var y=keep(r.j, x.m); return y?y.a:''; }
        if(r.st>=400&&r.st<500) drop();                 // 갱신 토큰이 더는 통하지 않음 → 다시 로그인
        return '';
      }, function(){ refreshing=null; return ''; });     // 연결 끊김: 저장된 로그인은 그대로 둔다
    return refreshing;
  }
  function call(action){
    return token().then(function(t){
      if(!t) return { st:401, j:{ error:'login' } };
      return fetch(FN,{ method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify({ action:action, session:t }) }).then(function(r){
        return r.json().then(function(j){ return { st:r.status, j:(j&&typeof j==='object')?j:{} }; }, function(){ return { st:r.status, j:{} }; }); });
    }).catch(function(){ return { st:0, j:{ error:'network' } }; });
  }

  // ── 화면 ──
  var S={ view:'', data:null, msg:'', busy:false, seq:0, waiting:false };
  var MSG={ login:'로그인 시간이 지났어요. 다시 로그인해 주세요.', member:'이 로그인에 이어진 S9 회원 계정을 찾지 못했어요.',
            busy:'요청이 많아요. 잠시 뒤에 다시 해 주세요.', network:'연결이 고르지 않아요. 잠시 뒤에 다시 해 주세요.', later:'지금은 불러오지 못했어요. 잠시 뒤에 다시 해 주세요.' };
  function row(k,v,first){ return '<div class="s9side-row'+(first?' first':'')+'"><span class="s9side-k">'+k+'</span><span class="s9side-v">'+v+'</span></div>'; }
  function sm(parts){ parts=parts.filter(Boolean); return parts.length?'<span class="s9side-sm">'+parts.join(' · ')+'</span>':''; }
  function er(){ return '<span class="s9side-er" role="alert" data-err>'+esc(S.msg)+'</span>'; }
  function xioWords(x){ return [x.bmw?'BMW':'',x.benz?'벤츠':'',x.vag?'VAG':''].filter(Boolean).join(' · '); }
  function cardHtml(d){
    var me=d.me||{}, m=d.mine||{}, lab=m.labor||{}, sp=m.spec||{}, wl=m.worklog, x=m.xio, o=d.ops, h='', first=true;
    var add=function(k,v,small){ h+=row(k,v,first)+(small||''); first=false; };
    if(me.branch){
      if(wl) add('작업일지', cnt(wl.reg), sm([num(wl.wait)?'검수 대기 '+num(wl.wait)+'건':'', wl.last?'마지막 '+esc(wl.last):'']));
      else add('작업일지', '—', '');
    }
    add('작업시간 제안', cnt(lab.reg), sm([num(lab.wait)?'검수 중 '+num(lab.wait)+'건':'']));
    add('제원정보 업로드', cnt(sp.reg), sm([num(sp.wait)?'검수 중 '+num(sp.wait)+'건':'', num(sp.fix)?'보완 요청 '+num(sp.fix)+'건':'']));
    add('정비사례', cnt(m.cases), '');
    if(x&&x.linked&&xioWords(x)) add('XIO 이수', esc(xioWords(x)), '');
    var out='<div class="s9side-card" data-view="card"><div class="s9side-hd"><span class="s9side-ti">내 기여</span>'
      +(me.ops?'<span class="s9side-tag op">운영진</span>':me.branch?'<span class="s9side-tag br">S9지점</span>':'')+'</div>'
      +(me.name?'<span class="s9side-nm" data-name>'+esc(me.name)+'</span>':'')
      +'<div data-mine>'+h+'</div>';
    if(me.branch){
      if(!num(m.links)) out+='<span class="s9side-hint" data-hint>작업일지에서 S9 계정 이메일을 한 번 적으면 내 작업일지가 여기에 이어져요.</span>';
      out+='<a class="s9side-btn line" href="'+URL_WORKLOG+'">작업일지 쓰기</a>';
    }
    if(o){
      var q=o.queue||{}, qn=num(q.labor_wait)+num(q.spec_wait)+num(q.spec_fix)+num(q.profile_pending);
      out+='<div class="s9side-sec" data-ops><span class="s9side-sub">운영 현황</span>'
        +row('검수 대기', cnt(qn), true)+sm([num(q.labor_wait)?'작업시간 제안 '+num(q.labor_wait):'', (num(q.spec_wait)+num(q.spec_fix))?'제원정보 '+(num(q.spec_wait)+num(q.spec_fix)):'', num(q.profile_pending)?'프로필 '+num(q.profile_pending):''])
        +row('기여 중인 계정', num(o.active)+' / '+num(o.accounts), false)+sm(['최근 '+(num(o.days)||30)+'일 · S9지점 '+num(o.branch)])
        +(num(o.unlinked_worklog)?row('이어지지 않은 작업일지', cnt(o.unlinked_worklog), false):'')
        +'<a class="s9side-btn" href="'+URL_CONTRIB+'">회원 기여 현황 열기</a></div>';
    }
    return out+'<div class="s9side-ft"><button type="button" class="s9side-lk" data-c="reload">새로 고침</button><button type="button" class="s9side-lk" data-c="logout">로그아웃</button></div></div>';
  }
  function html(){
    var v=S.view, x=sess();
    if(v==='card'&&S.data) return cardHtml(S.data);
    if(v==='out') return '<div class="s9side-card" data-view="out"><div class="s9side-hd"><span class="s9side-ti">S9 회원</span></div>'
      +'<span class="s9side-p">로그인하면 내 기여가 보여요.</span>'+er()
      +'<button type="button" class="s9side-btn" data-c="open">S9 로그인</button></div>';
    if(v==='form') return '<form class="s9side-card s9side-form" novalidate data-form="login" data-view="form"><div class="s9side-hd"><span class="s9side-ti">S9 로그인</span></div>'
      +'<span class="s9side-p">정비제원·검수함과 같은 S9 회원 계정이에요. 사이트 로그인과는 따로예요.</span>'
      +'<label class="s9side-lb" for="s9side-e">아이디(이메일)</label><input class="s9side-in" id="s9side-e" type="email" name="e" autocomplete="username" required>'
      +'<label class="s9side-lb" for="s9side-p">비밀번호</label><input class="s9side-in" id="s9side-p" type="password" name="p" autocomplete="current-password" required>'+er()
      +'<button type="submit" class="s9side-btn"'+(S.busy?' disabled':'')+'>로그인</button>'
      +'<div class="s9side-ft"><span></span><button type="button" class="s9side-lk" data-c="close">닫기</button></div></form>';
    if(v==='pw') return '<form class="s9side-card s9side-form" novalidate data-form="pw" data-view="pw"><div class="s9side-hd"><span class="s9side-ti">비밀번호 바꾸기</span></div>'
      +'<span class="s9side-p">처음 비밀번호 상태예요. 새 비밀번호(6자 이상)를 정하면 내 기여가 보여요.</span>'
      +'<label class="s9side-lb" for="s9side-n1">새 비밀번호</label><input class="s9side-in" id="s9side-n1" type="password" name="p" autocomplete="new-password" required>'
      +'<label class="s9side-lb" for="s9side-n2">한 번 더</label><input class="s9side-in" id="s9side-n2" type="password" name="q" autocomplete="new-password" required>'+er()
      +'<button type="submit" class="s9side-btn"'+(S.busy?' disabled':'')+'>비밀번호 바꾸기</button>'
      +'<div class="s9side-ft"><span></span><button type="button" class="s9side-lk" data-c="logout">로그아웃</button></div></form>';
    if(v==='err') return '<div class="s9side-card" data-view="err"><div class="s9side-hd"><span class="s9side-ti">내 기여</span></div>'+er()
      +'<button type="button" class="s9side-btn line" data-c="reload">다시 불러오기</button>'
      +'<div class="s9side-ft"><span></span>'+(x?'<button type="button" class="s9side-lk" data-c="logout">로그아웃</button>':'')+'</div></div>';
    return '<div class="s9side-card" data-view="wait"><span class="s9side-p">불러오는 중…</span></div>';
  }
  function show(view, msg, focus){
    S.view=view; S.msg=msg||''; S.busy=false; box.innerHTML=html();
    if(focus){ var f=box.querySelector(focus); if(f){ try{ f.focus({ preventScroll:true }); }catch(e){} } }
  }
  function setErr(msg, keepBusy){
    S.msg=msg||''; if(!keepBusy) S.busy=false;
    var el=box.querySelector('[data-err]'); if(el) el.textContent=S.msg;
    var b=box.querySelector('form button[type="submit"]'); if(b) b.disabled=!!S.busy;
  }
  function load(force){
    var x=sess(); if(!x){ S.data=null; show('out'); return; }
    if(!visible()){ S.waiting=true; return; }                       // 칸이 숨겨진 화면: 보일 때까지 서버를 부르지 않는다
    S.waiting=false;
    if(!force){ var c=cacheGet(x.m||''); if(c){ S.data=c; show('card'); return; } }
    var my=++S.seq; if(S.view!=='card') show('wait');
    call('my_card').then(function(r){
      if(my!==S.seq) return;
      var j=r.j||{};
      if(r.st===200&&j.ok===true&&j.mine&&typeof j.mine==='object'){
        S.data={ me:(j.me&&typeof j.me==='object')?j.me:{}, mine:j.mine, ops:(j.ops&&typeof j.ops==='object')?j.ops:null };
        var y=sess(); if(y) cachePut(y.m||'', S.data);
        show('card'); return;
      }
      cacheDrop(); S.data=null;
      var k=j.error;
      if(r.st===401||k==='login'){ show('out', sess()?MSG.login:''); return; }
      if(k==='pw'){ show('pw'); return; }
      if(k==='member'){ show('err', MSG.member); return; }
      show('err', r.st===429?MSG.busy:r.st===0?MSG.network:MSG.later);
    });
  }
  function logout(){
    var x=sess(); S.seq++; S.data=null; drop(); show('out');
    if(x&&x.a){ try{ auth('POST','logout',null,x.a).catch(function(){}); }catch(e){} }
  }
  function fv(f,n){ var el=f.querySelector('[name="'+n+'"]'); return el?String(el.value||''):''; }

  box.addEventListener('submit', function(e){
    var f=e.target, kind=f&&f.getAttribute&&f.getAttribute('data-form'); if(!kind) return; e.preventDefault();
    if(S.busy) return;
    if(kind==='login'){
      var mail=fv(f,'e').trim().toLowerCase(), pw=fv(f,'p');
      if(!mail||!pw){ setErr('아이디(이메일)와 비밀번호를 적어 주세요.'); return; }
      S.busy=true; setErr('', true);
      auth('POST','token?grant_type=password',{ email:mail, password:pw }).then(function(r){
        if(r.ok&&keep(r.j, mail)){ cacheDrop(); S.busy=false; S.msg=''; load(true); return; }
        setErr(r.st===429?'로그인을 너무 자주 시도했어요. 잠시 뒤에 다시 해 주세요.':(r.j&&r.j.error_code==='email_not_confirmed')?'메일 인증이 아직 안 됐어요. 받은 메일의 링크를 먼저 눌러 주세요.':'아이디(이메일)나 비밀번호가 맞지 않아요.');
      }, function(){ setErr(MSG.network); });
    } else if(kind==='pw'){
      var p1=fv(f,'p'), p2=fv(f,'q');
      if(p1.length<6){ setErr('새 비밀번호는 6자 이상으로 정해 주세요.'); return; }
      if(p1!==p2){ setErr('두 칸의 비밀번호가 서로 달라요.'); return; }
      S.busy=true; setErr('', true);
      token().then(function(t){
        if(!t){ show('out', MSG.login); return; }
        return auth('PUT','user',{ password:p1 },t).then(function(r){
          if(r.ok){ try{ localStorage.removeItem(LS_PW); }catch(e){} S.busy=false; S.msg=''; load(true); return; }
          if(r.st===401){ show('out', MSG.login); return; }
          setErr((r.j&&r.j.error_code==='same_password')?'지금 비밀번호와 달라야 해요.':(r.j&&r.j.error_code==='weak_password')?'더 어려운 비밀번호로 정해 주세요.':'비밀번호를 바꾸지 못했어요. 잠시 뒤에 다시 해 주세요.');
        });
      }).catch(function(){ setErr(MSG.network); });
    }
  });
  box.addEventListener('click', function(e){
    var b=e.target&&e.target.closest&&e.target.closest('[data-c]'); if(!b||!box.contains(b)) return; var c=b.getAttribute('data-c');
    if(c==='open') show('form', '', 'input[name="e"]');
    else if(c==='close') show('out');
    else if(c==='logout') logout();
    else if(c==='reload'){ if(sess()) load(true); else show('out'); }
  });
  // 다른 탭에서 로그인·로그아웃하면 따라간다
  window.addEventListener('storage', function(e){
    if(e&&e.key&&e.key!==LS) return;
    if(!sess()){ if(S.view!=='out'&&S.view!=='form'){ S.seq++; S.data=null; cacheDrop(); show('out'); } }
    else if(S.view==='out'||S.view==='form') load(false);
  });
  // 칸이 숨겨져 기다리는 중이면, 칸이 보이게 된 때 한 번 불러온다
  //   · 화면 너비가 바뀐 때(좁은 화면 → 넓은 화면) · 페이지가 다 열린 때 · 칸의 크기가 바뀐 때(사이트 모양이 늦게 적용되는 경우)
  var rz=null;
  function wake(){ if(S.waiting&&visible()) load(false); }
  window.addEventListener('resize', function(){ if(!S.waiting) return; clearTimeout(rz); rz=setTimeout(wake, 300); });
  window.addEventListener('load', wake);
  if(typeof ResizeObserver==='function'){ try{ new ResizeObserver(function(){ if(S.waiting) wake(); }).observe(box); }catch(e){} }

  if(sess()) load(false); else show('out');
})();

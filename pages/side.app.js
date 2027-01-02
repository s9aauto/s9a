/* S9 게시판 좌측 칸 — 내 기여 카드 v2.2 (2027-01-01 밤 · 2027-01-02 로그인 한 곳으로 · 같은 날 XIO 과정 수강권)
   자리: 증상별 게시판 페이지의 좌측 칸(코드 위젯 2줄) → 로더 side.js → 이 파일
   · 로그인 전: 「S9 로그인」 단추 (정비제원·검수함과 같은 S9 회원 계정, 같은 저장 자리 s9_member_session_v1)
   · 로그인 뒤: 프로필(표시 이름 · 업체명 · 로그인한 이메일 · 뺏지) → 이용권 → 내 기여 → (운영진) 운영 현황
       뺏지: 활동 등급 · 이용권(무제한/열람권) · S9지점/운영진 · XIO 이수 과목
       이용권: 무제한(정기구독)은 횟수 제한 없음, 열람권은 남은 건수·유효기간·오늘 쓴 건수(하루 한도 · 그중 정비사례 한도)와 결제 단추
         결제 단추의 이름: 남은 건수가 있고 기한 안이면 「열람권 추가 · 갱신」, 기한이 지났거나 0건이면 「열람권 갱신하기」, 이용권이 없으면 「열람권 결제하기」
         (모두 같은 열람권 결제 페이지로 간다 — 갱신 전용 페이지는 따로 없고, 다시 결제하는 것이 갱신이다)
       내 기여: 작업일지(S9지점) · 작업시간 제안 · 제원정보 업로드 · 정비사례
   · 「프로필 꾸미기」: 표시 이름·업체명 두 칸을 본인이 고친다(member-profile 의 my_card_save). 공개되지 않는다
   · 이 파일이 서버에 보내는 것: 로그인·비밀번호 바꾸기(Supabase 로그인 서버), 내 카드 묻기(my_card — 로그인 토큰만),
     프로필 꾸미기 저장(my_card_save — 로그인 토큰과 두 칸), 결제 확인(s9-pay 의 check — 정비사례 화면과 같은 호출, 아무것도 안 실음)
     이메일·회원번호·역할을 보내지 않는다. 이메일은 이 브라우저에 저장된 로그인 것을 그대로 보여 준다
   · 받은 값은 1분 동안 브라우저에 두었다가 다시 쓴다(s9_side_card_v2 — 남은 건수가 보이므로 오래 두지 않는다). 로그아웃·저장·결제 확인 때 지운다
   · 좌측 칸이 숨겨지는 좁은 화면(아임웹이 991px 이하에서 숨김)에서는 서버를 부르지 않는다. 칸이 보이게 되면 그때 부른다
   · 이 파일에는 키가 없다. Supabase 주소와 공개 키는 로더(side.js)가 속성(data-sb, data-key)으로 넘긴다
   v2.1 (2027-01-02) 로그인 한 곳으로 — S9 로그인은 이 카드에서 한다
   · 정비제원 화면의 [구독자 로그인](위 띠 · 구독 안내 창)과 정비사례 화면의 [로그인]을 눌러도 이 카드의 로그인이 열린다.
     카드가 보일 때만 가로챈다(좁은 화면·카드가 없는 페이지는 화면 안 로그인 창 그대로). 화면 쪽 파일은 고치지 않았다
   · 카드에서 로그인·로그아웃·비밀번호 바꾸기를 마치면, S9 로그인을 쓰는 화면(window.S9Member 가 있는 페이지)은 새로 불러온다
   · 화면 안 로그인이 하던 일을 옮겨 왔다: 처음 비밀번호 안내 · 방금 결제한 분의 결제 확인 뒤 다시 로그인(페이지당 한 번) ·
     비밀번호 다시 정하기(메일 인증번호 — Supabase 로그인 서버의 recover·verify) · 카카오톡 문의
   · 정기구독(사이트 로그인)으로 열린 화면에서는 이용권 줄에 그 사실을 적는다(그 화면은 구독자 키로 열려 열람권이 차감되지 않는다)
   · 정비사례 화면의 [로그아웃]을 누르면 카드도 로그인 전 모양으로 따라간다
   v2.2 (2027-01-02) XIO 전용진단기 과정 수강권 — 과정 결제가 확인된 계정은 이 로그인 하나로 강의실이 열린다
   · 서버(my_card)가 이용권(plan) 안에 수강 과정(courses: 과정·기한·남은 날)을 함께 준다. 「수강 과정」 칸에 기한과 강의실 입장 단추를 보인다
   · 강의실 페이지(XIO 로더가 window.S9Xio 를 둠)에서는 로그인 전 문구를 수강생용으로 바꾼다. 강의실의 [S9 로그인]도 이 카드의 로그인을 연다
     (그 단추는 자리 이름 s9-xio-…-page 안의 data-s9-login 이라 아래 v2.1 가로채기에 그대로 걸린다 — 가로채기 쪽은 고치지 않았다) */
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
  var LS='s9_member_session_v1', LS_PW='s9_member_mustpw', LS_CARD='s9_side_card_v2', KEEP_MS=60*1000;
  var URL_UPLOAD='https://s9a.co.kr/s9upload', URL_CONTRIB='https://s9a.co.kr/s9team?view=contrib';   // [2027-01-02 자료 올리기] 예전 URL_WORKLOG(/worklog) 자리
  var URL_PAY='https://s9a.co.kr/1532/?idx=440';        // 열람권 결제 페이지 (정비제원·정비사례 화면과 같은 주소)
  var FN_PAY=SB+'/functions/v1/s9-pay';                  // 결제 확인 (정비제원·정비사례 화면과 같은 함수)
  var URL_ASK='https://pf.kakao.com/_xnmmjxj/chat';      // 카카오톡 문의 (정비제원·정비사례 화면과 같은 주소)
  var COURSE={ bmw:['BMW','https://s9a.co.kr/xio_bmw'], benz:['벤츠','https://s9a.co.kr/xio_benz'], vag:['VAG','https://s9a.co.kr/xio_vag'] };   // [v2.2] XIO 과정: 이름 · 강의실 주소

  // 사이트 공통 모양(단추·입력 칸 초기화)에 덮이지 않게 모든 규칙을 #s9-side.s9side 아래에 둔다
  // 위 여백 20px: 아임웹 좌측 칸은 섹션 맨 위에 붙어 시작한다. 본문 쪽 첫 위젯(다이어그램으로 돌아가기 단추)의 윗선과 맞춘다
  // 너비: 좌측 칸(아임웹 설정 200px)과 본문은 건드리지 않는다. 화면이 넓어 좌측 칸 왼쪽에 빈 여백이 있으면 카드만 그쪽으로 넓힌다(아래 fit, 최대 400px)
  //   width:0 + min-width 로 잡는 까닭: 좌측 칸은 표의 칸이라, 안의 글(긴 이메일 등)이 길면 칸이 저절로 넓어져 본문을 민다.
  //   너비를 0 으로 알려 두면 칸은 카드의 글 길이를 보지 않는다. 실제 너비는 min-width(칸 너비의 100% 또는 fit 이 정한 값)가 정한다
  var P='#s9-side.s9side';
  var css=[
    P+'{display:block;box-sizing:border-box;width:0;min-width:100%;margin:20px 0 16px;padding:0;text-align:left;font:13px/1.5 Pretendard,-apple-system,BlinkMacSystemFont,"Malgun Gothic","맑은 고딕",sans-serif;color:#1b2521;letter-spacing:0;word-break:keep-all;overflow-wrap:anywhere}',
    P+' *{box-sizing:border-box;font-family:inherit;letter-spacing:0}',
    P+' .s9side-card{display:block;margin:0;padding:12px;border:1px solid #dfe5e1;border-radius:12px;background:#fff}',
    P+' .s9side-hd{display:flex;align-items:center;justify-content:space-between;gap:6px;margin:0 0 4px;padding:0}',
    P+' .s9side-ti{margin:0;padding:0;font-size:14px;line-height:1.4;font-weight:700;color:#0F3D2E}',
    P+' .s9side-tag{display:inline-block;margin:0;padding:1px 7px;border-radius:999px;font-size:11px;line-height:1.5;font-weight:700;white-space:nowrap}',
    P+' .s9side-tag.br{background:#e6f1eb;color:#0F3D2E}',
    P+' .s9side-tag.op{background:#f6ead2;color:#7a5410}',
    P+' .s9side-p{display:block;margin:0 0 2px;padding:0;font-size:12px;line-height:1.5;color:#5b6660}',
    P+' .s9side-row{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:0;padding:5px 0 0;border:0;border-top:1px solid #eef2ef}',
    P+' .s9side-row.first{border-top:0}',
    P+' .s9side-k{display:block;flex:1 1 auto;min-width:0;margin:0;padding:0;font-size:12px;line-height:1.4;font-weight:400;color:#5b6660}',
    P+' .s9side-v{display:block;flex:0 0 auto;margin:0;padding:0;font-size:13px;line-height:1.4;font-weight:700;color:#1b2521;white-space:nowrap}',
    P+' .s9side-sm{display:block;margin:0;padding:0;font-size:11px;line-height:1.4;font-weight:400;color:#8a948f;text-align:right}',
    P+' .s9side-nw{display:inline;white-space:nowrap}',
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
    P+' .s9side-lb span{font-weight:400;color:#8a948f}',
    P+' .s9side-in{display:block;width:100%;height:36px;min-height:0;float:none;margin:0;padding:0 8px;border:1px solid #cfd8d3;border-radius:8px;background:#fff;color:#1b2521;font-size:13px;line-height:34px;text-align:left;text-transform:none;text-indent:0;box-shadow:none;opacity:1;outline:0}',
    P+' .s9side-in:focus{border-color:#0F3D2E;box-shadow:0 0 0 2px rgba(15,61,46,.15)}',
    P+' .s9side-in::placeholder{color:#a9b3ad;opacity:1}',
    P+' .s9side-er{display:block;margin:6px 0 0;padding:0;font-size:11px;line-height:1.4;color:#b42318}',
    P+' .s9side-er:empty{display:none}',
    P+' .s9side-sec{display:block;margin:10px 0 0;padding:10px 0 0;border-top:1px solid #dfe5e1}',
    P+' .s9side-sub{display:block;margin:0 0 2px;padding:0;font-size:12px;line-height:1.4;font-weight:700;color:#7a5410}',
    P+' .s9side-sub.g{color:#0F3D2E}',
    P+' .s9side-pf{display:flex;align-items:center;gap:10px;margin:0 0 8px;padding:0}',
    P+' .s9side-av{display:flex;flex:0 0 auto;align-items:center;justify-content:center;width:44px;height:44px;margin:0;padding:0;border:2px solid #cfd8d3;border-radius:50%;background:#f1f6f3;color:#0F3D2E;font-size:17px;line-height:1;font-weight:800}',
    P+' .s9side-av.l2{border-color:#b9773a;background:#f7e9dc;color:#7a4a1c}',
    P+' .s9side-av.l3{border-color:#9aa4ad;background:#eef1f4;color:#4b5560}',
    P+' .s9side-av.l4{border-color:#c9a227;background:#fbf2cf;color:#7a5a00}',
    P+' .s9side-av.l5{border-color:#0F3D2E;background:#0F3D2E;color:#f6d77a}',
    P+' .s9side-who{display:block;flex:1 1 auto;min-width:0;margin:0;padding:0}',
    P+' .s9side-nm2{display:block;margin:0;padding:0;font-size:15px;line-height:1.35;font-weight:700;color:#1b2521;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    P+' .s9side-shop{display:block;margin:0;padding:0;font-size:12px;line-height:1.4;font-weight:400;color:#33423b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    P+' .s9side-mail{display:block;margin:0;padding:0;font-size:11px;line-height:1.4;font-weight:400;color:#8a948f;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    P+' .s9side-bdg{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin:0 0 4px;padding:0}',
    P+' .s9side-tag.gr{background:#eef2ef;color:#33423b}',
    P+' .s9side-tag.full{background:#0F3D2E;color:#fff}',
    P+' .s9side-tag.basic{background:#e3eefc;color:#1d4e89}',
    P+' .s9side-tag.xi{background:#efe9fb;color:#4a2f8a}',
    P+' .s9side-tag.co{background:#e6f1eb;color:#0F3D2E}',
    P+' .s9side-big{display:block;margin:2px 0 0;padding:0;font-size:18px;line-height:1.3;font-weight:800;color:#0F3D2E}',
    P+' .s9side-big.zero{color:#b42318}',
    P+' .s9side-note{display:block;margin:2px 0 0;padding:0;font-size:11px;line-height:1.5;font-weight:400;color:#5b6660}',
    P+' .s9side-note.warn{color:#b42318}',
    P+' .s9side-msg{display:block;margin:6px 0 0;padding:0;font-size:11px;line-height:1.5;color:#33423b}',
    P+' .s9side-msg:empty{display:none}',
    P+'.s9side-hl .s9side-card{box-shadow:0 0 0 3px rgba(201,162,75,.8)}'
  ].join('\n');
  if(!document.querySelector('style[data-s9side-css]')){ var st=document.createElement('style'); st.setAttribute('data-s9side-css',''); st.textContent=css; (document.head||document.documentElement).appendChild(st); }

  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function num(v){ if(typeof v==='string'&&/^\d+(\.\d+)?$/.test(v)) v=+v; return (typeof v==='number'&&isFinite(v)&&v>0)?Math.floor(v):0; }   // 숫자(또는 숫자 글자)만 받는다. 그 밖의 값·음수는 0
  function cnt(v){ return num(v)+'건'; }
  function visible(){ return !!(box.offsetWidth||box.offsetHeight||(box.getClientRects&&box.getClientRects().length)); }
  // ── [v2.1] 로그인 한 곳으로: 같은 페이지의 다른 화면과 맞물리는 부분 ──
  //   usesLogin: 이 페이지에 S9 로그인을 쓰는 화면(정비제원 번들·정비사례 화면)이 떠 있는가 — 둘 다 window.S9Member 를 만든다
  //   subOpen:   그 화면이 정기구독(사이트 로그인 → 구독자 전용 키)으로 열려 있는가
  //   syncPage:  카드에서 로그인 상태가 바뀐 뒤, 그 화면이 새 로그인으로 다시 열리도록 페이지를 새로 불러온다. 그런 화면이 없으면 아무것도 안 한다
  function usesLogin(){ try{ return !!window.S9Member; }catch(e){ return false; } }
  function subOpen(){ try{ return !!(window.S9Sub&&typeof window.S9Sub.active==='function'&&window.S9Sub.active()); }catch(e){ return false; } }
  function syncPage(){ if(!usesLogin()) return false; try{ window.location.reload(); }catch(e){} return true; }
  function xioHere(){ try{ var x=window.S9Xio; return (x&&typeof x.brand==='string'&&Object.prototype.hasOwnProperty.call(COURSE,x.brand))?x.brand:''; }catch(e){ return ''; } }   // [v2.2] 이 페이지가 XIO 강의실이면 그 과정
  var pageState='';
  function pageKey(){ return (usesLogin()?'L':'')+(subOpen()?'S':'')+(xioHere()?'X':''); }
  // 카드 넓히기: 본문(게시판 쪽)의 위치·너비는 그대로 두고, 카드의 왼쪽 끝만 화면 왼쪽 여백으로 옮긴다(오른쪽 끝은 제자리)
  //   · 좌측 칸이 본문보다 앞(왼쪽)에 있을 때만 한다. 여백이 없으면(좁은 화면) 칸 너비 그대로다
  //   · 왼쪽으로 옮긴 만큼(margin-left:-N)만 너비를 더한다(min-width:calc(100% + N)). 칸이 차지하는 자리는 달라지지 않는다 → 본문이 밀리지 않는다
  //   · 너비를 px 로 못 박지 않고 "칸 너비의 100% + N" 으로 적는 까닭: 표의 칸은 안의 것에 px 최소 너비가 있으면 그만큼 스스로 넓어진다.
  //     100% 가 든 값은 칸 너비를 셈할 때 0 으로 치므로, 잰 값이 조금 어긋나도 칸(과 본문)이 움직이지 않는다
  var MAXW=400, EDGE=12;
  function fit(){
    if(!visible()) return;
    var host=box.parentElement; if(!host) return;
    var hs=window.getComputedStyle?window.getComputedStyle(host):null, pl=hs?(parseFloat(hs.paddingLeft)||0):0, pr=hs?(parseFloat(hs.paddingRight)||0):0;
    var cw=host.clientWidth-pl-pr, left=host.getBoundingClientRect().left+(host.clientLeft||0)+pl;   // 카드가 놓이는 자리의 안쪽 너비와 왼쪽 끝
    var aside=box.closest?box.closest('.doz_aside'):null, ok=!!aside&&!aside.previousElementSibling;
    var extra=ok?Math.max(0, Math.min(Math.floor(left-EDGE), Math.floor(MAXW-cw))):0;
    if(extra<24) extra=0;                                                      // 조금밖에 못 넓히면 그대로 둔다
    box.style.marginLeft=extra?(-extra)+'px':'';
    box.style.minWidth=extra?'calc(100% + '+extra+'px)':(cw>MAXW?MAXW+'px':'');   // 넓히지 않을 때는 모양 규칙(칸 너비의 100%)에 맡긴다. 칸이 400px 보다 넓으면 400px 까지만
  }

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
  function call(action, extra){
    return token().then(function(t){
      if(!t) return { st:401, j:{ error:'login' } };
      var b={ action:action, session:t }; if(extra){ for(var k in extra){ if(Object.prototype.hasOwnProperty.call(extra,k)&&k!=='action'&&k!=='session') b[k]=extra[k]; } }
      return fetch(FN,{ method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify(b) }).then(function(r){
        return r.json().then(function(j){ return { st:r.status, j:(j&&typeof j==='object')?j:{} }; }, function(){ return { st:r.status, j:{} }; }); });
    }).catch(function(){ return { st:0, j:{ error:'network' } }; });
  }

  // ── 화면 ──
  var S={ view:'', data:null, msg:'', busy:false, seq:0, waiting:false, pay:'', mail:'', sync:false, rmail:'', rver:false };   // pay 결제 확인 안내 · mail 지금 화면이 어느 로그인의 것인지
  var MSG={ login:'로그인 시간이 지났어요. 다시 로그인해 주세요.', member:'이 로그인에 이어진 S9 회원 계정을 찾지 못했어요.',
            busy:'요청이 많아요. 잠시 뒤에 다시 해 주세요.', network:'연결이 고르지 않아요. 잠시 뒤에 다시 해 주세요.', later:'지금은 불러오지 못했어요. 잠시 뒤에 다시 해 주세요.' };
  function row(k,v,first){ return '<div class="s9side-row'+(first?' first':'')+'"><span class="s9side-k">'+k+'</span><span class="s9side-v">'+v+'</span></div>'; }
  function sm(parts){ parts=parts.filter(Boolean); return parts.length?'<span class="s9side-sm"><span class="s9side-nw">'+parts.join('</span> · <span class="s9side-nw">')+'</span></span>':''; }   // 토막(날짜 등) 안에서는 줄을 바꾸지 않는다
  function er(){ return '<span class="s9side-er" role="alert" data-err>'+esc(S.msg)+'</span>'; }
  function xioWords(x){ return [x.bmw?'BMW':'',x.benz?'벤츠':'',x.vag?'VAG':''].filter(Boolean).join(' · '); }
  function gradeOf(d){ var g=d.grade; return (g&&typeof g==='object'&&typeof g.name==='string'&&g.name)?g:null; }
  function firstChar(s){ var m=String(s==null?'':s).replace(/^\s+/,'').match(/^(?:[\uD800-\uDBFF][\uDC00-\uDFFF]|[\s\S])/); return m?m[0]:''; }   // 첫 글자(그림 글자도 한 글자로)
  // 프로필 머리: 원(표시 이름 첫 글자 · 테두리 색은 활동 등급) · 표시 이름 · 업체명 · 로그인한 이메일 · 뺏지 · 「프로필 꾸미기」
  //   「프로필 꾸미기」는 서버가 프로필 칸을 돌려줄 때만 보인다(저장 동작이 있는 서버인지의 표시)
  function profileHtml(d){
    var me=d.me||{}, pf=(d.profile&&typeof d.profile==='object')?d.profile:{}, g=gradeOf(d), x=(d.mine||{}).xio, pl=(d.plan&&typeof d.plan==='object')?d.plan:{}, mail=(sess()||{}).m||'';
    var lv=g?Math.max(1,Math.min(5,num(g.level)||1)):0, shop=(typeof pf.shop_name==='string')?pf.shop_name:'', name=(typeof me.name==='string'&&me.name)?me.name:'S9 회원';
    var h='<div class="s9side-pf" data-profile>'
      +'<span class="s9side-av'+(lv>1?' l'+lv:'')+'" data-mark aria-hidden="true">'+esc(firstChar(me.name)||'S9')+'</span>'
      +'<div class="s9side-who">'
      +'<span class="s9side-nm2" data-name title="'+esc(name)+'">'+esc(name)+'</span>'
      +(shop?'<span class="s9side-shop" data-shop title="'+esc(shop)+'">'+esc(shop)+'</span>':'')
      +(mail?'<span class="s9side-mail" data-mail title="'+esc(mail)+'">'+esc(mail)+'</span>':'')
      +'</div></div>';
    var b='';
    if(g) b+='<span class="s9side-tag gr" data-b="grade">'+esc(g.name)+'</span>';
    if(pl.tier==='full') b+='<span class="s9side-tag full" data-b="plan">무제한</span>';
    else if(pl.tier==='basic') b+='<span class="s9side-tag basic" data-b="plan">열람권</span>';
    if(me.ops) b+='<span class="s9side-tag op" data-b="ops">운영진</span>';
    else if(me.branch) b+='<span class="s9side-tag br" data-b="branch">S9지점</span>';
    if(x&&x.linked&&xioWords(x)) b+='<span class="s9side-tag xi" data-b="xio">XIO '+esc(xioWords(x))+'</span>';
    var cos=coursesOf(d); if(cos.length) b+='<span class="s9side-tag co" data-b="course">수강 '+cos.map(function(c){ return COURSE[c.brand][0]; }).join(' · ')+'</span>';   // [v2.2]
    if(b) h+='<div class="s9side-bdg" data-badges>'+b+'</div>';
    if(g){
      var nx=(g.next&&typeof g.next==='object'&&typeof g.next.name==='string')?g.next:null;
      h+='<span class="s9side-note" data-score>활동 점수 '+num(d.score)+'점'+(nx?' · 다음 등급 '+esc(nx.name)+'까지 '+num(nx.need)+'점':'')+'</span>';
    }
    if(d.profile&&typeof d.profile==='object') h+='<span class="s9side-note"><button type="button" class="s9side-lk" data-c="edit">프로필 꾸미기</button>'+(shop?'':' · 업체명을 적어 보세요')+'</span>';
    return h;
  }
  // [v2.2] 수강 과정(XIO 전용진단기 과정): 서버가 준 것 가운데 아는 과정만. 지금 유효한 수강권만 온다(기한이 지나면 서버가 빼고 준다)
  function coursesOf(d){
    var a=(d&&d.plan&&typeof d.plan==='object'&&Array.isArray(d.plan.courses))?d.plan.courses:[], out=[];
    for(var i=0;i<a.length;i++){ var c=a[i]; if(c&&typeof c==='object'&&typeof c.brand==='string'&&Object.prototype.hasOwnProperty.call(COURSE,c.brand)) out.push(c); }
    return out;
  }
  function courseHtml(d){
    var cs=coursesOf(d); if(!cs.length) return '';
    var here=xioHere(), h='<div class="s9side-sec" data-courses><span class="s9side-sub g">수강 과정</span>';
    for(var i=0;i<cs.length;i++){
      var c=cs[i], m=COURSE[c.brand], until=(typeof c.until==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(c.until))?c.until:'', left=num(c.days_left);
      h+='<span class="s9side-big" data-course="'+esc(c.brand)+'">'+m[0]+' 전용진단기 과정</span>'
        +(until?'<span class="s9side-note" data-course-until>'+esc(until)+'까지 수강할 수 있어요'+(left?' ('+left+'일 남음)':' (오늘까지)')+'.</span>':'')
        +(here===c.brand?'<span class="s9side-note" data-course-here>지금 이 화면이 강의실이에요.</span>':'<a class="s9side-btn line" data-course-go href="'+m[1]+'">'+m[0]+' 강의실 입장</a>');
    }
    return h+'</div>';
  }
  // 이용권: 무제한(정기구독) · 열람권(남은 건수) · 이용권 없음. 값은 서버가 준 것만 쓴다
  function planHtml(d){
    var pl=d.plan; if(!pl||typeof pl!=='object'||typeof pl.tier!=='string') return '';
    var c=(pl.credits&&typeof pl.credits==='object')?pl.credits:null, h='<div class="s9side-sec" data-plan="'+esc(pl.tier)+'"><span class="s9side-sub g">이용권</span>';
    if(pl.tier!=='full'&&subOpen()) h+='<span class="s9side-note" data-plan-sub>지금 이 화면은 정기구독(사이트 로그인)으로 열려 있어요. 열람권은 차감되지 않아요.</span>';   // [v2.1]
    var pay=function(label, line){ return '<a class="s9side-btn'+(line?' line':'')+'" data-pay href="'+URL_PAY+'" target="_blank" rel="noopener">'+label+'</a>'
      +'<span class="s9side-note"><button type="button" class="s9side-lk" data-c="paycheck">결제했어요 · 결제 확인</button></span><span class="s9side-msg" role="status" data-paymsg>'+esc(S.pay)+'</span>'; };
    if(pl.tier==='full'){
      h+='<span class="s9side-big" data-plan-big>무제한</span><span class="s9side-note">정기구독 회원 · 횟수 제한 없이 볼 수 있어요.</span>';
    } else if(pl.tier==='basic'&&!c){
      h+='<span class="s9side-big" data-plan-big>열람권</span><span class="s9side-note warn" data-plan-na>남은 건수를 지금은 확인하지 못했어요.</span>'+pay('열람권 추가 · 갱신', true);
    } else if(pl.tier==='basic'){
      var bal=num(c.balance), until=(typeof c.valid_until==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(c.valid_until))?c.valid_until:'', left=num(c.days_left);
      h+='<span class="s9side-big'+(bal?'':' zero')+'" data-plan-big>열람권 '+bal+'건 남음</span>';
      if(c.expired===true) h+='<span class="s9side-note warn" data-plan-until>유효기간이 지났어요'+(until?' ('+esc(until)+'까지였어요)':'')+'.</span>';
      else if(until) h+='<span class="s9side-note" data-plan-until>'+esc(until)+'까지 쓸 수 있어요'+(left?' ('+left+'일 남음)':' (오늘까지)')+'.</span>';
      if(num(c.day_limit)){                                            // 하루 한도(차종·정비사례 합쳐서)와, 그 안의 정비사례 한도
        var full=num(c.day_used)>=num(c.day_limit), cl=num(c.case_limit), cfull=!full&&cl>0&&num(c.case_used)>=cl;
        h+='<span class="s9side-note'+((full||cfull)?' warn':'')+'" data-plan-day>오늘 '+num(c.day_used)+' / '+num(c.day_limit)+'건 사용'+(cl?' (그중 정비사례 '+num(c.case_used)+' / '+cl+'건)':'')
          +(full?' · 오늘 한도를 모두 썼어요(내일 다시 열 수 있어요)':cfull?' · 정비사례는 오늘 한도를 모두 썼어요':'')+'</span>';
      }
      h+=pay((bal>0&&c.expired!==true)?'열람권 추가 · 갱신':'열람권 갱신하기', bal>0&&c.expired!==true);   // 기한이 지났거나 0건이면 갱신(채운 단추), 아니면 추가·갱신(테두리 단추)
    } else {
      h+='<span class="s9side-big zero" data-plan-big>이용권 없음</span><span class="s9side-note">열람권을 결제하면 회원 전용 자료를 열 수 있어요.</span>'+pay('열람권 결제하기', false);
    }
    return h+'</div>';
  }
  function cardHtml(d){
    var me=d.me||{}, m=d.mine||{}, lab=m.labor||{}, sp=m.spec||{}, wl=m.worklog, o=d.ops, h='', first=true;
    var add=function(k,v,small){ h+=row(k,v,first)+(small||''); first=false; };
    if(me.branch){
      if(wl) add('작업일지', cnt(wl.reg), sm([num(wl.wait)?'검수 대기 '+num(wl.wait)+'건':'', wl.last?'마지막 '+esc(wl.last):'']));
      else add('작업일지', '—', '');
    }
    add('작업시간 제안', cnt(lab.reg), sm([num(lab.wait)?'검수 중 '+num(lab.wait)+'건':'']));
    add('제원정보 업로드', cnt(sp.reg), sm([num(sp.wait)?'검수 중 '+num(sp.wait)+'건':'', num(sp.fix)?'보완 요청 '+num(sp.fix)+'건':'']));
    add('정비사례', cnt(m.cases), '');
    var out='<div class="s9side-card" data-view="card">'+profileHtml(d)+courseHtml(d)+planHtml(d)
      +'<div class="s9side-sec" data-contrib><span class="s9side-sub g">내 기여</span><div data-mine>'+h+'</div>';
    if(me.branch&&!num(m.links)) out+='<span class="s9side-hint" data-hint>작업일지에서 S9 계정 이메일을 한 번 적으면 내 작업일지가 여기에 이어져요.</span>';
    // [2027-01-02 자료 올리기] 예전 「작업일지 쓰기」(S9지점에게만 · /worklog) 자리. 정비사례 · 정비 매뉴얼 · 작업시간을 한곳에서 고르는 페이지(/s9upload)로 간다
    //   이용권(무제한 · 열람권) 회원과 S9지점 · 운영진에게 보인다. 누가 올릴 수 있는지는 그 페이지가 서버에 다시 묻는다
    if(me.branch||me.ops||(d.plan&&(d.plan.tier==='full'||d.plan.tier==='basic'))) out+='<a class="s9side-btn line" href="'+URL_UPLOAD+'" data-upload>자료 올리기</a>';
    out+='</div>';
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
      +'<span class="s9side-p" data-out>'+(xioHere()?'과정 수강생은 여기서 로그인해 주세요. 로그인하면 강의실이 열려요.':subOpen()?'정기구독 회원으로 전체 자료를 보고 계세요. 로그인하면 내 등급과 기여가 보여요.':usesLogin()?'열람권 회원은 여기서 로그인해 주세요. 내 이용권과 기여도 함께 보여요.':'로그인하면 내 이용권과 기여가 보여요.')+'</span>'+er()
      +'<button type="button" class="s9side-btn" data-c="open">S9 로그인</button></div>';
    if(v==='form') return '<form class="s9side-card s9side-form" novalidate data-form="login" data-view="form"><div class="s9side-hd"><span class="s9side-ti">S9 로그인</span></div>'
      +'<span class="s9side-p">정비제원·검수함과 같은 S9 회원 계정이에요. 사이트 로그인과는 따로예요.</span>'
      +'<span class="s9side-p" data-first>처음 비밀번호는 가입하신 휴대폰 번호 뒤 네 자리예요.</span>'
      +'<label class="s9side-lb" for="s9side-e">아이디(이메일)</label><input class="s9side-in" id="s9side-e" type="email" name="e" autocomplete="username" required>'
      +'<label class="s9side-lb" for="s9side-p">비밀번호</label><input class="s9side-in" id="s9side-p" type="password" name="p" autocomplete="current-password" required>'+er()
      +'<button type="submit" class="s9side-btn"'+(S.busy?' disabled':'')+'>로그인</button>'
      +'<div class="s9side-ft"><button type="button" class="s9side-lk" data-c="forgot">비밀번호가 기억나지 않아요</button><button type="button" class="s9side-lk" data-c="close">닫기</button></div></form>';
    // [v2.1] 비밀번호 다시 정하기: ① 이메일로 인증번호 받기 → ② 인증번호와 새 비밀번호 (정비제원·정비사례 화면의 로그인 창에 있던 것과 같은 순서)
    if(v==='rs1') return '<form class="s9side-card s9side-form" novalidate data-form="rs1" data-view="rs1"><div class="s9side-hd"><span class="s9side-ti">비밀번호 다시 정하기</span></div>'
      +'<span class="s9side-p">S9 로그인에 쓰는 이메일로 인증번호를 보내 드려요. 그 번호를 넣으면 새 비밀번호를 정할 수 있어요.</span>'
      +'<label class="s9side-lb" for="s9side-re">아이디(이메일)</label><input class="s9side-in" id="s9side-re" type="email" name="e" autocomplete="username" required value="'+esc(S.rmail)+'">'+er()
      +'<button type="submit" class="s9side-btn"'+(S.busy?' disabled':'')+'>인증번호 받기</button>'
      +'<span class="s9side-note">메일이 오지 않으면 <a class="s9side-lk" data-ask href="'+URL_ASK+'" target="_blank" rel="noopener">카카오톡으로 문의</a>해 주세요.</span>'
      +'<div class="s9side-ft"><button type="button" class="s9side-lk" data-c="havecode">인증번호가 있어요</button><button type="button" class="s9side-lk" data-c="open">로그인으로</button></div></form>';
    if(v==='rs2') return '<form class="s9side-card s9side-form" novalidate data-form="rs2" data-view="rs2"><div class="s9side-hd"><span class="s9side-ti">인증번호와 새 비밀번호</span></div>'
      +'<span class="s9side-p" data-rmail>'+esc(S.rmail)+' 주소로 받은 인증번호를 넣어 주세요. S9 로그인에 등록된 주소가 아니면 메일이 가지 않아요.</span>'
      +'<label class="s9side-lb" for="s9side-rc">인증번호</label><input class="s9side-in" id="s9side-rc" type="text" name="c" inputmode="numeric" autocomplete="one-time-code" maxlength="12" required'+(S.rver?' disabled':'')+'>'
      +'<label class="s9side-lb" for="s9side-r1">새 비밀번호 <span>(6자 이상)</span></label><input class="s9side-in" id="s9side-r1" type="password" name="p" autocomplete="new-password" required>'
      +'<label class="s9side-lb" for="s9side-r2">한 번 더</label><input class="s9side-in" id="s9side-r2" type="password" name="q" autocomplete="new-password" required>'+er()
      +'<button type="submit" class="s9side-btn"'+(S.busy?' disabled':'')+'>비밀번호 바꾸기</button>'
      +'<div class="s9side-ft"><button type="button" class="s9side-lk" data-c="resend">인증번호 다시 받기</button><button type="button" class="s9side-lk" data-c="rcancel">취소</button></div></form>';
    if(v==='pw') return '<form class="s9side-card s9side-form" novalidate data-form="pw" data-view="pw"><div class="s9side-hd"><span class="s9side-ti">비밀번호 바꾸기</span></div>'
      +'<span class="s9side-p">처음 비밀번호 상태예요. 새 비밀번호(6자 이상)를 정하면 내 이용권과 기여가 보여요.</span>'
      +'<label class="s9side-lb" for="s9side-n1">새 비밀번호</label><input class="s9side-in" id="s9side-n1" type="password" name="p" autocomplete="new-password" required>'
      +'<label class="s9side-lb" for="s9side-n2">한 번 더</label><input class="s9side-in" id="s9side-n2" type="password" name="q" autocomplete="new-password" required>'+er()
      +'<button type="submit" class="s9side-btn"'+(S.busy?' disabled':'')+'>비밀번호 바꾸기</button>'
      +'<div class="s9side-ft"><span></span><button type="button" class="s9side-lk" data-c="logout">로그아웃</button></div></form>';
    if(v==='edit'&&S.data){
      var pf=(S.data.profile&&typeof S.data.profile==='object')?S.data.profile:{}, mail=(x||{}).m||'', now=(S.data.me&&typeof S.data.me.name==='string')?S.data.me.name:'';
      return '<form class="s9side-card s9side-form" novalidate data-form="edit" data-view="edit"><div class="s9side-hd"><span class="s9side-ti">프로필 꾸미기</span></div>'
        +'<span class="s9side-p">카드에 보일 이름과 업체명이에요. 공개되지 않고, 본인 카드와 운영진 화면에만 보여요.</span>'
        +'<label class="s9side-lb" for="s9side-dn">표시 이름 <span>(2~20자 · 비우면 계정 이름)</span></label><input class="s9side-in" id="s9side-dn" type="text" name="dn" maxlength="20" autocomplete="nickname" placeholder="'+esc(now)+'" value="'+esc(typeof pf.display_name==='string'?pf.display_name:'')+'">'
        +'<label class="s9side-lb" for="s9side-sn">업체명 <span>(40자까지 · 비워도 돼요)</span></label><input class="s9side-in" id="s9side-sn" type="text" name="sn" maxlength="40" autocomplete="organization" value="'+esc(typeof pf.shop_name==='string'?pf.shop_name:'')+'">'
        +(mail?'<span class="s9side-note" data-mail>이메일 '+esc(mail)+' (로그인한 계정 · 여기서는 바꿀 수 없어요)</span>':'')+er()
        +'<button type="submit" class="s9side-btn"'+(S.busy?' disabled':'')+'>저장</button>'
        +'<div class="s9side-ft"><span></span><button type="button" class="s9side-lk" data-c="cancel">취소</button></div></form>';
    }
    if(v==='err') return '<div class="s9side-card" data-view="err"><div class="s9side-hd"><span class="s9side-ti">내 기여</span></div>'+er()
      +'<button type="button" class="s9side-btn line" data-c="reload">다시 불러오기</button>'
      +'<div class="s9side-ft"><span></span>'+(x?'<button type="button" class="s9side-lk" data-c="logout">로그아웃</button>':'')+'</div></div>';
    return '<div class="s9side-card" data-view="wait"><span class="s9side-p">불러오는 중…</span></div>';
  }
  function show(view, msg, focus){
    S.view=view; S.msg=msg||''; S.busy=false; box.innerHTML=html(); fit(); pageState=pageKey();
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
    S.waiting=false; S.mail=x.m||'';
    if(!force){ var c=cacheGet(x.m||''); if(c){ S.data=c; show('card'); return; } }
    var my=++S.seq; if(S.view!=='card'||!S.data) show('wait');        // 새로 고침은 카드를 둔 채로, 그 밖에는(계정이 바뀐 때 포함) 기다림 표시로
    call('my_card').then(function(r){
      if(my!==S.seq) return;
      var j=r.j||{};
      if(r.st===200&&j.ok===true&&j.mine&&typeof j.mine==='object'){
        S.data={ me:(j.me&&typeof j.me==='object')?j.me:{}, mine:j.mine, ops:(j.ops&&typeof j.ops==='object')?j.ops:null,
                 plan:(j.plan&&typeof j.plan==='object')?j.plan:null, profile:(j.profile&&typeof j.profile==='object')?j.profile:null,
                 grade:(j.grade&&typeof j.grade==='object')?j.grade:null, score:num(j.score) };
        var y=sess(); if(y) cachePut(y.m||'', S.data);
        show('card'); if(S.sync){ S.sync=false; syncPage(); } return;   // [v2.1] 방금 카드에서 로그인했으면, 로그인을 쓰는 화면을 다시 연다
      }
      cacheDrop(); S.data=null;
      var k=j.error; if(k!=='pw') S.sync=false;   // [v2.1] 비밀번호를 바꾸는 중이면 바꾼 뒤에 다시 연다
      if(r.st===401||k==='login'){ show('out', sess()?MSG.login:''); return; }
      if(k==='pw'){ show('pw'); return; }
      if(k==='member'){ show('err', MSG.member); return; }
      show('err', r.st===429?MSG.busy:r.st===0?MSG.network:MSG.later);
    });
  }
  function logout(){
    var x=sess(); S.seq++; S.data=null; S.pay=''; S.sync=false; S.rver=false; drop(); show('out');
    var after=function(){ syncPage(); };                            // [v2.1] 로그인을 쓰는 화면이 떠 있으면 로그아웃 상태로 다시 연다
    if(x&&x.a){ try{ auth('POST','logout',null,x.a).then(after, after); }catch(e){ after(); } } else after();
  }
  function fv(f,n){ var el=f.querySelector('[name="'+n+'"]'); return el?String(el.value||''):''; }
  var WORD={ display_name:[['공개 이름','표시 이름']], shop_name:[['상호는','업체명은'],['상호','업체명']] };   // 서버 안내(프로필 화면의 낱말) → 카드의 낱말(조사까지)

  box.addEventListener('submit', function(e){
    var f=e.target, kind=f&&f.getAttribute&&f.getAttribute('data-form'); if(!kind) return; e.preventDefault();
    if(S.busy) return;
    if(kind==='edit'||kind==='pw'){                                   // 이 창을 연 뒤 다른 탭에서 로그인이 바뀌었으면 저장하지 않고 다시 연다
      var cur=sess(); if(!cur){ S.data=null; show('out', MSG.login); return; }
      if((cur.m||'')!==S.mail){ S.seq++; S.data=null; load(false); return; }
    }
    if(kind==='login'){
      var mail=fv(f,'e').trim().toLowerCase(), pw=fv(f,'p');
      if(!mail||!pw){ setErr('아이디(이메일)와 비밀번호를 적어 주세요.'); return; }
      S.busy=true; setErr('', true);
      var tryIn=function(){ return auth('POST','token?grant_type=password',{ email:mail, password:pw }); };
      var okIn=function(){ cacheDrop(); S.busy=false; S.msg=''; S.sync=true; load(true); };   // [v2.1] 카드가 뜬 뒤, 로그인을 쓰는 화면이 있으면 그 화면을 다시 연다
      var badIn=function(r){ setErr(r.st===429?'로그인을 너무 자주 시도했어요. 잠시 뒤에 다시 해 주세요.':(r.j&&r.j.error_code==='email_not_confirmed')?'메일 인증이 아직 안 됐어요. 받은 메일의 링크를 먼저 눌러 주세요.':'아이디(이메일)나 비밀번호가 맞지 않아요.'); };
      tryIn().then(function(r){
        if(r.ok&&keep(r.j, mail)){ okIn(); return; }
        if(r.st===429||(r.j&&r.j.error_code==='email_not_confirmed')||payTried){ badIn(r); return; }
        // [v2.1] 방금 결제한 분: 결제 확인을 한 번 돌리고(계정·열람권이 만들어짐) 다시 로그인한다. 페이지당 한 번만 (정비제원·정비사례 화면의 로그인과 같은 동작)
        payTried=true;
        return fetch(FN_PAY,{ method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify({ action:'check' }) }).then(function(q){
          return q.json().then(function(d){ return !!(q.ok&&d&&typeof d==='object'&&d.ok&&!d.throttled); }, function(){ return false; });
        }, function(){ return false; }).then(function(go){
          if(!go){ badIn(r); return; }
          return tryIn().then(function(r2){ if(r2.ok&&keep(r2.j, mail)){ okIn(); return; } badIn(r2); });
        });
      }).catch(function(){ setErr(MSG.network); });
    } else if(kind==='edit'){
      var dn=fv(f,'dn').replace(/\s+/g,' ').trim(), sn=fv(f,'sn').replace(/\s+/g,' ').trim();
      if(dn&&dn.length<2){ setErr('표시 이름은 2자 이상 적어 주세요.'); return; }
      if(dn.indexOf('@')>=0){ setErr('표시 이름에는 이메일 주소를 쓸 수 없어요.'); return; }
      S.busy=true; setErr('', true);
      call('my_card_save', { display_name:dn, shop_name:sn }).then(function(r){
        var j=r.j||{};
        if(r.st===200&&j.ok===true){ cacheDrop(); S.busy=false; S.msg=''; load(true); return; }
        if(r.st===200&&j.ok===false){
          var em=(typeof j.error==='string')?j.error:'', w=(typeof j.field==='string'&&Object.prototype.hasOwnProperty.call(WORD,j.field))?WORD[j.field]:[];
          for(var i=0;i<w.length;i++) em=em.split(w[i][0]).join(w[i][1]);
          setErr(em||'저장하지 못했어요. 적은 내용을 확인해 주세요.'); return;
        }
        if(j.error==='login'){ show('out', sess()?MSG.login:''); return; }
        if(j.error==='pw'){ show('pw'); return; }
        setErr(r.st===429?MSG.busy:r.st===0?MSG.network:'저장하지 못했어요. 잠시 뒤에 다시 해 주세요.');
      });
    } else if(kind==='pw'){
      var p1=fv(f,'p'), p2=fv(f,'q');
      if(p1.length<6){ setErr('새 비밀번호는 6자 이상으로 정해 주세요.'); return; }
      if(p1!==p2){ setErr('두 칸의 비밀번호가 서로 달라요.'); return; }
      S.busy=true; setErr('', true);
      token().then(function(t){
        if(!t){ show('out', MSG.login); return; }
        return auth('PUT','user',{ password:p1 },t).then(function(r){
          if(r.ok){ try{ localStorage.removeItem(LS_PW); }catch(e){} S.busy=false; S.msg=''; S.sync=true; load(true); return; }
          if(r.st===401){ show('out', MSG.login); return; }
          setErr((r.j&&r.j.error_code==='same_password')?'지금 비밀번호와 달라야 해요.':(r.j&&r.j.error_code==='weak_password')?'더 어려운 비밀번호로 정해 주세요.':'비밀번호를 바꾸지 못했어요. 잠시 뒤에 다시 해 주세요.');
        });
      }).catch(function(){ setErr(MSG.network); });
    } else if(kind==='rs1'){                                         // [v2.1] 인증번호 받기
      var rm=fv(f,'e').trim().toLowerCase();
      if(!rm){ setErr('아이디(이메일)를 적어 주세요.'); return; }
      S.rmail=rm; S.rver=false; S.busy=true; setErr('', true);
      auth('POST','recover',{ email:rm }).then(function(r){
        if(r.ok){ show('rs2', '', 'input[name="c"]'); return; }
        var rc=String((r.j&&(r.j.error_code||r.j.code))||'');
        setErr(rc==='email_address_not_authorized'?'지금은 이 주소로 메일을 보낼 수 없어요. 카카오톡으로 문의해 주세요.':(r.st===429||/rate_limit/.test(rc))?'메일을 너무 자주 요청했어요. 잠시 뒤에 다시 해 주세요.':'메일을 보내지 못했어요. 잠시 뒤에 다시 해 주세요.');
      }, function(){ setErr(MSG.network); });
    } else if(kind==='rs2'){                                         // [v2.1] 인증번호 확인 → 새 비밀번호
      var code=fv(f,'c').replace(/\D/g,''), n1=fv(f,'p'), n2=fv(f,'q');
      if(!S.rver&&!code){ setErr('메일로 받은 인증번호를 적어 주세요.'); return; }
      if(n1.length<6){ setErr('새 비밀번호는 6자 이상으로 정해 주세요.'); return; }
      if(n1!==n2){ setErr('두 칸의 비밀번호가 서로 달라요.'); return; }
      S.busy=true; setErr('', true);
      var setPw=function(){ return token().then(function(t){
        if(!t){ S.rver=false; show('rs1', MSG.login); return; }
        return auth('PUT','user',{ password:n1 },t).then(function(r){
          if(r.ok){ try{ localStorage.removeItem(LS_PW); }catch(e){} S.rver=false; S.rmail=''; S.busy=false; S.msg=''; S.sync=true; cacheDrop(); load(true); return; }
          if(r.st===401){ S.rver=false; show('rs1', MSG.login); return; }
          setErr((r.j&&r.j.error_code==='same_password')?'지금 비밀번호와 달라야 해요.':(r.j&&r.j.error_code==='weak_password')?'더 어려운 비밀번호로 정해 주세요.':'비밀번호를 바꾸지 못했어요. 잠시 뒤에 다시 해 주세요.');
        }); }); };
      if(S.rver){ setPw().catch(function(){ setErr(MSG.network); }); return; }   // 인증번호는 이미 확인됨(번호는 한 번만 쓸 수 있다) → 새 비밀번호만 다시
      auth('POST','verify',{ type:'recovery', email:S.rmail, token:code }).then(function(r){
        if(r.ok&&keep(r.j, S.rmail)){ S.rver=true; var ci=f.querySelector('[name="c"]'); if(ci) ci.disabled=true; return setPw(); }
        setErr('인증번호가 맞지 않거나 시간이 지났어요. 다시 확인하거나 새로 받아 주세요.');
      }).catch(function(){ setErr(MSG.network); });
    }
  });
  box.addEventListener('click', function(e){
    var b=e.target&&e.target.closest&&e.target.closest('[data-c]'); if(!b||!box.contains(b)) return; var c=b.getAttribute('data-c');
    if(c!=='paycheck') S.pay='';
    if(c==='open') show('form', '', 'input[name="e"]');
    else if(c==='close') show('out');
    else if(c==='logout') logout();
    else if(c==='reload'){ if(sess()) load(true); else show('out'); }
    else if(c==='edit'){ if(S.data&&sess()) show('edit', '', 'input[name="dn"]'); }
    else if(c==='cancel'){ if(S.data&&sess()) show('card'); else show('out'); }
    else if(c==='paycheck') payCheck(b);
    else if(c==='forgot'){ var fe=box.querySelector('form[data-form="login"] [name="e"]'); S.rmail=fe?String(fe.value||'').trim().toLowerCase():''; S.rver=false; show('rs1', '', 'input[name="e"]'); }   // [v2.1]
    else if(c==='havecode'){ var he=box.querySelector('form[data-form="rs1"] [name="e"]'), hm=he?String(he.value||'').trim().toLowerCase():''; if(!hm){ setErr('아이디(이메일)를 먼저 적어 주세요.'); return; } S.rmail=hm; S.rver=false; show('rs2', '', 'input[name="c"]'); }
    else if(c==='resend'){ if(!S.rver) show('rs1', '', 'input[name="e"]'); }
    else if(c==='rcancel'){ if(S.rver) logout(); else show('out'); }   // 인증번호만 확인하고 그만두면 로그인된 채로 두지 않는다
  });
  // 결제 확인: 정비사례 화면과 같은 호출. 서버가 주문을 조회해 결제가 확인된 계정에 열람권을 준다. 그 뒤 카드를 다시 불러온다
  var payBusy=false, payTried=false;
  function payCheck(btn){
    if(payBusy||!sess()) return; payBusy=true;
    var say=function(t){ S.pay=t; var m=box.querySelector('[data-paymsg]'); if(m) m.textContent=t; };
    if(btn) btn.disabled=true; say('결제를 확인하는 중…');
    var done=function(t, reload){ payBusy=false; say(t); if(reload){ cacheDrop(); load(true); return; } var b2=box.querySelector('[data-c="paycheck"]'); if(b2) b2.disabled=false; };
    fetch(FN_PAY,{ method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify({ action:'check' }) }).then(function(r){
      return r.json().then(function(j){ return { ok:r.ok, j:j }; }, function(){ return { ok:r.ok, j:null }; });
    }).then(function(r){
      if(!r.ok||!r.j||typeof r.j!=='object'||r.j.error||r.j.ready===false) done('결제 자동 확인은 준비 중이에요. 담당자가 결제를 확인한 뒤 열어 드려요.', false);
      else done('결제 확인을 마쳤어요. 남은 건수를 다시 불러왔어요.', true);
    }, function(){ done('지금은 확인하지 못했어요. 잠시 뒤에 다시 눌러 주세요.', false); });
  }
  // 다른 탭에서 로그인·로그아웃하면 따라간다
  window.addEventListener('storage', function(e){
    if(e&&e.key&&e.key!==LS) return;
    var x=sess();
    if(!x){ if(S.view!=='out'&&S.view!=='form'){ S.seq++; S.data=null; S.pay=''; cacheDrop(); show('out'); } }
    else if(S.view==='out'||S.view==='form') load(false);
    else if((x.m||'')!==S.mail){ S.seq++; S.data=null; S.pay=''; load(false); }   // 다른 계정으로 바뀜: 앞 계정의 카드·꾸미기 창·비밀번호 창을 남기지 않는다
  });
  // 칸이 숨겨져 기다리는 중이면, 칸이 보이게 된 때 한 번 불러온다
  //   · 화면 너비가 바뀐 때(좁은 화면 → 넓은 화면) · 페이지가 다 열린 때 · 칸의 크기가 바뀐 때(사이트 모양이 늦게 적용되는 경우)
  var rz=null;
  function wake(){ if(S.waiting&&visible()) load(false); }
  var rf=null;
  window.addEventListener('resize', function(){ clearTimeout(rf); rf=setTimeout(fit, 150); if(!S.waiting) return; clearTimeout(rz); rz=setTimeout(wake, 300); });
  window.addEventListener('load', function(){ fit(); wake(); });
  if(typeof ResizeObserver==='function'){ try{ new ResizeObserver(function(){ if(S.waiting) wake(); }).observe(box); }catch(e){} }

  // ── [v2.1] 화면 안의 로그인 단추 → 이 카드의 로그인 ──
  //   정비제원 화면: 위 띠의 [구독자 로그인](data-s9-login) · 구독 안내 창의 [구독자 로그인](data-sub-act="login")
  //   정비사례 화면: [로그인]·[관리자 로그인](#s9cv 안의 data-act="login")
  //   카드가 보일 때만 가로챈다. 화면 쪽 코드는 고치지 않았으므로, 가로채지 못한 경우에는 화면 안 로그인 창이 그대로 뜬다
  var hlT=null;
  function openHere(){
    if(!(S.view==='card'&&sess())&&S.view!=='form'&&S.view!=='pw'&&S.view!=='edit'&&S.view!=='rs1'&&S.view!=='rs2'){ S.pay=''; show('form'); }
    try{ var r=box.getBoundingClientRect(), vh=window.innerHeight||document.documentElement.clientHeight||0;
      if(r.top<0||r.bottom>vh) box.scrollIntoView({ block:'center', behavior:'smooth' }); }catch(e){ try{ box.scrollIntoView(); }catch(e2){} }
    box.className=box.className.replace(/(^|\s)s9side-hl(?=\s|$)/g,'')+' s9side-hl'; clearTimeout(hlT);
    hlT=setTimeout(function(){ box.className=box.className.replace(/(^|\s)s9side-hl(?=\s|$)/g,''); }, 2200);
    var i=box.querySelector('input[name="e"]'); if(i){ try{ i.focus({ preventScroll:true }); }catch(e){} }
  }
  document.addEventListener('click', function(e){
    var t=e.target; if(!t||!t.closest||box.contains(t)) return;
    var a=t.closest('[id^="s9-"][id$="-page"] [data-s9-login], .s9-sub-ov [data-sub-act="login"], #s9cv [data-act="login"]'); if(!a) return;
    if(!visible()) return;                                          // 칸이 숨겨진 화면: 화면 안 로그인 창 그대로
    e.preventDefault(); e.stopPropagation(); if(e.stopImmediatePropagation) e.stopImmediatePropagation();
    var ov=a.closest('.s9-sub-ov'); if(ov){ var cx=ov.querySelector('[data-subx]'); if(cx){ try{ cx.click(); }catch(e2){} } }   // 구독 안내 창은 닫는다
    openHere();
  }, true);
  // 정비사례 화면의 [로그아웃]은 페이지를 새로 부르지 않고 그 칸만 다시 그린다 → 잠시 뒤 로그인이 없어졌으면 카드도 로그인 전 모양으로
  function outCheck(){ if(!sess()&&S.view!=='out'&&S.view!=='form'&&S.view!=='rs1'&&S.view!=='rs2'){ S.seq++; S.data=null; S.pay=''; S.sync=false; cacheDrop(); show('out'); } }
  document.addEventListener('click', function(e){
    var t=e.target; if(!t||!t.closest||box.contains(t)||!t.closest('#s9cv [data-act="logout"]')) return;
    setTimeout(outCheck, 900); setTimeout(outCheck, 2500);
  }, true);
  // 이 파일이 화면 번들보다 먼저 뜨는 경우: 로그인을 쓰는 화면인지·정기구독으로 열렸는지가 조금 뒤에 정해진다 → 정해지면 문구만 다시 그린다
  function pageWatch(){ if(pageKey()===pageState) return; if(S.view==='out'||(S.view==='card'&&S.data)){ box.innerHTML=html(); fit(); } pageState=pageKey(); }
  [400,1200,2500,5000,9000].forEach(function(ms){ setTimeout(pageWatch, ms); });

  try{ localStorage.removeItem('s9_side_card_v1'); }catch(e){}     // 1판이 받아 둔 값(모양이 다름)은 쓰지 않는다
  if(sess()) load(false); else show('out');
})();

/* S9 자료 올리기 — 정비사례 · 정비 매뉴얼 · 작업시간을 한곳에서 골라 올리는 페이지 (2027-01-02 · v1)
   자리: 아임웹 /s9upload 페이지의 코드 위젯 2줄 → 로더 upload.js → 이 파일
     <div id="s9-upload"></div>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/upload.js"></script>
   대표 지시(2027-01-02): "작업일지 쓰기를 정비진단실 내 정비사례, 정비 메뉴얼 두개와 지금의 정비작업시간을 한번에 선택해서 연결가능한 페이지를 만들어서
     로그인 회원이 업로드 하게" · "이용권 이상이 좋지 않을까"
   · 이 페이지는 고르는 곳이다. 올리는 화면은 지금 있는 것을 그대로 쓴다(새로 만들지 않는다):
       정비사례 → 정비사례 직접 등록(/diag_data_backup) · 정비 매뉴얼 → 작업 매뉴얼 등록(/work_manual) · 작업시간 → 작업일지(/worklog)
       정비사례 칸에는 정비 진단실(/diag_start · 진단하면서 기록) 로 가는 작은 링크도 둔다
   · 누구에게: S9 회원으로 로그인한 이용권(무제한·열람권) 회원과 S9지점·운영진. 서버(member-profile 의 my_card)가 로그인 토큰의 주인을 확인해 알려 준다.
     이 화면은 안내와 연결만 한다. 각 올리는 화면의 문(아임웹 회원 그룹)은 그대로이고, 이 화면이 그 문을 열어 주지 않는다.
   · 로그인: 내 기여 카드와 같은 S9 회원 계정 · 같은 저장 자리(s9_member_session_v1). 카드가 보이는 화면에서는 [S9 로그인]을 누르면 카드의 로그인이 열린다
     (카드가 자리 이름 s9-…-page 안의 data-s9-login 단추를 가로챈다). 카드가 없거나 가려진 화면(좁은 화면)에서는 이 화면 안의 로그인 창을 쓴다.
     다른 곳(카드·다른 탭)에서 로그인·로그아웃하면 이 화면도 따라간다(저장 자리를 1.5초마다 본다).
   · 각 올리는 화면을 지금 이 브라우저로 열 수 있는지 미리 본다(머리만 묻는 요청 HEAD — 내용은 받지 않는다). 아임웹이 로그인 화면으로 돌려보내면 안내를 보인다.
   · 서버에 보내는 것: 로그인·비밀번호 바꾸기(Supabase 로그인 서버) · 내 카드 묻기(my_card — 로그인 토큰만). 이메일·회원번호·역할을 보내지 않는다.
   · 이 파일에는 키가 없다. Supabase 주소와 공개 키는 로더(upload.js)가 속성(data-sb, data-key)으로 넘긴다.
   · CREDIT_MANUAL: 작업 매뉴얼 화면에 「S9 로그인 · 제원정보 업로드 기여」 줄(서버 manual-submit v5.5)이 반영돼 있을 때만 true 로 둔다. 아니면 false(문구가 달라진다).
   · 되돌리기: 아임웹 /s9upload 페이지를 내리고, 카드(side.app.js)의 [자료 올리기] 두 줄을 예전 [작업일지 쓰기]로 되돌린다. 서버·DB 는 이 파일 때문에 바뀐 것이 없다. */
(function(){
  'use strict';
  var cs=document.currentScript||document.querySelector('script[data-s9upload-app]');
  var slot=document.getElementById('s9-upload');
  if(!cs||!slot||slot.getAttribute('data-s9upload-on')) return;
  var SB=String(cs.getAttribute('data-sb')||'').replace(/\/+$/,''), KEY=String(cs.getAttribute('data-key')||'');
  if(!SB||!KEY) return;
  slot.setAttribute('data-s9upload-on','1');
  var box=document.createElement('div'); box.id='s9-upload-page'; slot.appendChild(box);   // 자리 이름이 s9-…-page 여야 카드가 이 화면의 로그인 단추를 가로챈다
  var FN=SB+'/functions/v1/member-profile';
  var LS='s9_member_session_v1', LS_PW='s9_member_mustpw';        // S9 회원 로그인 저장 자리 {a:토큰, r, e:만료(초), m:이메일} — 카드·검수함·정비제원 화면과 같다
  var BASE=(function(){ var b=String(slot.getAttribute('data-base')||''); return /^https?:\/\/[A-Za-z0-9.\-:\/_]+$/.test(b)?b.replace(/\/+$/,''):'https://s9a.co.kr'; })();   // 올리는 화면들의 주소 앞부분(시험 화면에서만 바꾼다)
  var URL_PAY='https://s9a.co.kr/1532/?idx=440';                  // 열람권 결제 페이지 (카드·정비제원·정비사례 화면과 같은 주소)
  var CREDIT_MANUAL=true;
  var ITEMS=[
    { k:'case', no:'1', name:'정비사례', path:'/diag_data_backup', go:'정비사례 올리기',
      what:'정리해 둔 정비 사례(PPT · PDF · 사진)를 올리면 AI가 증상 · 고장코드 · 원인 · 조치를 읽어 칸을 채워요. 확인하고 저장하면 끝나요.',
      pts:[['준비물','사례 자료 파일 (PPT · PDF · 이미지)'],['올린 뒤','운영자가 검수해 정비사례로 정리해요']],
      alt:{ path:'/diag_start', text:'입고 차량을 진단하면서 기록하려면 · 정비 진단실' } },
    { k:'manual', no:'2', name:'정비 매뉴얼', path:'/work_manual', go:'정비 매뉴얼 올리기',
      what:'작업 방법 · 규정값 자료(사진 · PPTX · PDF)를 올리면 AI가 읽어 초안을 만들어요. 적용 차종을 확인하고 접수해요.',
      pts:[['준비물','작업 사진이나 매뉴얼 파일'],['올린 뒤','관리자 승인 후 해당 차종의 제원 페이지에 연결돼요']] },
    { k:'worklog', no:'3', name:'정비 작업시간', path:'/worklog', go:'작업일지 쓰기',
      what:'오늘 한 작업의 실제 작업시간을 차종 · 작업 내용과 함께 적어요. 한 건에 1~2분이면 돼요.',
      pts:[['준비물','차종 · 작업 내용 · 걸린 시간'],['올린 뒤','관리자 승인 후 그 차종 작업시간 표에 「S9 실측」으로 들어가요']] }
  ];

  // 모양: 아임웹 공통 모양(.btn · .num · border 초기화 등)과 겹치지 않게 이름은 모두 s9u- 로 시작하고, 쓰는 속성은 여기서 다 정한다
  //   (사이트는 h1~h6 에 제목 글꼴을, dt·dd 에 줄 높이를, section 에 position 을 건다 — 그래서 그 셋도 여기서 정한다. 2027-01-02 실제 페이지에서 잰 것)
  var P='#s9-upload-page';
  var css=[
    P+'{box-sizing:border-box;max-width:1040px;margin:0 auto;padding:26px 18px 64px;font-family:Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",sans-serif;font-size:15px;line-height:1.6;font-weight:400;color:#1b2521;letter-spacing:0;text-align:left;word-break:keep-all;overflow-wrap:anywhere;-webkit-text-size-adjust:100%}',
    P+' *,'+P+' *::before,'+P+' *::after{box-sizing:border-box;letter-spacing:0}',
    P+' .s9u-top{display:flex;gap:14px 20px;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;margin:0 0 18px;padding:0}',
    P+' .s9u-h{display:block;margin:0;padding:0;border:0;background:none;font-family:inherit;font-size:24px;line-height:1.3;font-weight:800;color:#0F3D2E;text-align:left}',
    P+' .s9u-sub{display:block;margin:6px 0 0;padding:0;font-size:14px;line-height:1.6;color:#55625c}',
    P+' .s9u-me{display:flex;gap:6px 10px;align-items:center;flex-wrap:wrap;margin:4px 0 0;font-size:13px;line-height:1.5;color:#33423b}',
    P+' .s9u-who b{font-weight:700;color:#1b2521;margin:0 6px 0 0;overflow-wrap:anywhere}',
    P+' .s9u-tag{display:inline-block;margin:0 4px 0 0;padding:1px 8px;border:1px solid transparent;border-radius:999px;font-size:11px;line-height:1.6;font-weight:700;white-space:nowrap;vertical-align:middle}',
    P+' .s9u-t-full{background:#0F3D2E;color:#fff}'+P+' .s9u-t-basic{background:#F5EDDC;color:#7a5a12;border-color:#e5d3a6}'+P+' .s9u-t-br{background:#e7f1ec;color:#0F3D2E}'+P+' .s9u-t-ops{background:#1f2937;color:#fff}',
    P+' .s9u-lk{display:inline;width:auto;height:auto;min-height:0;margin:0;padding:2px 0;border:0;border-radius:0;background:none;box-shadow:none;font:inherit;font-size:13px;line-height:1.5;font-weight:400;color:#55625c;text-decoration:underline;text-transform:none;cursor:pointer}',
    P+' .s9u-lk:hover{color:#0F3D2E}',
    P+' .s9u-lk.s9u-alt{display:block;margin:0 0 6px;font-size:12.5px;line-height:1.55;text-align:left}',
    P+' .s9u-gate{display:block;margin:0 0 16px;padding:16px 18px;border:1px solid #e5d3a6;border-radius:14px;background:#FBF6EA}',
    P+' .s9u-gate b.s9u-gt{display:block;margin:0 0 4px;font-size:16px;line-height:1.5;font-weight:700;color:#1b2521}',
    P+' .s9u-gate p{display:block;margin:0 0 10px;padding:0;font-size:13.5px;line-height:1.6;color:#33423b}',
    P+' .s9u-gate p b{font-weight:700;overflow-wrap:anywhere}',
    P+' .s9u-btns{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:0;padding:0}',
    P+' .s9u-b{display:inline-block;width:auto;height:auto;min-height:38px;float:none;margin:0;padding:8px 16px;border:1px solid #0F3D2E;border-radius:10px;background:#fff;box-shadow:none;font:inherit;font-size:14px;line-height:1.5;font-weight:700;color:#0F3D2E;text-align:center;text-decoration:none;text-transform:none;text-indent:0;text-shadow:none;white-space:nowrap;cursor:pointer}',
    P+' .s9u-b.s9u-pri{background:#0F3D2E;color:#fff}'+P+' .s9u-b:hover{background:#eef5f1;color:#0F3D2E;text-decoration:none}'+P+' .s9u-b.s9u-pri:hover{background:#1A5A43;border-color:#1A5A43;color:#fff}',
    P+' .s9u-b:disabled{opacity:.55;cursor:default}',
    P+' .s9u-b:focus-visible,'+P+' .s9u-go:focus-visible,'+P+' .s9u-lk:focus-visible,'+P+' .s9u-form input:focus-visible{outline:2px solid #C6A15B;outline-offset:2px}',
    P+' .s9u-form{display:block;max-width:420px;margin:0 0 16px;padding:16px 18px;border:1px solid #d8ded9;border-radius:14px;background:#fff}',
    P+' .s9u-form b.s9u-gt{display:block;margin:0 0 4px;font-size:16px;line-height:1.5;font-weight:700;color:#1b2521}',
    P+' .s9u-form p{display:block;margin:0 0 10px;padding:0;font-size:13px;line-height:1.6;color:#55625c}',
    P+' .s9u-form p b{font-weight:700;color:#1b2521;overflow-wrap:anywhere}',
    P+' .s9u-form label{display:block;margin:0 0 10px;padding:0;font-size:12px;line-height:1.5;font-weight:400;color:#55625c}',
    P+' .s9u-form input{display:block;width:100%;height:auto;min-height:40px;margin:3px 0 0;padding:8px 10px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;box-shadow:none;font:inherit;font-size:15px;line-height:1.4;color:#1b2521}',
    P+' .s9u-er{display:block;margin:0 0 10px;padding:0;font-size:13px;line-height:1.5;color:#b42318}'+P+' .s9u-er:empty{display:none}',
    P+' .s9u-msg{display:block;margin:0 0 16px;padding:14px 16px;border:1px solid #d8ded9;border-radius:12px;background:#fff;font-size:14px;line-height:1.6;color:#33423b}',
    P+' .s9u-msg.s9u-bad{border-color:#f3c7c1;background:#fdf3f1;color:#8f2a1f}',
    P+' .s9u-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:0;padding:0}',
    P+' .s9u-tile{display:flex;flex-direction:column;position:static;min-width:0;margin:0;padding:18px 18px 16px;border:1px solid #d8ded9;border-radius:14px;background:#fff}',
    P+' .s9u-tile.s9u-off{background:#f6f7f6}',
    P+' .s9u-tn{display:flex;gap:9px;align-items:center;margin:0 0 8px;padding:0;border:0;background:none;font-family:inherit;font-size:18px;line-height:1.4;font-weight:800;color:#1b2521;text-align:left}',
    P+' .s9u-no{display:inline-flex;flex:none;width:26px;height:26px;align-items:center;justify-content:center;margin:0;padding:0;border:0;border-radius:50%;background:#0F3D2E;font-size:13px;line-height:1;font-weight:700;color:#fff}',
    P+' .s9u-off .s9u-no{background:#8a968f}',
    P+' .s9u-what{display:block;margin:0 0 12px;padding:0;font-size:14px;line-height:1.65;color:#33423b}',
    P+' .s9u-pts{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 10px;margin:0 0 12px;padding:10px 12px;border:0;border-radius:10px;background:#f2f4f1;font-size:13px;line-height:1.55}',
    P+' .s9u-pts dt{margin:0;padding:0;line-height:inherit;font-weight:700;color:#7a5a12;white-space:nowrap}'+P+' .s9u-pts dd{margin:0;padding:0;line-height:inherit;color:#33423b}',
    P+' .s9u-mine{display:block;margin:0 0 6px;padding:0;font-size:13px;line-height:1.55;font-weight:700;color:#0F3D2E}',
    P+' .s9u-note{display:block;margin:0 0 6px;padding:0;font-size:12.5px;line-height:1.55;color:#55625c}',
    P+' .s9u-note.s9u-warn{margin:0 0 8px;padding:8px 10px;border:1px solid #fed7aa;border-radius:8px;background:#fff7ed;color:#9a3412}',
    P+' .s9u-sp{flex:1 1 auto;min-height:6px}',
    P+' .s9u-go{display:block;width:100%;height:auto;min-height:44px;float:none;margin:8px 0 0;padding:10px 12px;border:1px solid #0F3D2E;border-radius:10px;background:#0F3D2E;box-shadow:none;font:inherit;font-size:15px;line-height:1.5;font-weight:700;color:#fff;text-align:center;text-decoration:none;text-transform:none;text-indent:0;text-shadow:none;cursor:pointer}',
    P+' .s9u-go:hover{background:#1A5A43;border-color:#1A5A43;color:#fff;text-decoration:none}',
    P+' .s9u-go.s9u-dis,'+P+' .s9u-go.s9u-dis:hover{border-color:#cfd6d1;background:#e6eae7;color:#6b7771;cursor:default}',
    P+' .s9u-foot{display:block;margin:18px 0 0;padding:14px 16px;border:1px solid #d8ded9;border-radius:12px;background:#fff}',
    P+' .s9u-foot b.s9u-gt{display:block;margin:0 0 6px;font-size:14px;line-height:1.5;font-weight:700;color:#1b2521}',
    P+' .s9u-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:0 0 8px;padding:0;list-style:none}',
    P+' .s9u-steps li{display:block;margin:0;padding:8px 10px;border:0;border-radius:8px;background:#f2f4f1;list-style:none;font-size:13px;line-height:1.55;color:#33423b}',
    P+' .s9u-steps li b{display:block;font-weight:700;color:#0F3D2E}',
    P+' .s9u-foot p{display:block;margin:0;padding:0;font-size:12.5px;line-height:1.6;color:#55625c}',
    '@media (max-width:860px){'+P+'{padding:18px 14px 56px}'+P+' .s9u-grid,'+P+' .s9u-steps{grid-template-columns:minmax(0,1fr)}'+P+' .s9u-h{font-size:21px}}'
  ].join('\n');
  if(!document.querySelector('style[data-s9upload-css]')){ var st=document.createElement('style'); st.setAttribute('data-s9upload-css',''); st.textContent=css; (document.head||document.documentElement).appendChild(st); }

  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function num(v){ if(typeof v==='string'&&/^\d+(\.\d+)?$/.test(v)) v=+v; return (typeof v==='number'&&isFinite(v)&&v>0)?Math.floor(v):0; }   // 숫자(또는 숫자 글자)만 받는다. 그 밖의 값·음수는 0

  // ── S9 회원 로그인 (카드·검수함·정비제원 화면과 같은 저장 자리. 비밀번호는 Supabase 로그인 서버로만 보내고 어디에도 남기지 않는다) ──
  function sess(){ try{ var x=JSON.parse(localStorage.getItem(LS)||'null'); return (x&&typeof x.a==='string'&&x.a)?x:null; }catch(e){ return null; } }
  function keep(j,mail){ if(!j||!j.access_token) return null; var x={ a:j.access_token, r:j.refresh_token||'', e:Math.floor(Date.now()/1000)+(num(j.expires_in)||3600), m:(j.user&&j.user.email)||mail||'' };
    try{ localStorage.setItem(LS, JSON.stringify(x)); }catch(e){} return x; }
  function drop(){ try{ localStorage.removeItem(LS); localStorage.removeItem(LS_PW); localStorage.removeItem('s9_side_card_v2'); }catch(e){} }   // 카드가 받아 둔 값도 함께 지운다(다른 계정 것이 남지 않게)
  function sig(){ var x=sess(); return x?('in:'+String(x.m||'')):''; }                                   // 누가 로그인해 있는가(토큰 갱신으로는 바뀌지 않는다)
  function auth(method, path, body, bearer){
    var h={ 'Content-Type':'application/json', 'apikey':KEY }; if(bearer) h.Authorization='Bearer '+bearer;
    return fetch(SB+'/auth/v1/'+path,{ method:method, headers:h, body:body?JSON.stringify(body):undefined }).then(function(r){
      return r.json().then(function(j){ return { ok:r.ok, st:r.status, j:(j&&typeof j==='object')?j:{} }; }, function(){ return { ok:r.ok, st:r.status, j:{} }; }); });
  }
  var refreshing=null;
  function token(){
    var x=sess(); if(!x) return Promise.resolve('');
    if(num(x.e)-60 > Date.now()/1000) return Promise.resolve(x.a);
    if(!x.r) return Promise.resolve('');
    if(!refreshing) refreshing=auth('POST','token?grant_type=refresh_token',{ refresh_token:x.r }).then(function(r){
        refreshing=null;
        if(r.ok){ var y=keep(r.j, x.m); return y?y.a:''; }
        var z=sess();                                   // 갱신이 거절됐는데 저장 자리가 새 로그인으로 바뀌어 있으면: 카드·다른 탭이 먼저 갱신한 것 → 그 값을 쓴다
        if(z&&z.r!==x.r&&num(z.e)-60 > Date.now()/1000) return z.a;
        if(r.st>=400&&r.st<500&&(!z||z.r===x.r)) drop(); // 저장 자리가 그대로인데 거절됨 = 갱신 토큰이 더는 통하지 않음 → 다시 로그인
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

  // view: wait 불러오는 중 · out 로그인 전 · login 이 화면 안의 로그인 창 · pw 처음 비밀번호 바꾸기 · none 이용권 없음 · nomem S9 회원이 아닌 로그인 · main 고르기 · err 서버에 닿지 못함
  var S={ view:'wait', data:null, err:'', msg:'', gateErr:'', busy:false, seq:0, reach:{}, seen:'' };   // reach: 올리는 화면을 열 수 있는가 {k:'ok'|'no'|'?'}
  var ERR={ network:'서버에 닿지 못했어요. 잠시 뒤에 다시 눌러 주세요.', not_ready:'아직 준비 중이에요. 잠시 뒤에 다시 눌러 주세요.',
    too_many:'요청이 많아요. 잠시 뒤에 다시 눌러 주세요.' };
  function can(d){ var me=d.me||{}, pl=d.plan||{}; return me.branch===true||me.ops===true||pl.tier==='full'||pl.tier==='basic'; }   // 이용권(무제한·열람권) 회원 · S9지점 · 운영진
  function siteGuest(){ try{ return window.IS_GUEST===true?true:(window.IS_GUEST===false?false:null); }catch(e){ return null; } }     // 아임웹 사이트 로그인 여부(아임웹이 페이지에 두는 값). 모르면 null

  function tagsHtml(d){
    var me=d.me||{}, pl=d.plan||{}, t='', tag=function(c,s){ return '<span class="s9u-tag s9u-t-'+c+'" data-b="'+c+'">'+s+'</span>'; };
    if(pl.tier==='full') t+=tag('full','무제한'); else if(pl.tier==='basic') t+=tag('basic','열람권');
    if(me.ops===true) t+=tag('ops','운영진'); else if(me.branch===true) t+=tag('br','S9지점');
    return t;
  }
  function head(){
    var x=sess(), d=S.data, who='';
    if(x&&(S.view==='main'||S.view==='none')) who='<div class="s9u-me" data-me><span class="s9u-who"><b>'+esc((d&&d.me&&d.me.name)||x.m||'로그인됨')+'</b>'+(d?tagsHtml(d):'')+'</span>'
      +'<button type="button" class="s9u-lk" data-c="logout">로그아웃</button></div>';
    return '<div class="s9u-top"><div><h2 class="s9u-h">자료 올리기</h2><p class="s9u-sub">정비사례 · 정비 매뉴얼 · 작업시간을 한곳에서 골라 올려요. 올린 자료는 검수를 거쳐 사이트에 반영돼요.</p></div>'+who+'</div>';
  }
  // 내 기록(건수)과, 올린 것이 내 기여로 잡히는 길. 값은 서버(my_card)가 준 건수뿐이다
  function mineOf(it, d){
    var m=d.mine||{}, sp=m.spec||{}, wl=m.worklog, a=[];
    if(it.k==='case'){ if(num(m.cases)) a.push('인정된 정비사례 '+num(m.cases)+'건'); }
    else if(it.k==='manual'){ if(num(sp.reg)) a.push('승인 '+num(sp.reg)+'건'); if(num(sp.wait)) a.push('검수 중 '+num(sp.wait)+'건'); if(num(sp.fix)) a.push('보완 요청 '+num(sp.fix)+'건'); }
    else if(it.k==='worklog'&&wl&&typeof wl==='object'){ a.push('승인 '+num(wl.reg)+'건'); if(num(wl.wait)) a.push('검수 대기 '+num(wl.wait)+'건');
      if(typeof wl.last==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(wl.last)) a.push('마지막 '+wl.last); }
    return a;
  }
  function creditOf(it, d){
    var m=d.mine||{}, me=d.me||{};
    if(it.k==='case') return '올린 사람은 아직 자동으로 기록되지 않아요. 운영자가 확인한 사례가 내 기여로 인정돼요.';
    if(it.k==='manual') return CREDIT_MANUAL?'S9 로그인 상태로 접수하면 내 기여(제원정보 업로드)로 쌓여요.':'올린 사람은 적은 이름으로 남아요. 계정의 기여로 잇는 것은 준비 중이에요.';
    if(me.branch===true) return num(m.links)?'이 계정에 이어진 작업일지가 내 기여로 쌓여요.':'작업일지에서 S9 계정 이메일을 한 번 적으면 이 계정의 기여로 이어져요.';
    return '작업일지가 계정의 기여로 이어지는 것은 지금은 S9지점 계정이에요.';
  }
  // mode: on 고를 수 있음 · out 로그인 전 · none 이용권 없음
  function tileHtml(it, mode){
    var d=S.data, reach=S.reach[it.k]||'', g=siteGuest();
    var state=mode!=='on'?mode:(reach==='no'?(g===false?'blocked':'site'):'open'), off=(state==='out'||state==='none'||state==='blocked');
    var h='<section class="s9u-tile'+(off?' s9u-off':'')+'" data-tile="'+it.k+'" data-state="'+state+'">'
      +'<h3 class="s9u-tn"><span class="s9u-no" aria-hidden="true">'+it.no+'</span>'+esc(it.name)+'</h3><p class="s9u-what">'+esc(it.what)+'</p>'
      +'<dl class="s9u-pts">'+it.pts.map(function(p){ return '<dt>'+esc(p[0])+'</dt><dd>'+esc(p[1])+'</dd>'; }).join('')+'</dl>';
    if(mode==='on'&&d&&S.view==='main'){
      var mine=mineOf(it,d), fix=(it.k==='manual'&&num(((d.mine||{}).spec||{}).fix));
      if(mine.length) h+='<span class="s9u-mine" data-mine>내 기록 · '+esc(mine.join(' · '))+'</span>';
      if(fix) h+='<span class="s9u-note s9u-warn" data-fix>보완 요청이 '+fix+'건 있어요. 매뉴얼 화면에서 고쳐 다시 접수해 주세요.</span>';
      h+='<span class="s9u-note" data-credit>'+esc(creditOf(it,d))+'</span>';
      if(it.alt) h+='<a class="s9u-lk s9u-alt" href="'+esc(BASE+it.alt.path)+'" data-alt="'+it.k+'">'+esc(it.alt.text)+'</a>';   // 같은 일을 하는 다른 화면(정비 진단실: 진단 기록에서 사례 작성까지)
    }
    h+='<span class="s9u-sp"></span>';
    if(state==='site') h+='<span class="s9u-note s9u-warn" data-reach="site">사이트(아임웹) 로그인이 필요한 화면이에요. 누르면 사이트 로그인 뒤에 이어서 열려요.</span>';
    if(state==='blocked') h+='<span class="s9u-note s9u-warn" data-reach="blocked">지금 사이트 로그인 계정으로는 이 화면이 열리지 않아요. 정기 구독 회원과 S9지점 등 정해진 회원 그룹에 열려 있는 화면이에요.</span>';
    if(state==='open'||state==='site') h+='<a class="s9u-go" href="'+esc(BASE+it.path)+'" data-go="'+it.k+'">'+esc(it.go)+'</a>';
    else h+='<span class="s9u-go s9u-dis" aria-disabled="true" data-go-off="'+it.k+'">'+(state==='out'?'로그인하면 열려요':state==='none'?'이용권이 있으면 열려요':'지금은 열 수 없어요')+'</span>';
    return h+'</section>';
  }
  function gridHtml(mode){ return '<div class="s9u-grid" data-grid="'+mode+'">'+ITEMS.map(function(it){ return tileHtml(it, mode); }).join('')+'</div>'; }
  function footHtml(){
    return '<div class="s9u-foot"><b class="s9u-gt">올린 자료는 이렇게 돼요</b><ol class="s9u-steps">'
      +'<li><b>1. 접수</b>올리는 화면에서 저장하거나 접수해요.</li><li><b>2. 검수</b>관리자가 확인하고, 필요하면 보완을 요청해요.</li><li><b>3. 반영</b>사이트 자료로 쓰여요. 내 기여로 잡히는 길은 위 칸마다 적혀 있어요.</li></ol>'
      +'<p>사진 · 파일에 고객의 차량번호 · 차대번호 · 이름 · 연락처가 보이면 가리고 올려 주세요.</p></div>';
  }
  function formHtml(){
    var v=S.view, x=sess(), er='<span class="s9u-er" role="alert" data-gate-err>'+esc(S.gateErr)+'</span>';
    if(v==='login') return '<form class="s9u-form" novalidate data-form="login"><b class="s9u-gt">S9 로그인</b>'
      +'<p>내 기여 카드 · 정비제원 화면과 같은 S9 회원 계정이에요. 사이트(아임웹) 로그인과는 따로예요.</p>'
      +'<label>아이디(이메일)<input type="email" name="e" autocomplete="username" required></label>'
      +'<label>비밀번호<input type="password" name="p" autocomplete="current-password" required></label>'+er
      +'<div class="s9u-btns"><button type="submit" class="s9u-b s9u-pri"'+(S.busy?' disabled':'')+'>로그인</button><button type="button" class="s9u-b" data-c="cancel">닫기</button></div>'
      +'<p style="margin:10px 0 0">비밀번호를 잊었으면 PC 화면의 왼쪽 「S9 회원」 카드에서 다시 정할 수 있어요.</p></form>';
    return '<form class="s9u-form" novalidate data-form="pw"><b class="s9u-gt">비밀번호를 먼저 바꿔 주세요</b>'
      +'<p><b>'+esc((x&&x.m)||'')+'</b> 계정이 처음 비밀번호 상태예요. 새 비밀번호(6자 이상)를 정하면 바로 이어져요.</p>'
      +'<label>새 비밀번호<input type="password" name="p" autocomplete="new-password" required></label>'
      +'<label>한 번 더<input type="password" name="q" autocomplete="new-password" required></label>'+er
      +'<div class="s9u-btns"><button type="submit" class="s9u-b s9u-pri"'+(S.busy?' disabled':'')+'>비밀번호 바꾸기</button><button type="button" class="s9u-b" data-c="logout">다른 계정으로</button></div></form>';
  }
  function html(){
    var v=S.view, x=sess(), h=head();
    if(v==='wait') return h+'<p class="s9u-msg" data-wait>불러오는 중…</p>';
    if(v==='login'||v==='pw') return h+formHtml()+gridHtml('out');
    if(v==='err') return h+'<div class="s9u-msg s9u-bad" role="alert" data-err>'+esc(S.err)+' <button type="button" class="s9u-lk" data-c="reload">다시 시도</button>'
      +(x?' <button type="button" class="s9u-lk" data-c="logout">로그아웃</button>':'')+'</div>'+gridHtml('on')+footHtml();   // 서버에 닿지 못해도 고르는 단추는 둔다(각 화면의 문은 따로 있다). 내 기록은 비운다
    if(v==='none') return h+'<div class="s9u-gate" data-gate="none"><b class="s9u-gt">자료 올리기는 이용권이 있는 회원과 S9지점에 열려 있어요.</b>'
      +'<p>지금 로그인한 계정(<b>'+esc((x&&x.m)||'')+'</b>)에는 이용권이 없어요. 열람권이나 정기 구독이 있으면 바로 올릴 수 있어요.</p>'
      +'<div class="s9u-btns"><a class="s9u-b s9u-pri" href="'+URL_PAY+'" target="_blank" rel="noopener" data-pay>열람권 결제하기</a><button type="button" class="s9u-b" data-c="reload">다시 확인</button></div></div>'
      +gridHtml('none')+footHtml();
    if(v==='nomem') return h+'<div class="s9u-gate" data-gate="nomem"><b class="s9u-gt">이 로그인은 S9 회원 계정이 아니에요.</b>'
      +'<p>지금 로그인한 계정: <b>'+esc((x&&x.m)||'-')+'</b>. S9 회원 계정으로 다시 로그인해 주세요.</p>'
      +'<div class="s9u-btns"><button type="button" class="s9u-b s9u-pri" data-c="logout">다른 계정으로</button></div></div>'+gridHtml('none')+footHtml();
    if(v==='main'&&S.data) return h+gridHtml('on')+footHtml();
    return h+'<div class="s9u-gate" data-gate="out"><b class="s9u-gt">S9 회원으로 로그인하면 올릴 수 있어요.</b>'
      +'<p>'+(S.msg?esc(S.msg)+' ':'')+'이용권(열람권 · 정기 구독)이 있는 회원과 S9지점에 열려 있어요. 로그인하면 내가 올린 기록도 함께 보여요.</p>'
      +'<div class="s9u-btns"><button type="button" class="s9u-b s9u-pri" data-s9-login data-c="login">S9 로그인</button></div></div>'+gridHtml('out')+footHtml();
  }
  function render(){ box.setAttribute('data-view', S.view); box.innerHTML=html(); }
  function show(view, msg){ S.view=view; S.gateErr=''; S.busy=false; if(view==='out') S.msg=msg||''; render();
    var f=(view==='login'||view==='pw')?box.querySelector(view==='login'?'input[name="e"]':'input[name="p"]'):null; if(f){ try{ f.focus({ preventScroll:true }); }catch(e){} } }

  // 올리는 화면을 지금 이 브라우저로 열 수 있는지: 머리만 묻는다(HEAD). 아임웹은 열 수 없는 회원을 로그인 화면으로 돌려보낸다(그때 no)
  //   같은 사이트 주소일 때만 묻는다. 알 수 없으면('?') 열 수 있는 것으로 보고 단추를 그대로 둔다(눌렀을 때 아임웹이 알려 준다)
  function probe(again){
    if(typeof fetch!=='function') return;
    ITEMS.forEach(function(it){
      var was=S.reach[it.k]||'';
      if(was&&!(again&&was==='no')) return;                       // 이미 물어봤다. 다시 묻는 것은 막혀 있던 화면뿐
      var u=BASE+it.path; try{ if(new URL(u, window.location.href).origin!==window.location.origin) return; }catch(e){ return; }
      if(!was) S.reach[it.k]='?';
      fetch(u,{ method:'HEAD', credentials:'same-origin', redirect:'manual', cache:'no-store' }).then(function(r){
        var now=(r.type==='opaqueredirect'||(r.status>=300&&r.status<400))?'no':(r.ok?'ok':'?');
        if(now===S.reach[it.k]) return;
        var redraw=(now==='no'||S.reach[it.k]==='no'); S.reach[it.k]=now;
        if(redraw&&(S.view==='main'||S.view==='err')) render();
      }, function(){ if(!was) S.reach[it.k]='?'; });
    });
  }
  function load(){
    var my=++S.seq; S.err=''; S.seen=sig();
    if(!sess()){ S.data=null; show('out'); return; }
    if(!S.data){ S.view='wait'; render(); }
    call('my_card').then(function(r){
      if(my!==S.seq) return;
      var j=r.j||{}, k=(typeof j.error==='string')?j.error:'';
      if(r.st===200&&j.ok===true&&j.me&&typeof j.me==='object'&&j.plan&&typeof j.plan==='object'){
        S.data=j; S.view=can(j)?'main':'none'; S.busy=false; render(); if(S.view==='main') probe(false); return; }
      S.data=null;
      if(r.st===401||k==='login'){ S.seen=sig(); show('out', sess()?'로그인 시간이 지났어요. 다시 로그인해 주세요.':''); return; }
      if(k==='pw'){ show('pw'); return; }
      if(k==='member'){ show('nomem'); return; }
      S.err=Object.prototype.hasOwnProperty.call(ERR,k)?ERR[k]:(r.st===429?ERR.too_many:(r.st===0?ERR.network:ERR.not_ready)); S.view='err'; S.busy=false; render(); probe(false);
    });
  }
  function logout(){ S.seq++; drop(); S.data=null; S.seen=sig(); show('out'); if(document.getElementById('s9-side')){ try{ window.location.reload(); }catch(e){} } }   // 같은 페이지에 카드가 있으면 카드도 로그인 전 모양이 되게 새로 부른다

  function setGateErr(msg, keepBusy){ S.gateErr=msg||''; if(!keepBusy) S.busy=false; var el=box.querySelector('[data-gate-err]'); if(el) el.textContent=S.gateErr;
    var b=box.querySelector('form button[type="submit"]'); if(b) b.disabled=!!keepBusy; }
  function fv(f,n){ var el=f.querySelector('[name="'+n+'"]'); return el?String(el.value||''):''; }
  box.addEventListener('submit', function(e){
    var f=e.target, kind=f&&f.getAttribute&&f.getAttribute('data-form'); if(!kind) return; e.preventDefault();
    if(S.busy) return;
    if(kind==='login'){
      var mail=fv(f,'e').trim().toLowerCase(), pw=fv(f,'p');
      if(!mail||!pw){ setGateErr('아이디(이메일)와 비밀번호를 적어 주세요.'); return; }
      S.busy=true; setGateErr('', true);
      auth('POST','token?grant_type=password',{ email:mail, password:pw }).then(function(r){
        if(r.ok&&keep(r.j, mail)){ S.busy=false; S.gateErr=''; S.data=null; load(); return; }
        setGateErr(r.st===429?'로그인을 너무 자주 시도했어요. 잠시 뒤에 다시 해 주세요.':(r.j&&r.j.error_code==='email_not_confirmed')?'메일 인증이 아직 안 됐어요. 받은 메일의 링크를 먼저 눌러 주세요.':'아이디(이메일)나 비밀번호가 맞지 않아요.');
      }, function(){ setGateErr(ERR.network); });
    } else if(kind==='pw'){
      var p1=fv(f,'p'), p2=fv(f,'q');
      if(p1.length<6){ setGateErr('새 비밀번호는 6자 이상으로 정해 주세요.'); return; }
      if(p1!==p2){ setGateErr('두 칸의 비밀번호가 서로 달라요.'); return; }
      S.busy=true; setGateErr('', true);
      token().then(function(t){
        if(!t){ show('out','로그인 시간이 지났어요. 다시 로그인해 주세요.'); return; }
        return auth('PUT','user',{ password:p1 },t).then(function(r){
          if(r.ok){ try{ localStorage.removeItem(LS_PW); }catch(e){} S.busy=false; S.gateErr=''; S.data=null; load(); return; }
          if(r.st===401){ show('out','로그인 시간이 지났어요. 다시 로그인해 주세요.'); return; }
          setGateErr((r.j&&r.j.error_code==='same_password')?'지금 비밀번호와 달라야 해요.':(r.j&&r.j.error_code==='weak_password')?'더 어려운 비밀번호로 정해 주세요.':'비밀번호를 바꾸지 못했어요. 잠시 뒤에 다시 해 주세요.');
        });
      }).catch(function(){ setGateErr(ERR.network); });
    }
  });
  box.addEventListener('click', function(e){
    var b=e.target&&e.target.closest&&e.target.closest('[data-c]'); if(!b||!box.contains(b)) return; var c=b.getAttribute('data-c');
    if(c==='login') show('login');   // 저장 자리에 로그인이 남아 있어도 로그인 창을 연다(다른 곳에서 로그아웃해 서버에서는 이미 끊긴 로그인일 수 있다 — 2027-01-02 실제 브라우저에서 확인)
                                     // 카드가 보이는 화면에서는 이 누름이 여기까지 오지 않는다(카드가 먼저 가로채 제 로그인을 연다)
    else if(c==='cancel') show('out');
    else if(c==='logout') logout();
    else if(c==='reload'){ if(S.busy) return; S.data=null; S.reach={}; load(); }
  });

  // 다른 곳(카드·다른 탭)에서 로그인·로그아웃했는지: 저장 자리의 계정이 달라졌으면 다시 묻는다. 창으로 돌아왔을 때 막혀 있던 화면은 다시 확인한다
  function watch(){ if(S.busy) return; var s=sig(); if(s===S.seen) return; S.seen=s; S.data=null; load(); }
  setInterval(watch, 1500);
  window.addEventListener('storage', function(e){ if(!e||e.key===LS||e.key===null) watch(); });
  window.addEventListener('focus', function(){
    watch(); if(S.view==='main') probe(true);
  });

  S.seen=sig(); load();
})();

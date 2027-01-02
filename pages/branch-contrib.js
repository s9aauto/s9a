/* S9 회원 기여 현황 — S9 지점 페이지(/s9team) 「운영」 쪽의 운영진 전용 화면 (2027-01-01 · 20270102a)
   · 여는 길: /s9team 의 「운영」 목록 → 회원 기여 현황 (주소 /s9team?view=contrib). branch.js 가 자리(#s9-contrib)를 만들고 이 파일을 부른다.
   · 로그인: S9 회원 로그인(검수함·정비제원 화면과 같은 계정, 같은 저장 키 s9_member_session_v1).
     이 파일에는 키가 없다 — 로그인에 쓰는 공개 키와 서버 주소는 branch.js 가 넘겨준다(script 의 data-sb · data-key).
   · 운영진인지는 서버(Supabase 함수 member-profile)가 로그인 토큰의 주인을 S9지점 명단에서 찾아 확인한다. 화면은 권한을 판단하지 않는다.
   · 보는 화면이다. 바꾸는 기능은 XIO 수료 켜기·끄기 하나뿐이다(2027-01-02 대표 지시 "xio 수료는 관리자가 활성화" — 서버가 운영진인지 확인한 뒤에만 바뀐다).
     회원 이름·이메일이 보이므로 운영진에게만 열린다.
   · 되돌리기: branch.js 에서 「회원 기여 현황」 줄과 이 파일을 부르는 묶음을 빼면 된다(위젯의 커밋 해시를 예전 것으로).
   · 클래스 이름 주의(2027-01-01 밤 고침 · 20270101c): 아임웹 공통 모양이 이름 num 과 btn 에 걸려 있다. num 은 어떤 태그든 분홍 배경·흰 글씨·inline-block 이 되어
     표의 칸이 칸 구실을 못 하고 한곳에 겹쳤다. 그래서 숫자 칸은 s9c-num 을 쓴다. 새 이름을 붙일 때는 운영 페이지에서 겹치는 공통 모양이 없는지 먼저 본다. */
(function(){
  'use strict';
  if(window.__s9BranchContrib) return; window.__s9BranchContrib=true;
  var cs=document.currentScript||document.querySelector('script[data-s9-contrib]');
  var box=document.getElementById('s9-contrib');
  if(!box||!cs) return;
  var SB=String(cs.getAttribute('data-sb')||'').replace(/\/+$/,''), KEY=String(cs.getAttribute('data-key')||'');
  if(!/^https:\/\/[a-z0-9]{8,40}\.supabase\.co$/.test(SB)||!KEY){ box.textContent='화면 설정을 읽지 못했어요. 지점 메뉴에서 다시 열어 주세요.'; return; }
  var FN=SB+'/functions/v1/member-profile';
  var LS='s9_member_session_v1', LS_PW='s9_member_mustpw';        // S9 회원 로그인 저장 자리 {a:토큰, r, e:만료(초), m:이메일}
  var HOME='https://s9a.co.kr/s9team', REVIEW_URL='https://s9a.co.kr/s9review', MANUAL_URL='https://s9a.co.kr/manual_admin', WORKLOG_ADMIN='https://s9a.co.kr/work_admin';

  var css=''
  +'#s9-branch .hub.slim{max-width:1200px;padding-bottom:0}'
  +'#s9-branch .hub.slim .back{margin:14px 0 0;font-size:14px}#s9-branch .hub.slim .back a{color:inherit;text-decoration:underline;text-underline-offset:3px}'
  +'#s9-contrib{font-family:"Pretendard Variable",Pretendard,"Noto Sans KR",system-ui,sans-serif;color:#1f2937;max-width:1200px;margin:0 auto;padding:16px 20px 56px;font-size:14px;line-height:1.5;word-break:keep-all;overflow-wrap:normal;text-align:left}'
  +'#s9-contrib *{box-sizing:border-box}'
  +'#s9-contrib h2{font-size:20px;margin:0 0 4px;font-weight:700}#s9-contrib h3{font-size:15px;margin:0 0 8px;font-weight:700}'
  +'#s9-contrib .sub{color:#6b7280;font-size:13px;margin:0}'
  +'#s9-contrib .top{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap;margin:0 0 14px}'
  +'#s9-contrib .ctl{display:flex;gap:8px;align-items:center;font-size:13px;color:#4b5563;flex-wrap:wrap}'
  +'#s9-contrib select,#s9-contrib input{border:1px solid #d1d5db;border-radius:8px;padding:7px 9px;font-size:13px;background:#fff;font-family:inherit;color:inherit;height:auto;width:auto;margin:0}'
  +'#s9-contrib .btn{border:1px solid #d1d5db;border-radius:8px;padding:7px 12px;font-size:13px;line-height:1.5;cursor:pointer;background:#fff;color:#1f2937;font-family:inherit;white-space:nowrap;text-decoration:none;display:inline-block}'
  +'#s9-contrib .btn.pri{background:#1f2937;border-color:#1f2937;color:#fff;font-weight:600}'
  +'#s9-contrib .btn:disabled{opacity:.5;cursor:default}'
  +'#s9-contrib .card{background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:14px 16px;margin:0 0 12px;box-shadow:0 1px 2px rgba(0,0,0,.04)}'
  +'#s9-contrib .sum{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;margin:0 0 12px}'
  +'#s9-contrib .sum button{text-align:left;background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:12px 14px;cursor:pointer;font-family:inherit;color:inherit}'
  +'#s9-contrib .sum button[aria-pressed="true"]{border-color:#2563eb;box-shadow:0 0 0 2px rgba(37,99,235,.15)}'
  +'#s9-contrib .sum b{display:block;font-size:22px;line-height:1.2}#s9-contrib .sum span{font-size:12px;color:#6b7280;display:block}'
  +'#s9-contrib .note{font-size:13px;color:#4b5563;margin:0;overflow-wrap:anywhere}#s9-contrib .note + .note{margin-top:6px}#s9-contrib .note a{color:#1d4ed8}'
  +'#s9-contrib .warn{background:#fffbeb;border-color:#fde68a}'
  +'#s9-contrib .flt{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:0 0 10px}'
  +'#s9-contrib .seg{display:inline-flex;border:1px solid #d1d5db;border-radius:8px;overflow:hidden}'
  +'#s9-contrib .seg button{border:0;background:#fff;padding:7px 12px;font-size:13px;cursor:pointer;font-family:inherit;color:#4b5563}'
  +'#s9-contrib .seg button + button{border-left:1px solid #d1d5db}#s9-contrib .seg button[aria-pressed="true"]{background:#1f2937;color:#fff}'
  +'#s9-contrib .scroll{overflow-x:auto}'
  +'#s9-contrib table{width:100%;border-collapse:collapse;font-size:13px;min-width:1060px;margin:0;background:transparent}'
  +'#s9-contrib [data-rows] > tr > td:first-child{min-width:210px;overflow-wrap:anywhere}'
  +'#s9-contrib th{text-align:left;font-weight:600;color:#4b5563;font-size:12px;padding:8px 8px;border:0;border-bottom:1px solid #e5e7eb;white-space:nowrap;background:transparent}'
  +'#s9-contrib td{padding:9px 8px;border:0;border-bottom:1px solid #f3f4f6;vertical-align:top}'
  +'#s9-contrib td small{display:block;color:#6b7280;font-size:12px}#s9-contrib td .big{font-weight:700;font-size:14px}'
  +'#s9-contrib td.s9c-num{white-space:nowrap}'
  +'#s9-contrib [data-rows] > tr[data-row] > td:last-child{position:sticky;right:0;background:#fff;box-shadow:-10px 0 8px -8px rgba(0,0,0,.10)}'   // 표가 옆으로 넘칠 때도 [기록 보기] 단추는 보이게
  +'#s9-contrib .tag{display:inline-block;border-radius:999px;padding:2px 9px;font-size:12px;font-weight:600;white-space:nowrap}'
  +'#s9-contrib .tag.on{background:#dcfce7;color:#166534}#s9-contrib .tag.quiet{background:#fef3c7;color:#92400e}#s9-contrib .tag.none{background:#f3f4f6;color:#4b5563}'
  +'#s9-contrib .tag.br{background:#e0e7ff;color:#3730a3}#s9-contrib .tag.ops{background:#fde9e0;color:#b8390c}#s9-contrib .tag.x{background:#f3f4f6;color:#374151;margin-right:3px}'
  +'#s9-contrib .tag.maybe{background:#fff;color:#92400e;border:1px dashed #d97706;margin-right:3px}'
  +'#s9-contrib .blkline{color:#9a3412;font-size:12px;display:block}'
  +'#s9-contrib tr.det td{background:#f9fafb;padding:12px 14px}'
  +'#s9-contrib .det2{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:16px}'
  +'#s9-contrib .det2 table{min-width:0}#s9-contrib .det2 th,#s9-contrib .det2 td{white-space:nowrap}#s9-contrib .det2 td:nth-child(3){white-space:normal}#s9-contrib .det2 td,#s9-contrib .det2 dd{overflow-wrap:anywhere}#s9-contrib .det2 dl{margin:0;display:grid;grid-template-columns:90px minmax(0,1fr);gap:4px 10px;font-size:13px}'
  +'#s9-contrib .det2 dt{color:#6b7280;font-weight:400}#s9-contrib .det2 dd{margin:0}'
  +'#s9-contrib .msg{padding:18px;text-align:center;color:#4b5563;margin:0}#s9-contrib .msg.er{color:#b91c1c}'
  +'#s9-contrib .s9c-xio{margin:0 0 4px}#s9-contrib .s9c-btns{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0 0}'
  +'#s9-contrib .s9c-lab{display:block;font-size:12px;color:#6b7280;margin:8px 0 0}#s9-contrib .s9c-lab select{display:block;width:100%;max-width:100%;margin-top:4px}'
  +'#s9-contrib .note.s9c-er{color:#b91c1c}#s9-contrib .note.s9c-ok{color:#166534}'
  +'#s9-contrib .gate{max-width:420px;margin:8px auto 0}'
  +'#s9-contrib .gate p{margin:0 0 12px;color:#4b5563;font-size:13px}'
  +'#s9-contrib .gate label{display:block;font-size:13px;font-weight:600;color:#374151;margin:0 0 10px}'
  +'#s9-contrib .gate label input{display:block;width:100%;margin-top:5px;padding:10px 11px;font-size:15px}'
  +'#s9-contrib .gate .err{color:#b91c1c;font-size:13px;min-height:20px;margin:0 0 8px}'
  +'#s9-contrib .gate .btns{display:flex;gap:8px;flex-wrap:wrap}'
  +'@media (max-width:860px){#s9-contrib{padding:14px 14px 48px}#s9-contrib .sum{grid-template-columns:repeat(2,minmax(0,1fr))}#s9-contrib .det2{grid-template-columns:minmax(0,1fr)}#s9-contrib [data-rows] > tr[data-row] > td:last-child{position:static;box-shadow:none}}';
  var st=document.createElement('style'); st.setAttribute('data-s9-contrib-css',''); st.textContent=css; document.head.appendChild(st);

  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function num(v){ v=+v; return isFinite(v)?v:0; }
  function pick(map,k,d){ return Object.prototype.hasOwnProperty.call(map,String(k))?map[k]:d; }   // 표에 있는 말만 바꿔 보이고, 없으면 d

  // ── S9 회원 로그인 (검수함·정비제원 화면과 같은 저장 자리. 비밀번호는 Supabase 로그인 서버로만 보내고 어디에도 남기지 않는다) ──
  function sess(){ try{ var x=JSON.parse(localStorage.getItem(LS)||'null'); return (x&&typeof x.a==='string'&&x.a)?x:null; }catch(e){ return null; } }
  function keep(j,mail){ if(!j||!j.access_token) return null; var x={ a:j.access_token, r:j.refresh_token||'', e:Math.floor(Date.now()/1000)+(num(j.expires_in)||3600), m:(j.user&&j.user.email)||mail||'' };
    try{ localStorage.setItem(LS, JSON.stringify(x)); }catch(e){} return x; }
  function drop(){ try{ localStorage.removeItem(LS); localStorage.removeItem(LS_PW); }catch(e){} }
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
        if(r.st>=400&&r.st<500) drop();                 // 갱신 토큰이 더는 통하지 않음 → 다시 로그인
        return '';
      }, function(){ refreshing=null; return ''; });     // 연결 끊김: 저장된 로그인은 그대로 둔다
    return refreshing;
  }
  function call(action, data){
    return token().then(function(t){
      if(!t) return { st:401, j:{ error:'login' } };
      var body={ action:action, session:t }, k; for(k in (data||{})) body[k]=data[k];
      return fetch(FN,{ method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify(body) }).then(function(r){
        return r.json().then(function(j){ return { st:r.status, j:(j&&typeof j==='object')?j:{} }; }, function(){ return { st:r.status, j:{} }; }); });
    }).catch(function(){ return { st:0, j:{ error:'network' } }; });
  }

  var S={ view:'wait', days:30, data:null, err:'', gateErr:'', loading:false, who:'all', status:'all', q:'', sort:'recent', open:'', det:{}, detErr:{}, seq:0, busy:false, x:{}, note:{} };   // x: XIO 수료 칸의 상태 {id, mode:''|'off'|'pick', roster, sel, busy, err} · note: 계정별 안내 글
  var ERR={ login:'로그인 시간이 지났어요. 다시 로그인해 주세요.', forbidden:'이 계정은 운영진이 아니에요.',
    pw:'처음 비밀번호를 먼저 바꿔 주세요.', not_ready:'아직 준비 중이에요. 서버에 이 기능이 올라가지 않았어요.',
    too_many:'요청이 많아요. 잠시 뒤에 다시 눌러 주세요.', network:'서버에 닿지 못했어요. 잠시 뒤에 다시 눌러 주세요.', bad_request:'요청이 맞지 않아요.' };
  function errKey(r){ var k=r&&r.j&&r.j.error; if(pick(ERR,k,'')) return k; return r&&r.st===401?'login':r&&r.st===403?'forbidden':r&&r.st===429?'too_many':r&&(r.st===404||r.st>=500)?'not_ready':'network'; }

  function dayNum(d){ var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(d||'')); return m?Date.UTC(+m[1],+m[2]-1,+m[3])/864e5:null; }
  function ago(d){ var a=dayNum(S.data&&S.data.today), b=dayNum(d); if(a==null||b==null) return ''; var n=a-b; return n<=0?'오늘':n+'일 전'; }
  var ST_LABEL={ active:'기여 중', quiet:'최근 없음', none:'기록 없음' }, ST_CLASS={ active:'on', quiet:'quiet', none:'none' };
  var BLK={ pw:'처음 비밀번호 — 로그인 기록이 쌓이지 않아요', nologin:'로그인 계정 없음 — 로그인 기록이 쌓이지 않아요', off:'꺼진 계정' };
  var KIND={ worklog:'작업일지', labor:'작업시간 제안', spec:'제원정보 접수', 'case':'정비사례 인정', adjust:'운영자 가감' };
  var EV_ST={ 'new':'검수 대기', exported:'검수 중', registered:'등록됨', pending:'검수 대기', revision:'보완 요청', approved:'승인', rejected:'거절', gone:'접수 삭제됨' };
  var PF_ST={ 'private':'비공개', pending:'공개 확인 대기', 'public':'공개 중', hidden:'운영자 숨김' };
  var MODE={ off:'꺼짐', test:'시험(지정 계정만)', on:'켜짐' };
  var LOG_ACT={ spec:'제원정보 인정', spec_name:'제원정보 인정(이름 일치)', spec_remove:'제원정보 인정 취소', 'case':'정비사례 인정', case_remove:'정비사례 인정 취소', adjust:'점수 가감',
    grade:'등급 지정', approve:'공개 확인', hide:'숨김 처리', xio:'XIO 수료 활성화', xio_clear:'XIO 수료 해제', study_clear:'스터디 연결 해제',
    branch_set:'S9지점 명단에 올림', branch_remove:'S9지점 명단에서 내림', branch_link:'작업일지 작업자 연결', branch_link_name:'작업일지 작업자 연결(이름)', branch_unlink:'작업일지 작업자 연결 해제' };
  function shown(m){ return String(m.label||m.name||''); }
  function xioTags(x){ return (x.bmw?'<span class="tag x">BMW</span>':'')+(x.benz?'<span class="tag x">벤츠</span>':'')+(x.vag?'<span class="tag x">VAG</span>':''); }
  function xioWords(x){ return [x.bmw?'BMW':'',x.benz?'벤츠':'',x.vag?'VAG':''].filter(Boolean).join(' · '); }

  function rows(){
    var d=S.data, list=(d&&d.members)||[], q=S.q.trim().toLowerCase();
    list=list.filter(function(m){
      if(S.who==='branch'&&!m.branch) return false; if(S.who==='member'&&m.branch) return false;
      if(S.status==='blocked'){ if(!m.blocked) return false; } else if(S.status!=='all'&&m.status!==S.status) return false;
      if(q){ var p=m.profile||{}; if([m.label,m.name,m.email,p.display_name,p.shop_name].join('\n').toLowerCase().indexOf(q)<0) return false; }
      return true; });
    var rc=function(m){ var r=m.recent||{}; return num(r.labor)+num(r.spec)+num(r.cases)+num((m.worklog||{}).recent); }, nm=function(m){ return shown(m)||String(m.email||''); };
    var by={ recent:function(a,b){ var x=dayNum((a.last||{}).contrib), y=dayNum((b.last||{}).contrib); return (y==null?-1:y)-(x==null?-1:x)||num((b.stats||{}).score)-num((a.stats||{}).score)||nm(a).localeCompare(nm(b),'ko'); },
      count:function(a,b){ return rc(b)-rc(a)||by.recent(a,b); },
      score:function(a,b){ return num((b.stats||{}).score)-num((a.stats||{}).score)||nm(a).localeCompare(nm(b),'ko'); },
      name:function(a,b){ return nm(a).localeCompare(nm(b),'ko'); } };
    return list.slice().sort(by[S.sort]||by.recent);
  }
  function small(parts){ return parts.filter(Boolean).map(function(t){ return '<small>'+t+'</small>'; }).join(''); }   // 작은 글은 한 줄에 하나씩
  var COLS=10;
  function rowHtml(m){
    var s=m.stats||{}, r=m.recent||{}, l=m.last||{}, p=m.profile||null, g=m.grade||{}, sd=m.study||{}, x=m.xio||{}, xm=m.xio_maybe||null, w=m.worklog||{}, id=esc(m.id);
    var xio=x.linked?(xioTags(x)||'<small>이수 과목 없음</small>')
      :xm?'<span class="tag maybe">확인 전</span>'+xioTags(xm)+'<small>이수자 명단에 '+(xm.by==='phone'?'이름·번호가':'이름이')+' 같은 사람이 있어요</small>':'';
    return '<tr data-row="'+id+'">'
      +'<td><span class="big">'+esc(shown(m)||'(이름 없음)')+'</span>'+(m.branch?' <span class="tag br">S9지점</span>':'')+(m.ops?' <span class="tag ops">운영진</span>':'')+(m.test?' <span class="tag x">시험 대상</span>':'')
        +(m.label&&m.name&&m.label!==m.name?'<small>'+esc(m.name)+'</small>':'')
        +'<small>'+esc(m.email)+'</small>'+(p&&(p.shop_name||p.display_name)?'<small>'+esc([p.display_name,p.shop_name].filter(Boolean).join(' · '))+'</small>':'')
        +(m.blocked?'<span class="blkline">'+esc(pick(BLK,m.blocked,m.blocked))+'</span>':'')+'</td>'
      +'<td class="s9c-num"><span class="tag '+pick(ST_CLASS,m.status,'none')+'">'+esc(pick(ST_LABEL,m.status,m.status))+'</span>'+(l.contrib?small(['최근 '+esc(l.contrib), ago(l.contrib)]):'')+'</td>'
      +'<td class="s9c-num"><span class="big">승인 '+num(w.reg)+'</span>'+small([num(w.wait)?'검수 대기 '+num(w.wait):'', '기간 안 '+num(w.recent), num(m.links)?'':(m.branch?'이메일 연결 전':'')])+'</td>'
      +'<td class="s9c-num"><span class="big">등록 '+num(s.labor_reg)+'</span>'+small([num(s.labor_wait)?'검수 중 '+num(s.labor_wait):'', '기간 안 제안 '+num(r.labor)])+'</td>'
      +'<td class="s9c-num"><span class="big">승인 '+num(s.spec_reg)+'</span>'+small([num(s.spec_wait)?'검수 중 '+num(s.spec_wait):'', num(s.spec_fix)?'보완 요청 '+num(s.spec_fix):'', '기간 안 접수 '+num(r.spec)])+'</td>'
      +'<td class="s9c-num"><span class="big">'+num(s.case_reg)+'</span>'+small(['기간 안 '+num(r.cases)])+'</td>'
      +'<td class="s9c-num"><span class="big">'+num(r.visits)+'일</span>'+small(['누적 '+num(s.visit_days)+'일', l.visit?'마지막 '+esc(l.visit):''])+'</td>'
      +'<td class="s9c-num"><span class="big">'+esc(g.name||'')+'</span>'+small([num(s.score)+'점', g.manual?'운영자 지정':''])+'</td>'
      +'<td data-xio>'+(xio||'<small>—</small>')+(sd.linked?'<small>나침반 '+num(sd.done)+'/'+num(sd.total)+'</small>':'')+'</td>'
      +'<td><button type="button" class="btn" data-c="open" data-id="'+id+'" aria-expanded="'+(S.open===m.id?'true':'false')+'">'+(S.open===m.id?'접기':'기록 보기')+'</button></td></tr>'
      +(S.open===m.id?'<tr class="det" data-det="'+id+'"><td colspan="'+COLS+'">'+detHtml(m.id)+'</td></tr>':'');
  }
  function detHtml(id){
    var d=S.det[id]; if(S.detErr[id]) return '<p class="msg er">'+esc(S.detErr[id])+'</p>'; if(!d) return '<p class="msg">불러오는 중…</p>';
    var ev=d.events||[], p=d.profile, x=d.xio||{}, sd=d.study||{}, c=(sd.compass||{}), co=(sd.courses||{});
    var evs=ev.length?'<table><thead><tr><th>날짜</th><th>종류</th><th>내용</th><th>상태</th><th>처리</th></tr></thead><tbody>'+ev.map(function(e){
        var what=e.kind==='worklog'?[e.model,e.what,num(e.minutes)?num(e.minutes)+'분':''].filter(Boolean).join(' · ')
          :e.kind==='labor'?[e.model,e.what].filter(Boolean).join(' · '):e.kind==='spec'?[e.what,e.id?'접수 '+e.id:''].filter(Boolean).join(' · ')
          :e.kind==='case'?[e.ref,e.what].filter(Boolean).join(' · '):[(num(e.points)>0?'+':'')+num(e.points)+'점',e.what].filter(Boolean).join(' · ');
        return '<tr><td class="s9c-num">'+esc(e.day)+'</td><td>'+esc(pick(KIND,e.kind,e.kind))+'</td><td>'+esc(what)+'</td><td>'+(e.status?esc(pick(EV_ST,e.status,e.status)):'')+'</td><td>'+esc(e.by||'')+'</td></tr>'; }).join('')+'</tbody></table>'
        +(num(d.total)>ev.length?'<p class="note">늦은 것부터 '+ev.length+'건만 보여요. 전체 '+num(d.total)+'건.</p>':'')
      :'<p class="note">기여 기록이 아직 없어요.</p>';
    var dl=function(pairs){ return '<dl>'+pairs.filter(function(a){ return a[1]!==''&&a[1]!=null; }).map(function(a){ return '<dt>'+esc(a[0])+'</dt><dd>'+esc(a[1])+'</dd>'; }).join('')+'</dl>'; };
    var pf=p?dl([['프로필',pick(PF_ST,p.state,p.state)],['공개 이름',p.display_name],['상호',p.shop_name],['주소',p.shop_addr],['사이트',p.shop_site],['전화',p.shop_phone],['소개',p.intro]]):'<p class="note">프로필을 아직 만들지 않았어요.</p>';
    var study=sd.linked?('나침반 '+num(c.done)+'/'+num(c.total)+'강'+[['BMW',co.bmw],['벤츠',co.benz],['VAG',co.vag]].filter(function(a){ return a[1]!=null; }).map(function(a){ return ' · '+a[0]+' 과정 '+num(a[1])+'%'; }).join('')):'';
    var vis=(d.visits||[]).map(function(v){ return esc(v.mon)+' '+num(v.days)+'일'; }).join(' · ');
    var lg=(d.log||[]).map(function(g){ return esc(g.at)+' '+esc(pick(LOG_ACT,g.action,g.action))+(g.by?' ('+esc(g.by)+')':''); }).join('<br>');
    var br=d.branch;
    return '<div class="det2"><div><h3>기여 기록</h3>'+evs+'</div><div><h3>계정</h3>'
      +dl([['S9지점',br?(br.ops?'운영진':'명단에 있음'):''],['작업일지 연결',num(d.links)?'작업자 '+num(d.links)+'명(이름·번호)이 이 계정에 이어져 있어요':'이 계정 이메일을 작업일지에 적은 사람이 아직 없어요'],
           ['스터디',study]])
      +'<h3 style="margin-top:12px">XIO 수료</h3>'+xioBox(id,d)
      +'<h3 style="margin-top:12px">프로필</h3>'+pf
      +(vis?'<h3 style="margin-top:12px">달마다 방문한 날</h3><p class="note">'+vis+'</p>':'')
      +(lg?'<h3 style="margin-top:12px">운영자가 한 일</h3><p class="note">'+lg+'</p>':'')+'</div></div>';
  }
  function memberOf(id){ var l=(S.data&&S.data.members)||[], i; for(i=0;i<l.length;i++){ if(l[i].id===id) return l[i]; } return null; }
  // XIO 수료 칸 (운영진이 켜고 끈다). 과목·자격번호는 이수자 명단에 적힌 그대로 따라간다
  function xioBox(id,d){
    var x=(d&&d.xio)||{}, m=memberOf(id)||{}, xm=m.xio_maybe||null, on=S.x.id===id, dis=(on&&S.x.busy)?' disabled':'', h='';
    if(S.note[id]) h+='<p class="note s9c-ok" data-xio-note>'+esc(S.note[id])+'</p>';
    if(x.linked){
      h+='<p class="note" data-xio-state="on"><span class="tag on">수료 확인됨</span> '+esc(xioWords(x)||'이수 과목 없음')+(x.no?' · 자격번호 '+esc(x.no):'')+'</p>';
      if(on&&S.x.mode==='off') h+='<p class="note">이 계정의 XIO 수료 표시를 해제할까요? 이수자 명단은 바뀌지 않아요.</p>'
        +'<div class="s9c-btns"><button type="button" class="btn pri" data-c="xio-off-ok"'+dis+'>해제</button><button type="button" class="btn" data-c="xio-cancel"'+dis+'>취소</button></div>';
      else h+='<div class="s9c-btns"><button type="button" class="btn" data-c="xio-off">수료 해제</button></div>';
    } else if(on&&S.x.mode==='pick'){
      var items=S.x.roster;
      if(!items) h+='<p class="note">이수자 명단을 불러오는 중…</p>';
      else if(!items.length) h+='<p class="note">이수자 명단이 비어 있어요.</p><div class="s9c-btns"><button type="button" class="btn" data-c="xio-cancel">닫기</button></div>';
      else h+='<label class="s9c-lab">이수자 명단에서 고르기<select data-x="xio-sel"><option value="">이수자를 골라 주세요</option>'+items.map(function(it){
          var taken=!!it.member_id&&it.member_id!==id;
          return '<option value="'+esc(it.xio_id)+'"'+(taken?' disabled':'')+(String(S.x.sel||'')===String(it.xio_id)?' selected':'')+'>'
            +esc([it.name,it.biz,xioWords(it),it.no].filter(Boolean).join(' · '))+(taken?' — 다른 계정에 이어짐':'')+'</option>'; }).join('')+'</select></label>'
        +'<div class="s9c-btns"><button type="button" class="btn pri" data-c="xio-pick-ok"'+dis+'>이 사람으로 수료 활성화</button><button type="button" class="btn" data-c="xio-cancel"'+dis+'>취소</button></div>';
    } else {
      h+=xm?'<p class="note" data-xio-state="maybe"><span class="tag maybe">확인 전</span> 이수자 명단에 '+(xm.by==='phone'?'이름·번호가':'이름이')+' 같은 사람이 있어요'+(xioWords(xm)?' ('+esc(xioWords(xm))+')':'')+'. 본인이 맞으면 활성화해 주세요.</p>'
        :'<p class="note" data-xio-state="off">아직 수료로 표시되지 않았어요.</p>';
      h+='<div class="s9c-btns">'+(xm?'<button type="button" class="btn pri" data-c="xio-on"'+dis+'>수료 활성화</button>':'')+'<button type="button" class="btn" data-c="xio-pick"'+dis+'>이수자 명단에서 고르기</button></div>';
    }
    if(on&&S.x.err) h+='<p class="note s9c-er" data-xio-err role="alert">'+esc(S.x.err)+'</p>';
    return '<div class="s9c-xio" data-xio-box>'+h+'</div>';
  }
  function head(ctl){
    var x=sess();
    return '<div class="top"><div><h2>회원 기여 현황</h2><p class="sub">S9지점과 회원 계정마다 작업일지·작업시간 제안·제원정보 업로드·정비사례·방문·XIO 이수를 한곳에서 봅니다. 바꿀 수 있는 것은 XIO 수료 켜기·끄기뿐이에요.</p></div>'
      +'<div class="ctl">'+(ctl||'')+(x?'<span data-me>'+esc(x.m||'로그인됨')+'</span><button type="button" class="btn" data-c="logout">로그아웃</button>':'')+'</div></div>';
  }
  function gateHtml(){
    var v=S.view, x=sess(), er='<div class="err" role="alert" data-gate-err>'+esc(S.gateErr)+'</div>';
    if(v==='login') return '<form class="card gate" novalidate data-form="login"><h3>운영진 로그인</h3>'
      +'<p>S9 회원 로그인(데이터 검수함·정비제원 화면)과 같은 계정이에요. 아임웹 사이트 로그인과는 따로예요.</p>'
      +'<label>아이디(이메일)<input type="email" name="e" autocomplete="username" required></label>'
      +'<label>비밀번호<input type="password" name="p" autocomplete="current-password" required></label>'+er
      +'<div class="btns"><button type="submit" class="btn pri"'+(S.busy?' disabled':'')+'>로그인</button><a class="btn" href="'+REVIEW_URL+'">비밀번호를 잊었어요</a></div>'
      +'<p style="margin:12px 0 0">비밀번호 다시 정하기는 데이터 검수함의 로그인 창에서 할 수 있어요.</p></form>';
    if(v==='pw') return '<form class="card gate" novalidate data-form="pw"><h3>비밀번호를 먼저 바꿔 주세요</h3>'
      +'<p><b>'+esc((x&&x.m)||'')+'</b> 계정이 처음 비밀번호 상태예요. 새 비밀번호(6자 이상)를 정한 뒤에 볼 수 있어요.</p>'
      +'<label>새 비밀번호<input type="password" name="p" autocomplete="new-password" required></label>'
      +'<label>한 번 더<input type="password" name="q" autocomplete="new-password" required></label>'+er
      +'<div class="btns"><button type="submit" class="btn pri"'+(S.busy?' disabled':'')+'>비밀번호 바꾸기</button><button type="button" class="btn" data-c="logout">다른 계정으로</button></div></form>';
    if(v==='forbidden') return '<div class="card gate" data-gate="forbidden"><h3>운영진 계정이 아니에요</h3>'
      +'<p>지금 로그인한 계정: <b>'+esc((x&&x.m)||'-')+'</b><br>회원 기여 현황은 운영진으로 지정된 계정으로만 열립니다.</p>'
      +'<div class="btns"><button type="button" class="btn pri" data-c="logout">다른 계정으로 로그인</button><a class="btn" href="'+HOME+'">지점 메뉴로</a></div></div>';
    return '<div class="card"><p class="msg">확인하는 중…</p></div>';
  }
  function render(){
    if(S.view!=='main'){ box.innerHTML=head('')+gateHtml(); return; }
    var d=S.data, h=head('<label>기간 <select data-c="days">'+[[7,'최근 7일'],[30,'최근 30일'],[90,'최근 90일'],[365,'최근 1년']].map(function(o){ return '<option value="'+o[0]+'"'+(S.days===o[0]?' selected':'')+'>'+o[1]+'</option>'; }).join('')+'</select></label>'
      +'<button type="button" class="btn" data-c="reload"'+(S.loading?' disabled':'')+'>새로 고침</button>');
    if(S.err){ box.innerHTML=h+'<div class="card"><p class="msg er" data-err>'+esc(S.err)+'</p></div>'; return; }
    if(!d){ box.innerHTML=h+'<div class="card"><p class="msg">불러오는 중…</p></div>'; return; }
    var all=d.members||[], cnt=function(f){ return all.filter(f).length; }, nb=cnt(function(m){ return m.branch; });
    var cards=[['all','전체 계정',all.length,'S9지점 '+nb+' · 회원 '+(all.length-nb)],['active','기간 안에 기여한 계정',cnt(function(m){ return m.status==='active'; }),esc(d.from)+' ~ '+esc(d.today)],
      ['quiet','기여가 멈춘 계정',cnt(function(m){ return m.status==='quiet'; }),'예전에는 있었으나 기간 안에는 없음'],['none','기여 기록이 없는 계정',cnt(function(m){ return m.status==='none'; }),'방문은 기여로 치지 않아요'],
      ['blocked','로그인 기록이 쌓이지 않는 계정',cnt(function(m){ return !!m.blocked; }),'처음 비밀번호·로그인 없음·꺼짐']];
    h+='<div class="sum">'+cards.map(function(c){ return '<button type="button" data-c="status" data-v="'+c[0]+'" aria-pressed="'+(S.status===c[0]?'true':'false')+'"><span>'+c[1]+'</span><b>'+c[2]+'</b><span>'+c[3]+'</span></button>'; }).join('')+'</div>';
    var qz=d.queue||{}, un=d.unlinked||{}, us=un.spec||{}, wl=un.worklog;
    if(d.mode!=='on') h+='<div class="card warn"><p class="note" data-mode>회원 프로필(활동 등급) 기능이 지금 「'+esc(pick(MODE,d.mode,d.mode))+'」 상태예요. '
      +(d.mode==='test'?'방문과 로그인 접수 기록은 시험 계정에만 쌓여요.':'지금은 작업일지와 작업시간 제안만 계정별로 집계돼요. 방문과 제원정보 접수는 기능을 켠 뒤부터 쌓여요.')+'</p></div>';
    var xl=cnt(function(m){ return m.xio&&m.xio.linked; }), xq=cnt(function(m){ return !!m.xio_maybe; });
    h+='<div class="card"><p class="note"><b>검수를 기다리는 것</b> — 작업시간 제안 '+num(qz.labor_wait)+'건 (<a href="'+REVIEW_URL+'" target="_blank" rel="noopener">검수함</a>) · 제원정보 접수 '+num(qz.spec_wait)+'건, 보완 요청 '+num(qz.spec_fix)+'건 (<a href="'+MANUAL_URL+'" target="_blank" rel="noopener">승인 화면</a>) · 프로필 공개 확인 '+num(qz.profile_pending)+'건</p>'
      +((num(us.total)||num(un.labor)||(wl&&num(wl.total)))?'<p class="note" data-unlinked><b>계정과 이어지지 않아 아래 표에 없는 기록</b> — '
        +[(wl&&num(wl.total))?'작업일지 '+num(wl.total)+'건 · 작업자 '+num(wl.workers)+'명, 기간 안 '+num(wl.recent)+'건 (작업일지 화면에서 S9 계정 이메일을 적으면 그 사람 계정으로 옮겨져요)':'',
          num(us.total)?'제원정보 접수 '+num(us.total)+'건 (승인 '+num(us.approved)+' · 검수 중 '+num(us.wait)+' · 거절 '+num(us.rejected)+'. 작성자 이름이 회원 한 명과 같아 운영자가 인정할 수 있는 것 '+num(us.by_name)+'건)':'',
          num(un.labor)?'보낸 회원을 찾을 수 없는 제안 '+num(un.labor)+'건':''].filter(Boolean).join(' · ')+'</p>':'')
      +'<p class="note" data-xio-sum><b>XIO 이수</b> — 이수자 명단 '+num(d.xio_total)+'명 가운데 계정과 이어진 사람 '+xl+'명'+(xq?', 이름이 같아 확인이 필요한 계정 '+xq+'개 (표에 「확인 전」으로 보여요. 맞는지 알려 주시면 운영자가 이어요)':'')+'</p></div>';
    var seg=function(key,opts){ return '<span class="seg">'+opts.map(function(o){ return '<button type="button" data-c="'+key+'" data-v="'+o[0]+'" aria-pressed="'+(S[key]===o[0]?'true':'false')+'">'+o[1]+'</button>'; }).join('')+'</span>'; };
    var list=rows();
    h+='<div class="card"><div class="flt">'+seg('who',[['all','전체'],['branch','S9지점'],['member','회원']])
      +seg('status',[['all','모든 상태'],['active','기여 중'],['quiet','최근 없음'],['none','기록 없음'],['blocked','로그인 기록 안 쌓임']])
      +'<input type="search" data-c="q" placeholder="이름·이메일·상호로 찾기" value="'+esc(S.q)+'" style="min-width:200px">'
      +'<label class="ctl">정렬 <select data-c="sort">'+[['recent','최근 기여순'],['count','기간 안 기여 많은 순'],['score','점수순'],['name','이름순']].map(function(o){ return '<option value="'+o[0]+'"'+(S.sort===o[0]?' selected':'')+'>'+o[1]+'</option>'; }).join('')+'</select></label>'
      +'<span class="sub" data-count>'+list.length+'명</span></div>'
      +'<div class="scroll"><table><thead><tr><th>계정</th><th>기여 상태</th><th>작업일지</th><th>작업시간 제안</th><th>제원정보 업로드</th><th>정비사례</th><th>방문(기간 안)</th><th>활동 등급</th><th>XIO 이수·스터디</th><th></th></tr></thead><tbody data-rows>'
      +(list.length?list.map(rowHtml).join(''):'<tr><td colspan="'+COLS+'" class="msg">조건에 맞는 계정이 없어요.</td></tr>')+'</tbody></table></div></div>';
    box.innerHTML=h;
  }
  function clearData(){ S.seq++; S.data=null; S.err=''; S.loading=false; S.open=''; S.det={}; S.detErr={}; S.x={}; S.note={}; }
  function gate(view, msg){ clearData(); S.view=view; S.gateErr=msg||''; S.busy=false; render();
    var f=box.querySelector(view==='login'?'input[name="e"]':view==='pw'?'input[name="p"]':'[data-c="logout"]'); if(f){ try{ f.focus({ preventScroll:true }); }catch(e){} } }
  // 서버 답에 따라 화면을 정한다: 401 → 로그인, 운영진 아님 → 안내, 처음 비밀번호 → 바꾸기
  function routeErr(r){
    var k=errKey(r);
    if(k==='login'){ gate('login', sess()?ERR.login:''); return true; }
    if(k==='forbidden'){ gate('forbidden'); return true; }
    if(k==='pw'){ gate('pw'); return true; }
    return false;
  }
  function load(){
    var my=++S.seq; S.view='main'; S.loading=true; S.err=''; if(!S.data) render();
    return call('admin_overview',{ days:S.days }).then(function(r){
      if(my!==S.seq) return; S.loading=false;
      if(r.st===200&&r.j&&r.j.ok&&Array.isArray(r.j.members)){ S.data=r.j; S.det={}; S.detErr={}; render(); return; }
      if(routeErr(r)) return;
      S.data=null; S.err=ERR[errKey(r)]; render(); });
  }
  function fetchDet(id){
    var my=S.seq;
    return call('admin_member',{ member_id:id }).then(function(r){
      if(my!==S.seq) return;
      if(r.st===200&&r.j&&r.j.ok) { S.det[id]=r.j; delete S.detErr[id]; }
      else { if(routeErr(r)) return; S.detErr[id]=(r.j&&r.j.error==='no_member')?'지금은 없는 회원이에요. 새로 고침해 주세요.':ERR[errKey(r)]; }
      if(S.view==='main'&&S.open===id) render(); });
  }
  function openRow(id){
    if(S.x.busy) return;                                   // XIO 수료를 바꾸는 중에는 줄을 옮기지 않는다
    if(S.open===id){ S.open=''; S.x={}; render(); return; }
    S.open=id; S.x={}; render();
    if(S.det[id]) return;
    fetchDet(id);
  }
  // 바꾼 뒤: 표와 펼친 기록을 다시 받는다 (펼친 줄은 그대로 둔다)
  function reloadKeep(){
    var my=++S.seq, id=S.open; S.loading=true;
    return call('admin_overview',{ days:S.days }).then(function(r){
      if(my!==S.seq) return; S.loading=false;
      if(r.st===200&&r.j&&r.j.ok&&Array.isArray(r.j.members)){ S.data=r.j; S.det={}; S.detErr={}; if(id&&!memberOf(id)) S.open=''; render(); if(S.open) fetchDet(S.open); return; }
      if(routeErr(r)) return;
      S.data=null; S.err=ERR[errKey(r)]; render(); });
  }
  function loadRoster(id){
    if(S.x.roster) return; var my=S.seq;
    call('admin_xio_roster').then(function(r){
      if(my!==S.seq||S.x.id!==id||S.x.mode!=='pick') return;
      if(r.st===200&&r.j&&r.j.ok&&Array.isArray(r.j.items)) S.x.roster=r.j.items;
      else { if(routeErr(r)) return; S.x={ id:id, mode:'', err:ERR[errKey(r)] }; }
      render(); });
  }
  // XIO 수료 켜기(on=true)·끄기(false). xid 가 없으면 서버가 「확인 전」과 같은 규칙으로 명단에서 찾는다
  function xioSet(id,on,xid){
    if(!id||S.x.busy) return;
    S.x={ id:id, mode:S.x.id===id?(S.x.mode||''):'', roster:S.x.id===id?(S.x.roster||null):null, sel:S.x.id===id?(S.x.sel||''):'', busy:true, err:'' }; render();
    var data={ member_id:id, on:!!on }; if(xid!=null) data.xio_id=xid;
    call('admin_xio_set',data).then(function(r){
      if(r.st===200&&r.j&&r.j.ok===true){ S.x={}; S.note={}; S.note[id]=on?'XIO 수료를 활성화했어요.':'XIO 수료 표시를 해제했어요.'; return reloadKeep(); }
      if(routeErr(r)) return;
      var why=(r.st===200&&r.j)?r.j.why:'';
      if(why==='pick'){
        S.x={ id:id, mode:'pick', roster:null, sel:'', busy:false, err:num(r.j.n)>1?'이름이 같은 이수자가 여러 명이에요. 명단에서 골라 주세요.':'이름이 같은 이수자를 찾지 못했어요. 명단에서 골라 주세요.' };
        render(); loadRoster(id); return; }
      S.x.busy=false;
      S.x.err=why==='taken'?'그 이수자는 이미 다른 계정에 이어져 있어요.':why==='member'?'지금은 없는 회원이에요. 새로 고침해 주세요.'
        :why==='fail'?'처리하지 못했어요.'+(r.j.error?' ('+String(r.j.error).slice(0,80)+')':''):ERR[errKey(r)];
      if(why==='taken') S.x.roster=null;
      render(); if(why==='taken'&&S.x.mode==='pick') loadRoster(id); });
  }
  function logout(){
    var x=sess(); drop(); gate('login');
    if(x&&x.a){ try{ auth('POST','logout',null,x.a).catch(function(){}); }catch(e){} }
  }
  function setGateErr(msg){ S.gateErr=msg||''; S.busy=false; var el=box.querySelector('[data-gate-err]'); if(el) el.textContent=S.gateErr; var b=box.querySelector('form button[type="submit"]'); if(b) b.disabled=false; }
  function fv(f,n){ var el=f.querySelector('[name="'+n+'"]'); return el?String(el.value||''):''; }

  box.addEventListener('submit', function(e){
    var f=e.target, kind=f&&f.getAttribute&&f.getAttribute('data-form'); if(!kind) return; e.preventDefault();
    if(S.busy) return;
    var btn=f.querySelector('button[type="submit"]');
    if(kind==='login'){
      var mail=fv(f,'e').trim().toLowerCase(), pw=fv(f,'p');
      if(!mail||!pw){ setGateErr('아이디(이메일)와 비밀번호를 적어 주세요.'); return; }
      S.busy=true; if(btn) btn.disabled=true; setGateErrKeepBusy('');
      auth('POST','token?grant_type=password',{ email:mail, password:pw }).then(function(r){
        if(r.ok&&keep(r.j, mail)){ S.busy=false; S.gateErr=''; load(); return; }
        setGateErr(r.st===429?'로그인을 너무 자주 시도했어요. 잠시 뒤에 다시 해 주세요.':(r.j&&r.j.error_code==='email_not_confirmed')?'메일 인증이 아직 안 됐어요. 받은 메일의 링크를 먼저 눌러 주세요.':'아이디(이메일)나 비밀번호가 맞지 않아요.');
      }, function(){ setGateErr(ERR.network); });
    } else if(kind==='pw'){
      var p1=fv(f,'p'), p2=fv(f,'q');
      if(p1.length<6){ setGateErr('새 비밀번호는 6자 이상으로 정해 주세요.'); return; }
      if(p1!==p2){ setGateErr('두 칸의 비밀번호가 서로 달라요.'); return; }
      S.busy=true; if(btn) btn.disabled=true; setGateErrKeepBusy('');
      token().then(function(t){
        if(!t){ gate('login', ERR.login); return; }
        return auth('PUT','user',{ password:p1 },t).then(function(r){
          if(r.ok){ try{ localStorage.removeItem(LS_PW); }catch(e){} S.busy=false; S.gateErr=''; load(); return; }
          if(r.st===401){ gate('login', ERR.login); return; }
          setGateErr((r.j&&r.j.error_code==='same_password')?'지금 비밀번호와 달라야 해요.':(r.j&&r.j.error_code==='weak_password')?'더 어려운 비밀번호로 정해 주세요.':'비밀번호를 바꾸지 못했어요. 잠시 뒤에 다시 해 주세요.');
        });
      }).catch(function(){ setGateErr(ERR.network); });
    }
  });
  function setGateErrKeepBusy(msg){ S.gateErr=msg||''; var el=box.querySelector('[data-gate-err]'); if(el) el.textContent=S.gateErr; }
  box.addEventListener('click', function(e){
    var b=e.target.closest&&e.target.closest('[data-c]'); if(!b||!box.contains(b)) return; var c=b.getAttribute('data-c'), v=b.getAttribute('data-v');
    if(c==='logout') logout();
    else if(S.view!=='main') return;
    else if(c==='reload'){ if(S.x.busy) return; S.x={}; S.note={}; S.data=null; load(); }
    else if(c==='who'||c==='status'){ if(S.x.busy) return; S[c]=v; S.open=''; S.x={}; render(); }
    else if(c==='open') openRow(b.getAttribute('data-id'));
    else if(c.indexOf('xio-')===0){
      var id=S.open; if(!id||S.x.busy) return;
      if(c==='xio-on') xioSet(id,true,null);
      else if(c==='xio-off'){ S.x={ id:id, mode:'off' }; delete S.note[id]; render(); }
      else if(c==='xio-off-ok') xioSet(id,false,null);
      else if(c==='xio-pick'){ S.x={ id:id, mode:'pick', roster:null, sel:'' }; delete S.note[id]; render(); loadRoster(id); }
      else if(c==='xio-pick-ok'){ var sv=String(S.x.sel||''); if(!/^[0-9]{1,15}$/.test(sv)){ S.x.err='이수자를 먼저 골라 주세요.'; render(); } else xioSet(id,true,+sv); }
      else if(c==='xio-cancel'){ S.x={}; render(); }
    }
  });
  box.addEventListener('change', function(e){
    var el=e.target, c=el&&el.getAttribute&&el.getAttribute('data-c'); if(S.view!=='main') return;
    if(el&&el.getAttribute&&el.getAttribute('data-x')==='xio-sel'){ S.x.sel=String(el.value||''); S.x.err=''; var xe=box.querySelector('[data-xio-err]'); if(xe) xe.textContent=''; return; }
    if(c==='days'){ var n=+el.value; S.days=(n===7||n===90||n===365)?n:30; S.open=''; S.x={}; S.data=null; load(); }
    else if(c==='sort'){ S.sort=el.value; render(); }
  });
  box.addEventListener('input', function(e){
    var el=e.target; if(S.view!=='main'||!el||!el.getAttribute||el.getAttribute('data-c')!=='q') return;
    S.q=String(el.value||'').slice(0,60); S.open=''; S.x={};
    var tb=box.querySelector('[data-rows]'), list=rows();                    // 글자를 치는 동안에는 표만 다시 그린다(입력 칸은 그대로)
    if(tb) tb.innerHTML=list.length?list.map(rowHtml).join(''):'<tr><td colspan="'+COLS+'" class="msg">조건에 맞는 계정이 없어요.</td></tr>';
    var cn=box.querySelector('[data-count]'); if(cn) cn.textContent=list.length+'명';
  });
  // 다른 탭에서 로그아웃하면 받아 둔 자료를 지우고 로그인 창으로 돌아간다
  window.addEventListener('storage', function(e){ if(e&&e.key&&e.key!==LS) return; if(!sess()&&S.view!=='login') gate('login'); });

  if(sess()) load(); else gate('login');
})();

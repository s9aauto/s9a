/* S9 작업 매뉴얼 승인 v6.3 (아임웹 /manual_admin · 관리자 전용) · 화면·스타일·동작 (원본 아임웹 코드 위젯 v6.3 2026-09-28 · 옮김 2026-12-19)
   이 파일은 로더 manual_admin.js 가 10분마다 바뀌는 주소(?t=)로 불러옵니다. 페이지를 고칠 때는 이 파일을 고칩니다.
   · CSS  = 원본 <style> 그대로      · HTML = 원본 마크업 그대로
   · main = 원본 <script> 그대로 (바꾼 곳: 관리자 키·회원 토큰을 저장소에 두지 않고 아임웹 위젯 설정 laborAdminKey · memberToken 에서 읽음, 키 불일치 안내 문구)
   · 자리 div(id="s9-manual_admin")의 data-write-url(작성 페이지 주소)은 원본 #s9ma 의 것과 같은 뜻
   · 관리자 키·회원 토큰·비밀번호는 절대 이 파일에 넣지 마세요 (공개 저장소).
   서버: Edge Function manual-submit (list · get · update · approve · revise · reject)
   반영: push 후 5분쯤 뒤 https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/manual_admin.app.js 를 한 번 열기 */
(function () {
  var NAME = "manual_admin";
  var root = document.getElementById("s9-" + NAME);
  if (!root) { root = document.createElement("div"); root.id = "s9-" + NAME; document.body.appendChild(root); }
  if (root.getAttribute("data-s9-done")) return;
  root.setAttribute("data-s9-done", "1");

  /* ───────────── 스타일 (원본 <style>) ───────────── */
  var CSS = `
  #s9ma{--green:#0b5d3b;--line:#e5e7eb;--muted:#64748b;font-family:'Pretendard',-apple-system,'Apple SD Gothic Neo','Malgun Gothic',sans-serif;color:#111827;max-width:1040px;margin:0 auto;padding:12px;box-sizing:border-box}
  #s9ma *{box-sizing:border-box} #s9ma h1{font-size:19px;color:var(--green);margin:6px 0 10px}
  #s9ma .top{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px} #s9ma input[type=text],#s9ma select,#s9ma textarea{font:inherit;font-size:14px;padding:8px 10px;border:1px solid #cbd5e1;border-radius:8px;width:100%}
  #s9ma .top select{width:auto} #s9ma textarea{min-height:60px;resize:vertical}
  #s9ma .btn{font:inherit;font-size:13px;padding:8px 12px;border-radius:8px;border:1px solid var(--green);background:var(--green);color:#fff;cursor:pointer;white-space:nowrap} #s9ma .btn.sec{background:#fff;color:var(--green)} #s9ma .btn.red{background:#b91c1c;border-color:#b91c1c} #s9ma .btn.amber{background:#b45309;border-color:#b45309} #s9ma .btn.sm{padding:4px 8px;font-size:12px} #s9ma .btn:disabled{opacity:.5}
  #s9ma .wrap{display:grid;grid-template-columns:300px 1fr;gap:12px} @media (max-width:760px){#s9ma .wrap{grid-template-columns:1fr}}
  #s9ma .list{border:1px solid var(--line);border-radius:10px;overflow:auto;max-height:75vh} #s9ma .it{padding:10px;border-bottom:1px solid var(--line);cursor:pointer;font-size:13px} #s9ma .it:hover,#s9ma .it.on{background:#f0f7f3} #s9ma .it .s{font-size:11px;color:var(--muted)}
  #s9ma .doc{border:1px solid var(--line);border-radius:10px;padding:14px;min-height:200px} #s9ma .doc h2{font-size:17px;margin:0 0 6px} #s9ma .meta{font-size:12px;color:var(--muted);margin-bottom:10px;line-height:1.6}
  #s9ma .sec{margin-top:14px} #s9ma .sec h3{font-size:14px;margin:0 0 6px;color:var(--green)} #s9ma table{width:100%;border-collapse:collapse;font-size:13px} #s9ma td,#s9ma th{border-bottom:1px solid var(--line);padding:4px;text-align:left;vertical-align:top} #s9ma td input[type=text]{font-size:13px;padding:5px 7px}
  #s9ma label{display:block;font-size:12px;color:var(--muted);margin:6px 0 3px} #s9ma .g2{display:grid;grid-template-columns:1fr 1fr;gap:8px} #s9ma .g3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px} @media (max-width:560px){#s9ma .g2,#s9ma .g3{grid-template-columns:1fr}}
  #s9ma .step{display:flex;gap:10px;padding:8px 0;border-bottom:1px solid var(--line);font-size:13px} #s9ma .step b{color:var(--green);min-width:22px} #s9ma .step img{max-width:200px;max-height:150px;border-radius:8px;object-fit:contain;background:#eee} #s9ma .step .f{flex:1;min-width:0} #s9ma .step .f input+input{margin-top:4px}
  #s9ma .srcs{display:flex;gap:8px;flex-wrap:wrap} #s9ma .srcs a img{width:140px;height:100px;object-fit:cover;border-radius:8px;border:1px solid var(--line)}
  #s9ma .act{display:flex;gap:8px;align-items:center;margin-top:14px;flex-wrap:wrap;position:sticky;bottom:0;background:#fff;padding:10px 0;border-top:1px solid var(--line)} #s9ma .act textarea{flex:1;min-width:220px;min-height:44px}
  #s9ma .msg{font-size:13px;margin-top:8px;color:var(--muted)} #s9ma .chip{display:inline-block;font-size:11px;padding:2px 7px;border-radius:6px;background:#eef6f1;color:var(--green);margin-right:4px}
  #s9ma .stt{display:inline-block;font-size:11px;padding:2px 7px;border-radius:6px;background:#e5e7eb;color:#374151;margin-right:4px} #s9ma .stt.pending{background:#fef3c7;color:#92400e} #s9ma .stt.revision{background:#fee2e2;color:#991b1b} #s9ma .stt.approved{background:#d1fae5;color:#065f46} #s9ma .stt.rejected{background:#e5e7eb;color:#6b7280}
  #s9ma details{margin-top:8px} #s9ma summary{cursor:pointer;font-size:13px;color:var(--green);font-weight:600} #s9ma pre.ocr{white-space:pre-wrap;font-size:12px;line-height:1.5;background:#f8fafc;border:1px solid var(--line);border-radius:8px;padding:10px;max-height:320px;overflow:auto;margin:6px 0 0}
  #s9ma .note{font-size:12px;color:var(--muted);line-height:1.5} #s9ma .warnbox{background:#fff7ed;border:1px solid #fed7aa;color:#9a3412;border-radius:8px;padding:8px 10px;font-size:13px;margin:8px 0}
`;
  var st = document.createElement("style"); st.setAttribute("data-s9-manual-admin", ""); st.textContent = CSS;
  document.head.appendChild(st);

  /* ───────────── 화면 (원본 마크업) ───────────── */
  var HTML = `
<div id="s9ma" data-write-url="">

<h1>작업 매뉴얼 승인</h1>
<div class="top"><select id="maBrand"><option value="">모든 브랜드</option></select><select id="maStatus"><option value="open">미처리 (대기+보완 요청)</option><option value="pending">대기</option><option value="revision">보완 요청</option><option value="approved">승인됨</option><option value="rejected">거절됨</option><option value="all">전체</option></select><button type="button" class="btn" id="maLoad">새로 고침</button><span class="msg" id="maMsg"></span><span style="flex:1"></span><a id="maWrite" href="#" class="msg" style="display:none;text-decoration:none">✎ 작성 페이지</a></div>
<div class="wrap"><div class="list" id="maList"><div class="it s">불러오는 중…</div></div><div class="doc" id="maDoc"><div class="msg">왼쪽에서 매뉴얼을 고르세요.</div></div></div>
</div>
`;
  root.innerHTML = HTML;
  // 자리 div 에 적은 data-write-url 을 원본 위젯(#s9ma)으로 넘김
  var inner = root.querySelector("#s9ma");
  if (inner && root.hasAttribute("data-write-url")) inner.setAttribute("data-write-url", root.getAttribute("data-write-url"));

  /* ───────────── 동작 (원본 <script>) ───────────── */
  function main(S9MA_ADMIN_KEY, S9MA_TOKEN) {
  var FN='https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/manual-submit', ADMIN_KEY=S9MA_ADMIN_KEY;   // 관리자 키는 이 저장소(공개)에 없음 — 아임웹 위젯 설정 laborAdminKey (manual-submit 의 ADMIN_KEY 와 같은 값)
  var ROOT=document.getElementById('s9ma'), WRITE_URL=(ROOT.getAttribute('data-write-url')||'').trim();
  var $=function(id){ return document.getElementById(id); }, esc=function(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); };
  var KIND={fluid:'오일류·소모품',repair:'고장수리',inspection:'점검·조정'}, STT={pending:'대기',revision:'보완 요청',approved:'승인됨',rejected:'거절됨'}, RT={engine:'엔진',trans:'변속기',model:'모델 등급',diff:'디퍼런셜',grade:'등급·규격',part:'품번',partname:'부품명',other:'기타'};
  var BR={}, CUR=null, ITEMS=[], SPECS=[], PARTS=[], TOOLS=[], WARNS=[], STEPS=[];
  if(WRITE_URL){ $('maWrite').href=WRITE_URL; $('maWrite').style.display=''; }
  function post(body){ body.admin_key=ADMIN_KEY; return fetch(FN,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(r){ return r.json(); }).then(function(d){ if(d&&d.error==='unauthorized') d.error='관리자 키가 서버와 다릅니다 — 아임웹 코드 위젯 설정의 laborAdminKey 와 manual-submit 의 ADMIN_KEY 를 맞춰 주세요'; return d; }); }
  // 브랜드 목록은 meta(회원 토큰 필요 없음? — 필요하므로 작성 페이지와 같은 토큰으로 요청)
  fetch(FN,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'meta',token:S9MA_TOKEN})}).then(function(r){ return r.json(); }).then(function(m){ (m&&m.brands||[]).forEach(function(b){ BR[b.brand]=b.kr; }); $('maBrand').innerHTML='<option value="">모든 브랜드</option>'+Object.keys(BR).map(function(k){ return '<option value="'+esc(k)+'">'+esc(BR[k])+'</option>'; }).join(''); renderList(); }).catch(function(){});
  $('maBrand').addEventListener('change',renderList); $('maStatus').addEventListener('change',load); $('maLoad').onclick=load; load();
  function load(){ $('maMsg').textContent='불러오는 중…'; var st=$('maStatus').value; post({action:'list',status:st==='open'?'all':st}).then(function(d){ if(!d||!d.items){ $('maMsg').textContent=(d&&d.error)||'실패'; return; } ITEMS=st==='open'?d.items.filter(function(x){ return x.status==='pending'||x.status==='revision'; }):d.items; renderList(); }).catch(function(){ $('maMsg').textContent='서버 연결 실패'; }); }
  function renderList(){ var b=$('maBrand').value; var items=ITEMS.filter(function(x){ return !b||x.brand===b; }); $('maMsg').textContent=items.length+'건'+(b?' ('+(BR[b]||b)+')':'');
    if(!items.length&&$('maStatus').value==='open'){ $('maMsg').textContent='미처리 0건 — 대기·보완 요청 상태인 매뉴얼이 없습니다'; }
    $('maList').innerHTML=items.map(function(x){ return '<div class="it'+(CUR&&CUR.id===x.id?' on':'')+'" data-id="'+x.id+'"><div><span class="stt '+esc(x.status)+'">'+esc(STT[x.status]||x.status)+'</span><span class="chip">'+esc(BR[x.brand]||x.brand||'')+'</span><b>'+esc(x.title)+'</b></div><div class="s">#'+x.id+' · '+esc(KIND[x.kind]||x.kind)+' · '+esc(x.pattern||'-')+' · '+esc(x.model_label||x.series||'')+(x.engine_code?' · '+esc(x.engine_code):'')+(x.revision_count?' · 재접수 '+x.revision_count+'회':'')+'</div><div class="s">'+esc(x.author_name||'익명')+' · '+esc(String(x.created_at||'').slice(0,16).replace('T',' '))+(x.review_note?' · 메모: '+esc(String(x.review_note).slice(0,40)):'')+'</div></div>'; }).join('')||'<div class="it s">없음</div>'; }
  $('maList').addEventListener('click',function(e){ var it=e.target.closest('.it[data-id]'); if(!it) return; open(+it.dataset.id); });
  function open(id, after){ $('maDoc').innerHTML='<div class="msg">불러오는 중…</div>'; post({action:'get',id:id}).then(function(d){ if(!d||!d.doc){ $('maDoc').innerHTML='<div class="msg">'+esc((d&&d.error)||'실패')+'</div>'; return; } CUR=d.doc; render(d.doc); renderList(); if(after) after(); }); }

  // ── 표 편집 도우미 ──
  function inp(cls,i,k,v,ph,w){ return '<td'+(w?' style="width:'+w+'"':'')+'><input type="text" data-'+cls+'="'+i+'" data-k="'+k+'" value="'+esc(v)+'" placeholder="'+(ph||'')+'"></td>'; }
  function renderSpecs(){ $('maSpecs').innerHTML=SPECS.map(function(s,i){ return '<tr>'+inp('spec',i,'name',s.name,'항목')+inp('spec',i,'value',s.value,'값','22%')+inp('spec',i,'unit',s.unit,'단위','14%')+'<td style="width:56px;text-align:center"><input type="checkbox" data-spec="'+i+'" data-k="verified"'+(s.verified?' checked':'')+'></td><td style="width:34px"><button type="button" class="btn sec sm" data-del="spec:'+i+'">×</button></td></tr>'; }).join(''); }
  function renderParts(){ $('maParts').innerHTML=PARTS.map(function(p,i){ return '<tr>'+inp('part',i,'name',p.name,'부품명')+inp('part',i,'part_no',p.part_no,'품번','34%')+inp('part',i,'qty',p.qty,'수량','12%')+'<td style="width:34px"><button type="button" class="btn sec sm" data-del="part:'+i+'">×</button></td></tr>'; }).join(''); }
  function renderTools(){ $('maTools').innerHTML=TOOLS.map(function(t,i){ return '<tr>'+inp('tool',i,'name',t.name,'공구명')+inp('tool',i,'tool_no',t.tool_no,'번호','38%')+'<td style="width:34px"><button type="button" class="btn sec sm" data-del="tool:'+i+'">×</button></td></tr>'; }).join(''); }
  function renderWarns(){ $('maWarns').innerHTML=WARNS.map(function(w,i){ return '<div style="display:flex;gap:6px;margin-bottom:5px"><input type="text" data-warn="'+i+'" value="'+esc(w)+'"><button type="button" class="btn sec sm" data-del="warn:'+i+'">×</button></div>'; }).join(''); }
  function renderSteps(){ $('maSteps').innerHTML=STEPS.map(function(s,i){ return '<div class="step"><b>'+(i+1)+'</b><div class="f"><input type="text" data-step="'+i+'" data-k="text" value="'+esc(s.text)+'" placeholder="단계 문장"><input type="text" data-step="'+i+'" data-k="caution" value="'+esc(s.caution)+'" placeholder="주의 (선택)"><div style="margin-top:4px;display:flex;gap:4px"><button type="button" class="btn sec sm" data-mv="up:'+i+'">↑</button><button type="button" class="btn sec sm" data-mv="down:'+i+'">↓</button><button type="button" class="btn sec sm" data-del="step:'+i+'">×</button>'+(s.photo?'<span class="note" style="align-self:center">사진 유지</span>':'')+'</div></div>'+(s.photo_url?'<img src="'+esc(s.photo_url)+'" alt="">':'')+'</div>'; }).join('')||'<div class="note">단계 없음</div>'; }
  function renderAll(){ renderSpecs(); renderParts(); renderTools(); renderWarns(); renderSteps(); }
  $('maDoc').addEventListener('input',function(e){ var t=e.target, k=t.dataset.k; if(t.dataset.spec!=null) SPECS[+t.dataset.spec][k]=t.type==='checkbox'?t.checked:t.value; else if(t.dataset.part!=null) PARTS[+t.dataset.part][k]=t.value; else if(t.dataset.tool!=null) TOOLS[+t.dataset.tool][k]=t.value; else if(t.dataset.warn!=null) WARNS[+t.dataset.warn]=t.value; else if(t.dataset.step!=null) STEPS[+t.dataset.step][k]=t.value; });
  $('maDoc').addEventListener('change',function(e){ var t=e.target; if(t.dataset.spec!=null&&t.type==='checkbox') SPECS[+t.dataset.spec].verified=t.checked; });
  $('maDoc').addEventListener('click',function(e){ var t=e.target.closest('button'); if(!t) return; var d=t.dataset;
    if(d.add){ if(d.add==='spec') SPECS.push({name:'',value:'',unit:'',verified:true}); if(d.add==='part') PARTS.push({name:'',part_no:'',qty:''}); if(d.add==='tool') TOOLS.push({name:'',tool_no:''}); if(d.add==='warn') WARNS.push(''); if(d.add==='step') STEPS.push({text:'',caution:'',photo:'',photo_url:''}); renderAll(); return; }
    if(d.del){ var p=d.del.split(':'), i=+p[1]; if(p[0]==='spec') SPECS.splice(i,1); if(p[0]==='part') PARTS.splice(i,1); if(p[0]==='tool') TOOLS.splice(i,1); if(p[0]==='warn') WARNS.splice(i,1); if(p[0]==='step'){ if(!confirm('이 단계를 뺄까요?')) return; STEPS.splice(i,1); } renderAll(); return; }
    if(d.mv){ var q=d.mv.split(':'), j=+q[1]; if(q[0]==='up'&&j>0){ var x=STEPS.splice(j,1)[0]; STEPS.splice(j-1,0,x); } if(q[0]==='down'&&j<STEPS.length-1){ var y=STEPS.splice(j,1)[0]; STEPS.splice(j+1,0,y); } renderSteps(); return; } });
  function parseLine(s){ var toks=String(s||'').trim().split(/\s+/).filter(Boolean); if(!toks.length) return null; var chassis='', engine='', rest=[]; toks.forEach(function(t){ var u=t.toUpperCase(); if(!engine&&(/^(OM|M)\d{3}(\.\d{3})?$/.test(u)||/^\d{3}\.\d{3}$/.test(u))){ engine=u; return; } if(/^[BNS]\d{2}$/.test(u)){ if(chassis&&!engine) engine=u; else if(!chassis) chassis=u; else rest.push(t); return; } if(!chassis&&(/^[A-Z]{0,2}\d{3}$/.test(u)||/^\d{3}\.\d+$/.test(u)||/^[A-Z]\d{2}$/.test(u)||/^\d[A-Z]$/.test(u))){ chassis=u; return; } rest.push(t); }); if(!chassis) return null; var note=''; var m=rest.join(' ').match(/^(.*?)\s*※\s*(.*)$/); if(m){ rest=[m[1]]; note=m[2]; } return {chassis:chassis, model:rest.join(' ').trim(), engine:engine, note:note}; }
  function applyLine(a){ return [a.chassis, a.model, a.engine].filter(Boolean).join(' ')+(a.note?' ※ '+a.note:''); }

  var ENGINE_JOBS=['engine_oil','coolant','belt','timing','camshaft_position','engine_mount','supercharger_oil','air_filter','fuel_filter','oil_leak','refrigerant','battery'], TRANS_JOBS=['atf','transfer','front_diff','rear_diff'];
  function ruleWarn(d){ var j=(d.job_key||'').trim(); if(ENGINE_JOBS.indexOf(j)>=0&&(d.trans_match||'').trim()) return '엔진 작업(job_key '+j+') 매뉴얼에 변속기 규칙 "'+d.trans_match+'"이 있습니다. 규칙은 모두 만족해야 붙으므로, 변속기 표기가 다르면 어떤 페이지에도 안 붙습니다.'; if(TRANS_JOBS.indexOf(j)>=0&&(d.engine_match||'').trim()) return '변속기·디퍼런셜 작업 매뉴얼에 엔진 규칙 "'+d.engine_match+'"이 있습니다. 보통 필요 없는 제한입니다.'; return ''; }
  function render(d){ SPECS=(d.specs||[]).map(function(s){ return {name:s.name||'',value:String(s.value==null?'':s.value),unit:s.unit||'',verified:!!s.verified}; }); PARTS=(d.parts||[]).map(function(p){ return {name:p.name||'',part_no:p.part_no||'',qty:String(p.qty==null?'':p.qty)}; }); TOOLS=(d.tools||[]).map(function(t){ return {name:t.name||'',tool_no:t.tool_no||''}; }); WARNS=(d.warnings||[]).map(String); STEPS=(d.steps||[]).map(function(s){ return {text:s.text||'',caution:s.caution||'',photo:s.photo||'',photo_url:s.photo_url||''}; });
    var sc=(d.scope||[]).map(function(r){ return '<div style="font-size:13px;padding:3px 0;border-bottom:1px dashed var(--line)"><span class="chip">'+esc(RT[r.type]||r.type)+'</span>'+esc(r.label||r.value)+(r.question?' — <span style="color:var(--muted)">'+esc(r.question)+'</span>':'')+' <b style="color:'+(r.on?'var(--green)':'#b45309')+'">'+(r.on?'예':'아니오')+'</b>'+(r.evidence?' <span class="note">근거: '+esc(r.evidence)+'</span>':'')+'</div>'; }).join('');
    var srcs=(d.source_files||[]).map(function(f){ return f.url?'<a href="'+esc(f.url)+'" target="_blank" rel="noopener" title="'+esc(f.note||'')+'"><img src="'+esc(f.url)+'" alt=""></a>':''; }).join('');
    var brandOpts=Object.keys(BR).length?Object.keys(BR):['mb','bmw','audi','mini','porsche','vw']; if(brandOpts.indexOf(d.brand)<0) brandOpts.push(d.brand);
    $('maDoc').innerHTML='<h2>#'+d.id+' <span class="stt '+esc(d.status)+'">'+esc(STT[d.status]||d.status)+'</span>'+esc(d.title)+'</h2>'
      +'<div class="meta">작성 '+esc(d.author_name||'익명')+' · '+esc(String(d.created_at||'').slice(0,16).replace('T',' '))+(d.revision_count?' · 재접수 '+d.revision_count+'회':'')+(d.reviewed_at?' · 검토 '+esc(String(d.reviewed_at).slice(0,16).replace('T',' ')):'')+(d.author_note?'<br>작성자 메모: '+esc(d.author_note):'')+(d.review_note?'<br>지난 검토 메모: '+esc(d.review_note):'')+'</div>'
      +((d.auto_fix||[]).length||d.match_count!=null?'<div class="warnbox" style="background:#eff6ff;border-color:#bfdbfe;color:#1e40af">'+(d.match_count!=null?'<b>연결되는 차량 '+d.match_count+'대</b>'+(d.match_count===0?' — 규칙을 확인하세요':'')+(((d.auto_fix||[]).length)?' · ':''):'')+((d.auto_fix||[]).length?'서버 자동 보정: '+esc((d.auto_fix||[]).join(' / ')):'')+'</div>':'')
      +(d.status==='approved'?'<div class="warnbox">승인된 매뉴얼입니다. "저장"을 누르면 제원 페이지의 매뉴얼 목록도 바로 갱신됩니다 (5분 캐시).</div>':'')
      +(ruleWarn(d)?'<div class="warnbox" id="maRuleWarn">'+esc(ruleWarn(d))+' <button type="button" class="btn sec sm" id="maRuleClear">해당 규칙 비우기</button></div>':'')
      +'<div class="sec"><h3>기본</h3><div class="g3"><div><label>브랜드 <span class="note">— 벤츠로 잘못 접수된 BMW 매뉴얼은 여기서 바꾸세요</span></label><select id="maBrandSel">'+brandOpts.map(function(k){ return '<option value="'+esc(k)+'"'+(k===d.brand?' selected':'')+'>'+esc(BR[k]||k)+'</option>'; }).join('')+'</select></div>'
      +'<div><label>유형</label><select id="maKind"><option value="fluid"'+(d.kind==='fluid'?' selected':'')+'>오일류·소모품</option><option value="repair"'+(d.kind==='repair'?' selected':'')+'>고장수리</option><option value="inspection"'+(d.kind==='inspection'?' selected':'')+'>점검·조정</option></select></div>'
      +'<div><label>패턴</label><input type="text" id="maPattern" value="'+esc(d.pattern)+'"></div></div>'
      +'<div class="g2"><div><label>제목</label><input type="text" id="maTitle" value="'+esc(d.title)+'"></div><div><label>붙는 자리 (job_key)</label><input type="text" id="maJobKey" value="'+esc(d.job_key)+'"></div></div>'
      +'<div class="g2"><div><label>검색어 (쉼표)</label><input type="text" id="maKeywords" value="'+esc(d.keywords||'')+'"></div><div><label>고장수리 검색 정규식 (비우면 검색어로 자동)</label><input type="text" id="maJobMatch" value="'+esc(d.job_match)+'"></div></div>'
      +'<div class="g3"><div><label>작업시간 (h)</label><input type="text" id="maLabor" value="'+esc(d.labor_time_h==null?'':d.labor_time_h)+'"></div><div><label>작업시간 비고</label><input type="text" id="maLaborNote" value="'+esc(d.labor_note||'')+'"></div><div><label>원본 문서번호</label><input type="text" id="maDocNo" value="'+esc(d.source_doc||'')+'"></div></div></div>'
      +'<div class="sec"><h3>연결 규칙 <span class="note">— 제원 페이지가 거르는 네 가지: 엔진·변속기·모델명·차대. 빈 규칙은 무조건 통과</span></h3>'+(sc?'<div style="margin-bottom:8px">'+sc+'</div>':'')
      +'<div class="g2"><div><label>엔진 규칙</label><input type="text" id="maEngine" value="'+esc(d.engine_match)+'"></div><div><label>변속기 규칙</label><input type="text" id="maTrans" value="'+esc(d.trans_match)+'"></div></div>'
      +'<div class="g2"><div><label>모델명 규칙</label><input type="text" id="maModel" value="'+esc(d.model_match)+'"></div><div><label>적용 범위</label><select id="maRange"><option value="listed"'+(d.apply_range!=='all'?' selected':'')+'>적용 차량의 차대에만</option><option value="all"'+(d.apply_range==='all'?' selected':'')+'>규칙에 맞는 전 차종 (차대 비움)</option></select></div></div>'
      +'<div><label>차대 (쉼표 · 벤츠 3자리 463 · BMW F10·G30)</label><input type="text" id="maChassis" value="'+esc((d.chassis||[]).join(','))+'"></div>'
      +'<div><label>적용 차량 — 한 줄에 하나: 차대 모델 엔진 (조건은 ※ 뒤에) · 승인하면 이 목록이 공통 차종으로 학습됩니다</label><textarea id="maApplies">'+esc((d.applies||[]).map(applyLine).join('\n'))+'</textarea></div></div>'
      +'<div class="sec"><h3>내용</h3><label>요약</label><textarea id="maSummary">'+esc(d.summary||'')+'</textarea>'
      +'<label>규정값 <span class="note">(확인란 = 검토됨)</span></label><table><tbody id="maSpecs"></tbody></table><button type="button" class="btn sec sm" data-add="spec" style="margin-top:4px">+ 규정값</button>'
      +'<label>부품</label><table><tbody id="maParts"></tbody></table><button type="button" class="btn sec sm" data-add="part" style="margin-top:4px">+ 부품</button>'
      +'<label>전용공구</label><table><tbody id="maTools"></tbody></table><button type="button" class="btn sec sm" data-add="tool" style="margin-top:4px">+ 공구</button>'
      +'<label>주의</label><div id="maWarns"></div><button type="button" class="btn sec sm" data-add="warn" style="margin-top:4px">+ 주의</button></div>'
      +'<div class="sec"><h3>단계 <span class="note">— 문장·주의·순서를 고칠 수 있음. 사진은 그대로 유지</span></h3><div id="maSteps"></div><button type="button" class="btn sec sm" data-add="step" style="margin-top:6px">+ 단계(글만)</button></div>'
      +(srcs?'<div class="sec"><h3>원본 캡처·참고 자료 ('+(d.source_files||[]).length+')</h3><div class="srcs">'+srcs+'</div></div>':'')+(d.ocr_text?'<details><summary>캡처 원문 (OCR · '+d.ocr_text.length.toLocaleString()+'자)</summary><pre class="ocr">'+esc(d.ocr_text)+'</pre></details>':'')
      +'<div class="act"><textarea id="maNote" placeholder="검토 메모 — 보완 요청 때는 작성자가 볼 문장을 적으세요 (예: 브랜드를 BMW로 바꾸고 주입량을 넣어 주세요)"></textarea>'
      +'<button type="button" class="btn sec" id="maSave">저장</button>'+(d.status!=='rejected'?'<button type="button" class="btn" id="maApprove">'+(d.status==='approved'?'다시 승인(갱신)':'승인')+'</button>':'')+(d.status==='pending'||d.status==='revision'?'<button type="button" class="btn amber" id="maRevise">보완 요청</button>':'')+(d.status!=='approved'&&d.status!=='rejected'?'<button type="button" class="btn red" id="maReject">거절</button>':'')+'</div><div class="msg" id="maActMsg"></div>';
    renderAll();
    if($('maRuleClear')) $('maRuleClear').onclick=function(){ var j=(d.job_key||'').trim(); if(ENGINE_JOBS.indexOf(j)>=0) $('maTrans').value=''; else $('maEngine').value=''; $('maRuleWarn').textContent='비웠습니다 — 저장 또는 승인을 눌러 반영하세요.'; };
    var fxTxt=function(r){ return (r.match_count!=null?' · 연결 '+r.match_count+'대':'')+((r.fixes||[]).length?' · 자동 보정: '+r.fixes.join(' / '):''); };
    $('maSave').onclick=function(){ act('update','저장 중…',function(r){ return '저장됨'+(r.method_id?' · 제원 페이지 목록 #'+r.method_id+' 갱신':'')+fxTxt(r); }); };
    if($('maApprove')) $('maApprove').onclick=function(){ act('approve','승인 중…',function(r){ return '승인됨 · 매뉴얼 목록 #'+r.method_id+' 에 연결'+(r.learned!=null?' · 공통 차종 '+r.learned+'건 학습':'')+fxTxt(r); }); };
    if($('maRevise')) $('maRevise').onclick=function(){ if(!$('maNote').value.trim()){ $('maActMsg').textContent='보완 요청에는 작성자가 볼 메모가 필요합니다.'; $('maNote').focus(); return; } if(!confirm('작성자에게 보완을 요청할까요? (고친 내용은 함께 저장됩니다)')) return; act('revise','요청 중…',function(){ return '보완 요청됨 — 작성자가 작성 페이지 "내 접수 확인"에서 고쳐 다시 접수합니다'; }); };
    if($('maReject')) $('maReject').onclick=function(){ if(!confirm('거절할까요?')) return; act('reject','거절 중…',function(){ return '거절됨'; }); }; }
  function collectDoc(){ return {brand:$('maBrandSel').value, kind:$('maKind').value, pattern:$('maPattern').value, title:$('maTitle').value, job_key:$('maJobKey').value, keywords:$('maKeywords').value, job_match:$('maJobMatch').value||$('maKeywords').value.split(',').map(function(t){ return t.trim().replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/\s+/g,'\\s*'); }).filter(Boolean).join('|'), labor_time_h:$('maLabor').value, labor_note:$('maLaborNote').value, source_doc:$('maDocNo').value,
      engine_match:$('maEngine').value, trans_match:$('maTrans').value, model_match:$('maModel').value, apply_range:$('maRange').value, chassis:$('maRange').value==='all'?[]:$('maChassis').value.split(',').map(function(s){ return s.trim(); }).filter(Boolean), applies:$('maApplies').value.split('\n').map(parseLine).filter(Boolean),
      summary:$('maSummary').value, specs:SPECS, parts:PARTS, tools:TOOLS, warnings:WARNS, steps:STEPS.map(function(s){ return {text:s.text, caution:s.caution, photo:s.photo}; })}; }
  function act(action, busy, okMsg){ var doc=collectDoc(); if(!doc.title.trim()){ $('maActMsg').textContent='제목이 비어 있습니다.'; return; } if(action!=='reject'&&!doc.steps.filter(function(s){ return s.text.trim(); }).length){ $('maActMsg').textContent='단계가 1개 이상 필요합니다.'; return; }
    var btns=$('maDoc').querySelectorAll('.act button'); Array.prototype.forEach.call(btns,function(b){ b.disabled=true; }); $('maActMsg').textContent=busy;
    post({action:action, id:CUR.id, note:$('maNote').value, doc:doc}).then(function(r){ Array.prototype.forEach.call(btns,function(b){ b.disabled=false; }); if(!r||!r.ok){ $('maActMsg').textContent=(r&&r.error)||'실패'; return; } var m=okMsg(r); $('maActMsg').textContent=m; load(); if(action!=='update') open(CUR.id, function(){ $('maActMsg').textContent=m; }); })
    .catch(function(){ Array.prototype.forEach.call(btns,function(b){ b.disabled=false; }); $('maActMsg').textContent='서버 연결 실패'; }); }
  }

  /* 설정: 자리 div 의 data-cfg='{"laborAdminKey":"…","memberToken":"…"}' · 설정 줄 window.S9_CFG — 늦게 와도 최대 6초 기다림 */
  var NEED = [["laborAdminKey", "관리자 키"], ["memberToken", "회원 토큰"]];
  function cfg() {
    var c = window.S9_CFG || {};
    try { var v = root.getAttribute("data-cfg"); if (v) c = Object.assign({}, c, JSON.parse(v)); } catch (e) {}
    return c;
  }
  function missing() { var c = cfg(); return NEED.filter(function (k) { return !c[k[0]]; }); }
  var done = false, t0 = Date.now();
  function run() {
    if (done) return; done = true;
    var m = missing(), c = cfg();
    if (m.length) {
      var w = document.createElement("div");
      w.setAttribute("style", "max-width:1040px;margin:12px auto;padding:12px 16px;border:1px solid #fca5a5;border-radius:8px;background:#fef2f2;color:#991b1b;font-size:14px;line-height:1.5");
      w.textContent = "이 페이지의 설정이 없어 서버에 연결할 수 없습니다 (" + m.map(function (k) { return k[1] + " " + k[0]; }).join(", ") + "). 아임웹 코드 위젯의 자리 div(data-cfg)와 설정 줄(window.S9_CFG)을 확인해 주세요.";
      root.insertBefore(w, root.firstChild);
    }
    main(String(c.laborAdminKey || ""), String(c.memberToken || ""));
  }
  (function wait() {
    if (done) return;
    if (!missing().length || Date.now() - t0 > 6000) return run();
    setTimeout(wait, 50);
  })();
})();

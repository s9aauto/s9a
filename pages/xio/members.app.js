/* XIO 자격증 이수자 확인 (xio_members) — jsDelivr 로더용 (원본: members.html · 옮김 2026-12-17)
   아임웹 코드 위젯 2줄:
     <div id="s9-xio-members"></div>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/xio/members.js"></script>
   수정: 원본 HTML 고친 뒤 python3 tools/wrap_widget.py 로 다시 만들고 push → https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/xio/members.js */
(function(){
  'use strict';
  var cs=document.currentScript;
  var root=document.getElementById("s9-xio-members");
  if(!root){ root=document.createElement("div"); root.id="s9-xio-members"; (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(root, cs||null); }
  if(root.getAttribute("data-s9-done")) return; root.setAttribute("data-s9-done","1");
  var LINKS=["https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css"];
  LINKS.forEach(function(h){ if(!document.querySelector('link[href="'+h+'"]')){ var l=document.createElement("link"); l.rel="stylesheet"; l.href=h; document.head.appendChild(l);} });
  var CSS="\n  /* ---------- 폰트 (CDN) ---------- */\n  @font-face{font-family:'GmarketBold';src:url('https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2001@1.1/GmarketSansBold.woff') format('woff');font-display:swap;}\n  @font-face{font-family:'GmarketMedium';src:url('https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2001@1.1/GmarketSansMedium.woff') format('woff');font-display:swap;}\n  @font-face{font-family:'GmarketLight';src:url('https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2001@1.1/GmarketSansLight.woff') format('woff');font-display:swap;}\n  @font-face{font-family:'KIMMBold';src:url('https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2302@1.1/KIMM_Bold.woff2') format('woff2');font-display:swap;}\n\n  /* ---------- 변수 ---------- */\n  #xio{\n    --grn-950:#07271c; --grn-900:#0b3a2a; --grn-800:#0f4c37; --grn-600:#1a7a56;\n    --grn-500:#22996c; --grn-100:#e4f3ec; --grn-50:#f2faf6;\n    --gold-1:#f5d67a; --gold-2:#d4a835;\n    --ink:#1c2420; --ink-soft:#4c5a53; --line:#dce8e1;\n    --bz:#3a4148; --bm:#1c69d4; --vg:#bb0a30;\n    font-family:'GmarketMedium',sans-serif; color:var(--ink);\n    line-height:1.6; -webkit-font-smoothing:antialiased;\n  }\n  #xio *,#xio *::before,#xio *::after{box-sizing:border-box;margin:0;padding:0;}\n  #xio .wrap{max-width:1080px;margin:0 auto;padding:0 20px;}\n  #xio .brandname{font-family:'KIMMBold','GmarketBold',sans-serif;}\n\n  /* ---------- 헤더 밴드 ---------- */\n  #xio .hd{background:linear-gradient(150deg,var(--grn-950),var(--grn-800));color:#fff;padding:52px 0 100px;position:relative;}\n  #xio .hd .eyebrow{display:inline-block;font-size:12.5px;letter-spacing:.14em;color:var(--gold-1);border:1px solid rgba(245,214,122,.45);border-radius:999px;padding:5px 14px;margin-bottom:16px;}\n  #xio .hd h1{font-family:'GmarketBold',sans-serif;font-size:clamp(24px,4vw,34px);line-height:1.35;}\n  #xio .hd p{font-family:'GmarketLight',sans-serif;font-size:14px;color:rgba(255,255,255,.88);margin-top:10px;max-width:620px;}\n  #xio .hd .brandline{font-size:12.5px;color:rgba(255,255,255,.85);margin-top:18px;}\n\n  /* ---------- 통계 ---------- */\n  #xio .stats{display:flex;gap:12px;flex-wrap:wrap;margin:-58px auto 0;position:relative;z-index:5;}\n  #xio .stat{flex:1 1 150px;background:#fff;border:1px solid var(--line);border-radius:14px;padding:16px 18px;box-shadow:0 8px 22px rgba(7,39,28,.08);}\n  #xio .stat .lb{font-size:12.5px;color:var(--ink-soft);}\n  #xio .stat .no{font-family:'GmarketBold',sans-serif;font-size:24px;color:var(--grn-800);margin-top:2px;}\n  #xio .stat .no small{font-size:13px;font-family:'GmarketMedium',sans-serif;color:var(--ink-soft);margin-left:2px;}\n  #xio .stat.s-bz .no{color:var(--bz);} #xio .stat.s-bm .no{color:var(--bm);} #xio .stat.s-vg .no{color:var(--vg);}\n\n  /* ---------- 검색/필터 ---------- */\n  #xio .ctrl{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:26px 0 16px;}\n  #xio .srch{flex:1 1 260px;display:flex;align-items:center;gap:8px;background:#fff;border:1.5px solid var(--line);border-radius:12px;padding:11px 14px;}\n  #xio .srch:focus-within{border-color:var(--grn-500);}\n  #xio .srch svg{flex:none;}\n  #xio .srch input{border:none;outline:none;width:100%;font-family:'GmarketMedium',sans-serif;font-size:14px;color:var(--ink);background:transparent;}\n  #xio .srch input::placeholder{color:#9ab0a6;font-family:'GmarketLight',sans-serif;}\n  #xio .chips{display:flex;gap:8px;flex-wrap:wrap;}\n  #xio .chip{font-family:'GmarketMedium',sans-serif;font-size:13px;padding:10px 16px;border-radius:999px;border:1.5px solid var(--line);background:#fff;color:var(--ink-soft);cursor:pointer;transition:all .15s;}\n  #xio .chip:hover{border-color:var(--grn-500);color:var(--grn-800);}\n  #xio .chip.on{background:var(--grn-800);border-color:var(--grn-800);color:#fff;}\n  #xio .chip:focus-visible{outline:2px solid var(--grn-500);outline-offset:2px;}\n\n  /* ---------- 지도 ---------- */\n  #xio .mapbox{position:relative;border:1px solid var(--line);border-radius:16px;overflow:hidden;box-shadow:0 10px 26px rgba(7,39,28,.08);}\n  #xio #xioMap{height:520px;width:100%;background:var(--grn-50);}\n  #xio .maplegend{position:absolute;bottom:14px;left:14px;z-index:900;background:rgba(255,255,255,.94);border:1px solid var(--line);border-radius:10px;padding:10px 14px;font-size:12.5px;display:flex;gap:14px;}\n  #xio .maplegend .dot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:5px;vertical-align:0;}\n  #xio .maploading{position:absolute;inset:0;z-index:950;background:rgba(242,250,246,.92);display:flex;align-items:center;justify-content:center;font-family:'GmarketLight',sans-serif;font-size:14px;color:var(--ink-soft);text-align:center;padding:0 20px;}\n\n  /* 마커 (Leaflet divIcon) */\n  #xio .pin{width:30px;height:30px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:var(--grn-600);border:2.5px solid #fff;box-shadow:0 3px 8px rgba(7,39,28,.35);display:flex;align-items:center;justify-content:center;}\n  #xio .pin span{transform:rotate(45deg);color:#fff;font-family:'GmarketBold',sans-serif;font-size:11px;}\n\n  /* 팝업 */\n  #xio .leaflet-popup-content-wrapper{border-radius:12px;box-shadow:0 10px 26px rgba(7,39,28,.2);}\n  #xio .leaflet-popup-content{margin:14px 16px;font-family:'GmarketMedium',sans-serif;min-width:200px;}\n  #xio .pp-nm{font-family:'GmarketBold',sans-serif;font-size:15px;color:var(--grn-900);}\n  #xio .pp-bz{font-size:13px;color:var(--ink);margin-top:2px;}\n  #xio .pp-ad{font-family:'GmarketLight',sans-serif;font-size:12.5px;color:var(--ink-soft);margin-top:4px;line-height:1.5;}\n  #xio .pp-tags{margin-top:8px;display:flex;gap:5px;flex-wrap:wrap;}\n  #xio .pp-acts{margin-top:10px;display:flex;gap:6px;}\n  #xio .act-btn{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:4px;font-family:'GmarketBold',sans-serif;font-size:11.5px;padding:8px 10px;border-radius:8px;text-decoration:none;cursor:pointer;border:1.5px solid var(--line);background:#fff;color:var(--grn-800);transition:all .15s;white-space:nowrap;}\n  #xio .act-btn:hover{border-color:var(--grn-500);}\n  #xio .act-btn.nav{background:#03c75a;border-color:#03c75a;color:#fff;}\n  #xio .act-btn.nav:hover{background:#02b351;}\n\n  /* 브랜드 배지 */\n  #xio .bdg{font-family:'GmarketBold',sans-serif;font-size:10.5px;letter-spacing:.06em;padding:3.5px 9px;border-radius:6px;color:#fff;}\n  #xio .bdg.b-bz{background:var(--bz);} #xio .bdg.b-bm{background:var(--bm);} #xio .bdg.b-vg{background:var(--vg);}\n\n  /* ---------- 이수자 목록 ---------- */\n  #xio .listttl{font-family:'GmarketBold',sans-serif;font-size:19px;color:var(--grn-900);margin:36px 0 4px;}\n  #xio .listsub{font-family:'GmarketLight',sans-serif;font-size:13px;color:var(--ink-soft);margin-bottom:16px;}\n  #xio .cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px;}\n  #xio .card{background:#fff;border:1.5px solid var(--line);border-radius:14px;padding:18px 20px;cursor:pointer;transition:border-color .15s, box-shadow .15s;}\n  #xio .card:hover{border-color:var(--grn-500);box-shadow:0 8px 20px rgba(7,39,28,.08);}\n  #xio .card:focus-visible{outline:2px solid var(--grn-500);outline-offset:2px;}\n  #xio .cd-top{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;}\n  #xio .cd-nm{font-family:'GmarketBold',sans-serif;font-size:17px;color:var(--grn-900);}\n  #xio .cd-no{font-size:11.5px;color:var(--ink-soft);background:var(--grn-50);border:1px solid var(--line);border-radius:6px;padding:3px 8px;white-space:nowrap;}\n  #xio .cd-bz{font-size:14px;color:var(--ink);margin-top:5px;}\n  #xio .cd-ad{font-family:'GmarketLight',sans-serif;font-size:13px;color:var(--ink-soft);margin-top:3px;line-height:1.5;}\n  #xio .cd-ph{font-size:13px;color:var(--grn-800);margin-top:3px;}\n  #xio .cd-tags{display:flex;gap:6px;margin-top:12px;}\n  #xio .cd-acts{display:flex;gap:8px;margin-top:12px;}\n  #xio .noresult{text-align:center;padding:48px 20px;color:var(--ink-soft);font-family:'GmarketLight',sans-serif;font-size:14px;background:var(--grn-50);border:1px dashed var(--line);border-radius:14px;}\n\n  /* ---------- 하단 CTA ---------- */\n  #xio .cta-band{margin-top:52px;background:linear-gradient(150deg,var(--grn-900),var(--grn-800));border-radius:18px;padding:38px 30px;text-align:center;color:#fff;}\n  #xio .cta-band h2{font-family:'GmarketBold',sans-serif;font-size:21px;}\n  #xio .cta-band p{font-family:'GmarketLight',sans-serif;font-size:14px;color:rgba(255,255,255,.88);margin:8px 0 20px;}\n  #xio .btn-cta{display:inline-block;font-family:'GmarketBold',sans-serif;font-size:15px;color:var(--grn-950);background:linear-gradient(135deg,var(--gold-1),var(--gold-2));padding:14px 34px;border-radius:12px;text-decoration:none;box-shadow:0 6px 16px rgba(212,168,53,.4);transition:transform .15s;}\n  #xio .btn-cta:hover{transform:translateY(-2px);}\n  #xio .foot{text-align:center;font-family:'GmarketLight',sans-serif;font-size:12px;color:var(--ink-soft);padding:30px 0 10px;}\n  #xio .admin-link{display:inline-flex;align-items:center;gap:5px;margin-left:10px;padding:4px 12px;border:1px solid var(--line);border-radius:999px;font-family:'GmarketMedium',sans-serif;font-size:11.5px;color:var(--ink-soft);text-decoration:none;transition:all .15s;vertical-align:middle;}\n  #xio .admin-link:hover{border-color:var(--grn-500);color:var(--grn-800);background:var(--grn-50);}\n\n  @media (max-width:640px){\n    #xio #xioMap{height:400px;}\n    #xio .hd{padding:40px 0 90px;}\n  }\n  @media (prefers-reduced-motion:reduce){\n    #xio .btn-cta,#xio .chip,#xio .card{transition:none;}\n  }\n";
  var st=document.createElement("style"); st.textContent=CSS; document.head.appendChild(st);
  root.innerHTML="<div id=\"xio\">\n\n\n\n<header class=\"hd\">\n  <div class=\"wrap\">\n    <span class=\"eyebrow\">XIO 자격 등록번호 2025-001426</span>\n    <h1>XIO 자격증 이수자 확인</h1>\n    <p>진단기 활용 전문가(XIO) 자격을 취득한 전국의 이수자를 확인하실 수 있습니다.\n       지도에서 위치를 확인하고, 이수한 브랜드 과정(BENZ · BMW · VAG)을 함께 조회하세요.</p>\n    <div class=\"brandline\"><span class=\"brandname\">에스나인정비연구소</span> 민간자격 XIO · 진단기 활용 전문가</div>\n  </div>\n</header>\n\n<div class=\"wrap\">\n\n  \n  <div class=\"stats\">\n    <div class=\"stat\"><div class=\"lb\">전체 이수자</div><div class=\"no\" id=\"cntAll\">-</div></div>\n    <div class=\"stat s-bz\"><div class=\"lb\">BENZ · XENTRY</div><div class=\"no\" id=\"cntBz\">-</div></div>\n    <div class=\"stat s-bm\"><div class=\"lb\">BMW · ISTA</div><div class=\"no\" id=\"cntBm\">-</div></div>\n    <div class=\"stat s-vg\"><div class=\"lb\">VAG · ODIS</div><div class=\"no\" id=\"cntVg\">-</div></div>\n  </div>\n\n  \n  <div class=\"ctrl\">\n    <div class=\"srch\">\n      <svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#1a7a56\" stroke-width=\"2.4\" stroke-linecap=\"round\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><line x1=\"21\" y1=\"21\" x2=\"16.5\" y2=\"16.5\"/></svg>\n      <input type=\"text\" id=\"q\" placeholder=\"성함 · 사업자명 · 주소로 검색\" aria-label=\"이수자 검색\">\n    </div>\n    <div class=\"chips\" role=\"group\" aria-label=\"브랜드 필터\">\n      <button class=\"chip on\" data-f=\"all\">전체</button>\n      <button class=\"chip\" data-f=\"benz\">BENZ</button>\n      <button class=\"chip\" data-f=\"bmw\">BMW</button>\n      <button class=\"chip\" data-f=\"vag\">VAG</button>\n    </div>\n  </div>\n\n  \n  <div class=\"mapbox\">\n    <div id=\"xioMap\"></div>\n    <div class=\"maploading\" id=\"maploading\">이수자 정보를 불러오는 중...</div>\n    <div class=\"maplegend\">\n      <span><span class=\"dot\" style=\"background:#3a4148\"></span>BENZ</span>\n      <span><span class=\"dot\" style=\"background:#1c69d4\"></span>BMW</span>\n      <span><span class=\"dot\" style=\"background:#bb0a30\"></span>VAG</span>\n    </div>\n  </div>\n\n  \n  <h2 class=\"listttl\">이수자 목록</h2>\n  <p class=\"listsub\">카드를 누르면 지도에서 해당 위치로 이동합니다.</p>\n  <div class=\"cards\" id=\"cards\"></div>\n  <div class=\"noresult\" id=\"noresult\" style=\"display:none\">검색 결과가 없습니다. 다른 검색어로 다시 확인해 보세요.</div>\n\n  \n  <div class=\"cta-band\">\n    <h2>XIO 자격 과정에 도전해 보세요</h2>\n    <p>XENTRY · ISTA · ODIS 진단기 실무를 <span class=\"brandname\">에스나인정비연구소</span>에서 직접 배우고 자격을 취득할 수 있습니다.</p>\n    <a class=\"btn-cta\" href=\"https://s9a.co.kr/XIO_lab\">교육 과정 안내 보기</a>\n  </div>\n\n  <div class=\"foot\"><span class=\"brandname\">에스나인정비연구소</span> · XIO 진단기 활용 전문가 · 자격 등록번호 2025-001426<a class=\"admin-link\" id=\"adminLink\" href=\"#\">&#9881; 관리자</a></div>\n</div>\n\n\n</div>";
  var EXT=["https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js", "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js"];
  function run(){
  // ── 원본 스크립트 1 ──
  (function(){
(function(){
  /* ==========================================================
     Supabase 설정 (설정 완료 — 수정할 필요 없습니다)
  ========================================================== */
  var SUPABASE_URL = "https://sdzcpjogqvhqkrbvzoxx.supabase.co";
  var SUPABASE_ANON_KEY = "sb_publishable_LyJzLPc51UEWHtPtLJqqIg_ugA1D_78";
  var TABLE = "xio_members";

  /* ★ 관리자 페이지 주소 — imweb에서 관리자 페이지를 게시한 실제 주소로 바꾸세요 */
  var ADMIN_URL = "https://s9a.co.kr/xio_admin";
  document.getElementById('adminLink').setAttribute('href', ADMIN_URL);

  var BRAND = {
    benz:{ label:"BENZ", cls:"b-bz", color:"#3a4148" },
    bmw :{ label:"BMW",  cls:"b-bm", color:"#1c69d4" },
    vag :{ label:"VAG",  cls:"b-vg", color:"#bb0a30" }
  };

  var MEMBERS = [];

  /* ---------- 지도 초기화 ---------- */
  var map = L.map('xioMap', { scrollWheelZoom:false }).setView([36.3, 127.8], 7);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);
  map.on('click', function(){ map.scrollWheelZoom.enable(); });

  function pinColor(certs){
    if (certs.length > 1) return "#1a7a56";           /* 복수 과정 → 그린 */
    return BRAND[certs[0]] ? BRAND[certs[0]].color : "#1a7a56";
  }
  function badges(certs){
    return ["benz","bmw","vag"].filter(function(k){ return certs.indexOf(k)>-1; })
      .map(function(k){ return '<span class="bdg '+BRAND[k].cls+'">'+BRAND[k].label+'</span>'; }).join('');
  }
  function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

  /* ---------- 네이버 지도 길찾기 연동 ----------
     휴대폰: 네이버 지도 앱 내비게이션이 바로 열림 (앱이 없으면 웹 지도)
     PC: 네이버 지도 웹 길찾기가 새 창으로 열림 */
  function naverNav(lat, lng, name){
    var webUrl = 'https://map.naver.com/p/directions/-/'
      + lng + ',' + lat + ',' + encodeURIComponent(name) + '/-/car';
    var isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (isMobile){
      var appUrl = 'nmap://route/car?dlat=' + lat + '&dlng=' + lng
        + '&dname=' + encodeURIComponent(name) + '&appname=s9a.co.kr';
      var timer = setTimeout(function(){ window.location.href = webUrl; }, 1500);
      var onHide = function(){
        if (document.hidden){ clearTimeout(timer); document.removeEventListener('visibilitychange', onHide); }
      };
      document.addEventListener('visibilitychange', onHide);
      window.location.href = appUrl;
    } else {
      window.open(webUrl, '_blank');
    }
  }
  /* 팝업 안의 버튼(inline onclick)에서 호출할 수 있도록 공개 */
  window.__xioNav = function(lat, lng, el){
    naverNav(lat, lng, el.getAttribute('data-nm') || '');
  };

  var markers = [];
  function drawMarkers(list){
    markers.forEach(function(m){ map.removeLayer(m); });
    markers = [];
    list.forEach(function(m){
      var icon = L.divIcon({
        className:'', iconSize:[30,30], iconAnchor:[15,30], popupAnchor:[0,-30],
        html:'<div class="pin" style="background:'+pinColor(m.certs)+'"><span>'+m.certs.length+'</span></div>'
      });
      var mk = L.marker([m.lat, m.lng], { icon:icon }).addTo(map);
      mk.bindPopup(
        '<div class="pp-nm">'+esc(m.name)+'</div>'+
        '<div class="pp-bz">'+esc(m.biz)+'</div>'+
        '<div class="pp-ad">'+esc(m.addr)+'</div>'+
        '<div class="pp-tags">'+badges(m.certs)+'</div>'+
        '<div class="pp-acts">'+
          (m.phone ? '<a class="act-btn" href="tel:'+esc(m.phone)+'">&#128222; 전화</a>' : '')+
          '<button type="button" class="act-btn nav" data-nm="'+esc(m.name)+'" onclick="__xioNav('+m.lat+','+m.lng+',this)">네이버 길찾기</button>'+
        '</div>'
      );
      m._marker = mk;
      markers.push(mk);
    });
  }

  /* ---------- 카드 목록 ---------- */
  var cardsEl = document.getElementById('cards');
  var noEl = document.getElementById('noresult');

  function drawCards(list){
    cardsEl.innerHTML = '';
    noEl.style.display = list.length ? 'none' : 'block';
    list.forEach(function(m){
      var c = document.createElement('div');
      c.className = 'card';
      c.setAttribute('tabindex','0');
      c.setAttribute('role','button');
      c.setAttribute('aria-label', m.name + ' 위치 보기');
      c.innerHTML =
        '<div class="cd-top"><div class="cd-nm">'+esc(m.name)+'</div><div class="cd-no">'+esc(m.no||'')+'</div></div>'+
        '<div class="cd-bz">'+esc(m.biz)+'</div>'+
        '<div class="cd-ad">'+esc(m.addr)+'</div>'+
        (m.phone ? '<div class="cd-ph">&#128222; '+esc(m.phone)+'</div>' : '')+
        '<div class="cd-tags">'+badges(m.certs)+'</div>';
      /* 액션 버튼 (카드 클릭과 분리) */
      var acts = document.createElement('div');
      acts.className = 'cd-acts';
      if (m.phone){
        var telA = document.createElement('a');
        telA.className = 'act-btn';
        telA.href = 'tel:' + m.phone;
        telA.textContent = '전화 걸기';
        telA.addEventListener('click', function(ev){ ev.stopPropagation(); });
        acts.appendChild(telA);
      }
      var navB = document.createElement('button');
      navB.type = 'button';
      navB.className = 'act-btn nav';
      navB.textContent = '네이버 길찾기';
      navB.addEventListener('click', function(ev){
        ev.stopPropagation();
        naverNav(m.lat, m.lng, m.name);
      });
      acts.appendChild(navB);
      c.appendChild(acts);
      function go(){
        map.flyTo([m.lat, m.lng], 12, { duration:.8 });
        if (m._marker) setTimeout(function(){ m._marker.openPopup(); }, 850);
        document.querySelector('#xio .mapbox').scrollIntoView({ behavior:'smooth', block:'center' });
      }
      c.addEventListener('click', go);
      c.addEventListener('keydown', function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); go(); } });
      cardsEl.appendChild(c);
    });
  }

  /* ---------- 통계 ---------- */
  function drawStats(){
    function cnt(k){ return MEMBERS.filter(function(m){ return m.certs.indexOf(k)>-1; }).length; }
    document.getElementById('cntAll').innerHTML = MEMBERS.length + '<small>명</small>';
    document.getElementById('cntBz').innerHTML = cnt('benz') + '<small>명</small>';
    document.getElementById('cntBm').innerHTML = cnt('bmw') + '<small>명</small>';
    document.getElementById('cntVg').innerHTML = cnt('vag') + '<small>명</small>';
  }

  /* ---------- 검색 + 필터 ---------- */
  var filter = 'all', query = '';
  function apply(){
    var list = MEMBERS.filter(function(m){
      var okF = (filter==='all') || (m.certs.indexOf(filter)>-1);
      var q = query.trim().toLowerCase();
      var okQ = !q || (m.name+m.biz+m.addr).toLowerCase().indexOf(q)>-1;
      return okF && okQ;
    });
    drawMarkers(list);
    drawCards(list);
  }

  document.getElementById('q').addEventListener('input', function(e){
    query = e.target.value; apply();
  });
  var chips = document.querySelectorAll('#xio .chip');
  chips.forEach(function(ch){
    ch.addEventListener('click', function(){
      chips.forEach(function(x){ x.classList.remove('on'); });
      ch.classList.add('on');
      filter = ch.getAttribute('data-f');
      apply();
    });
  });

  /* ---------- Supabase에서 이수자 불러오기 ---------- */
  var loadingEl = document.getElementById('maploading');

  function normalize(rows){
    return (rows||[]).filter(function(m){
      return m && m.name && !isNaN(parseFloat(m.lat)) && !isNaN(parseFloat(m.lng));
    }).map(function(m){
      return {
        name:m.name, biz:m.biz||'', addr:m.addr||'', no:m.no||'', phone:m.phone||'',
        lat:parseFloat(m.lat), lng:parseFloat(m.lng),
        certs:Array.isArray(m.certs)?m.certs:[]
      };
    });
  }

  if (SUPABASE_ANON_KEY.indexOf('여기에') === 0){
    loadingEl.textContent = 'Supabase 설정이 아직 입력되지 않았습니다. (스크립트 상단 SUPABASE_ANON_KEY 교체 필요)';
    drawStats(); apply();
    return;
  }

  var sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  function load(){
    sb.from(TABLE).select('*').order('id', { ascending:true })
      .then(function(res){
        if (res.error) throw res.error;
        MEMBERS = normalize(res.data);
        loadingEl.style.display = 'none';
        drawStats(); apply();
      })
      .catch(function(){
        loadingEl.textContent = '이수자 정보를 불러오지 못했습니다. 잠시 후 새로고침해 주세요.';
        drawStats(); apply();
      });
  }
  load();

  /* 실시간 반영 — 관리자가 저장하면 열려 있는 이 페이지도 자동 갱신 */
  try{
    sb.channel('xio_members_live')
      .on('postgres_changes', { event:'*', schema:'public', table:TABLE }, function(){ load(); })
      .subscribe();
  }catch(e){ /* 실시간 미설정이어도 페이지 새로고침 시에는 항상 최신 데이터가 표시됩니다 */ }
})();
  })();
  }
  (function next(i){ if(i>=EXT.length){ run(); return; } var old=document.querySelector('script[src="'+EXT[i]+'"]'); if(old&&old.getAttribute("data-s9-loaded")){ next(i+1); return; } var e=document.createElement("script"); e.src=EXT[i]; e.onload=function(){ e.setAttribute("data-s9-loaded","1"); next(i+1); }; e.onerror=function(){ next(i+1); }; document.head.appendChild(e); })(0);
})();

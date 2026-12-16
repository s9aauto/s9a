/* 배선구 대표 소개 페이지 (BNI 원투원 프로필 · 인사말 · 특허·인증) — jsDelivr 로더용 · 2026-12-16
   아임웹 코드 위젯에는 아래 2줄만 둡니다 (아임웹 페이지 /121).
     <div id="s9-profile"></div>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/profile.js"></script>
   · 글은 아래 MARKUP, 모양은 CSS, 복사 버튼에 들어가는 글은 TEXT 를 고칩니다.
   · 사진과 증서 이미지는 pages/assets/profile-* 입니다. 같은 이름으로 바꿔 올리면 교체됩니다.
     특허증 이미지는 생년월일을 가린 것입니다. 가리지 않은 원본은 올리지 마세요(공개 저장소).
   · 특허의 권리 상태(등록 유지 · 소멸)는 KIPRIS 조회 결과를 적은 것입니다. 바뀌면 MARKUP 의 해당 줄과 확인 날짜를 고칩니다.
   · 클래스와 id 는 모두 s9bni- 로 시작하고 스타일은 #s9bni 안에서만 적용됩니다(아임웹 스타일과 섞이지 않음).
     폭은 화면이 아니라 이 위젯이 놓인 칸의 폭에 맞춰 바뀝니다.
   수정 후: git push → https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/profile.js */
(function () {
  'use strict';
  var cs = document.currentScript;
  var base = (cs && cs.src) ? cs.src.replace(/[^\/?#]*([?#].*)?$/, '') : 'https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/';
  var ASSETS = base + 'assets/';

  var slot = document.getElementById('s9-profile');
  if (!slot) {
    slot = document.createElement('div'); slot.id = 's9-profile';
    (cs && cs.parentNode ? cs.parentNode : document.body).insertBefore(slot, cs || null);
  }
  if (document.getElementById('s9bni')) return;          /* 이미 그려져 있으면 다시 그리지 않는다 */

  /* 글꼴: IBM Plex Sans KR · IBM Plex Sans Condensed */
  [
    "https://cdn.jsdelivr.net/npm/@fontsource/ibm-plex-sans-kr@5.3.0/400.css",
    "https://cdn.jsdelivr.net/npm/@fontsource/ibm-plex-sans-kr@5.3.0/500.css",
    "https://cdn.jsdelivr.net/npm/@fontsource/ibm-plex-sans-kr@5.3.0/700.css",
    "https://cdn.jsdelivr.net/npm/@fontsource/ibm-plex-sans-condensed@5.3.0/latin-700.css"
  ].forEach(function (href) {
    if (document.querySelector('link[href="' + href + '"]')) return;
    var link = document.createElement('link'); link.rel = 'stylesheet'; link.href = href;
    document.head.appendChild(link);
  });

  /* 연락처 저장(vCard)에 들어가는 내용 */
  var VCARD = "BEGIN:VCARD\r\nVERSION:3.0\r\nN;CHARSET=UTF-8:배;선구;;;\r\nFN;CHARSET=UTF-8:배선구\r\nORG;CHARSET=UTF-8:S9커뮤니케이션즈\r\nTITLE;CHARSET=UTF-8:대표 (S9모터스 · S9정비연구소)\r\nTEL;TYPE=CELL:+82-10-4146-6461\r\nEMAIL;TYPE=INTERNET:bae6461@naver.com\r\nADR;TYPE=WORK;CHARSET=UTF-8:;;두길로 10 S9모터스;광명시;경기도;;대한민국\r\nURL:https://s9a.co.kr\r\nURL:http://s9motors.co.kr\r\nNOTE;CHARSET=UTF-8:보증이 끝난 수입차 수리와 관리\\, 정비 기술 교육 (BNI)\r\nEND:VCARD\r\n";

  /* ── 1. 모양 ─────────────────────────────────────────────── */
  var CSS = `/* ── 바깥 페이지(아임웹 등)의 스타일이 섞이지 않게 끊는다 ───────── */
#s9bni{ all:initial; display:block; container-type:inline-size; container-name:s9bni; }
#s9bni *{ all:revert; }
#s9bni *,#s9bni *::before,#s9bni *::after{ box-sizing:border-box; }
#s9bni .s9bni-in{
  --green:#29634B; --green-d:#1D4A38; --green-t:#EAF1ED; --green-l:#C3D5CB;
  --ink:#15201B; --ink2:#44524B; --ink3:#66736C; --dash:#9AA6A0; --quiet:#86938D;
  --paper:#FFFFFF; --mist:#F3F5F2; --rule:#D9DFDA;
  --amber:#F0A000; --amber-t:#FFF1CF; --amber-ink:#7A5200;
  --r:16px;                          /* 글자 크기 기준. 바깥 페이지의 설정과 무관하다 */
  --w:1vw;                           /* 폭 기준. 바로 아래에서 이 위젯 자신의 폭으로 바뀐다 */
  --stick:var(--s9bni-top, 0px);     /* 바깥 페이지에 고정 헤더가 있으면 그 높이 (스크립트가 잰다) */
  --pad:var(--s9bni-pad, 16px);      /* 좌우 여백 */
  --sx:6px;                          /* 선(보증 종료 이후로 이어지는 선)의 위치 */
  --gut:32px;                        /* 글이 시작하는 위치 */
  --h2:clamp(calc(1.5 * var(--r)), calc(5.8 * var(--w)), calc(2.125 * var(--r)));
  --h1-fit:7.7; --h1-max:calc(3.25 * var(--r));
  --kr:"IBM Plex Sans KR","Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",system-ui,sans-serif;
  --num:"IBM Plex Sans Condensed","IBM Plex Sans KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif;
  position:relative; display:block;
  background:var(--paper); color:var(--ink);
  font-family:var(--kr); font-size:var(--r); font-weight:400; font-style:normal; line-height:1.75; letter-spacing:normal;
  text-align:left; word-break:keep-all; overflow-wrap:break-word;
  -webkit-font-smoothing:antialiased; text-rendering:optimizeLegibility;
  -webkit-text-size-adjust:100%; text-size-adjust:100%;
}
@supports (container-type:inline-size){ #s9bni .s9bni-in{ --w:1cqw; } }
@container s9bni (min-width:520px){ #s9bni .s9bni-in{ --h1-fit:9.9; --h1-max:calc(4.25 * var(--r)); } }
@container s9bni (min-width:640px){ #s9bni .s9bni-in{ --pad:32px; --sx:13px; --gut:52px; } }
@container s9bni (min-width:1040px){ #s9bni .s9bni-in{ --pad:40px; --sx:15px; --gut:60px; } }

#s9bni h1,#s9bni h2,#s9bni h3,#s9bni p,#s9bni ul,#s9bni ol,#s9bni dl,#s9bni dd,#s9bni figure,#s9bni blockquote{ margin:0; padding:0; }
#s9bni ul,#s9bni ol{ list-style:none; }
#s9bni a{ color:inherit; }
#s9bni img,#s9bni svg{ display:block; max-width:100%; }
#s9bni svg path{ fill:currentColor; fill-rule:evenodd; }
#s9bni button{ font:inherit; color:inherit; letter-spacing:inherit; }
#s9bni [hidden]{ display:none !important; }
#s9bni [tabindex="-1"]:focus{ outline:none; }
#s9bni .s9bni-defs{ position:absolute; width:0; height:0; overflow:hidden; }
#s9bni .s9bni-num{ font-family:var(--num); font-weight:700; font-variant-numeric:tabular-nums; white-space:nowrap; }
#s9bni a:focus-visible,#s9bni button:focus-visible{ outline:3px solid var(--ink); outline-offset:3px; }

#s9bni .s9bni-skip{ position:absolute; left:8px; top:-80px; z-index:60; padding:10px 14px; background:var(--ink); color:#fff; font-weight:700; text-decoration:none; }
#s9bni .s9bni-skip:focus{ top:8px; }

/* 알림은 화면 맨 아래에 떠야 하므로 위젯 밖(body)에 붙는다 */
#s9bni-toast{
  all:initial; position:fixed; left:50%; bottom:calc(20px + env(safe-area-inset-bottom, 0px)); z-index:2147483000;
  box-sizing:border-box; max-width:calc(100vw - 32px); padding:12px 18px; border-radius:3px; background:#15201B; color:#fff;
  font-family:"IBM Plex Sans KR","Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",system-ui,sans-serif;
  font-size:15px; font-weight:500; line-height:1.5; text-align:center; word-break:keep-all;
  opacity:0; transform:translate(-50%, 10px); pointer-events:none; transition:opacity .2s, transform .2s;
}
#s9bni-toast.s9bni-on{ opacity:1; transform:translate(-50%, 0); }
@media print{ #s9bni-toast{ display:none !important; } }

/* ── 상단 ─────────────────────────── */
#s9bni .s9bni-top{ display:flex; align-items:center; justify-content:space-between; gap:16px; max-width:1160px; margin:0 auto; padding:18px var(--pad) 0; }
#s9bni .s9bni-brand{ display:block; color:var(--green); }
#s9bni .s9bni-brand svg{ width:128px; height:auto; aspect-ratio:4248/810; }
#s9bni .s9bni-top-note{ font-size:calc(.8125 * var(--r)); line-height:1.4; font-weight:500; color:var(--ink3); text-align:right; }

/* ── 뼈대 ─────────────────────────── */
#s9bni .s9bni-shell{ max-width:1160px; margin:0 auto; padding:0 var(--pad); }
#s9bni .s9bni-main{ min-width:0; }
#s9bni .s9bni-rail{ display:none; }
@container s9bni (min-width:1040px){
  #s9bni .s9bni-shell{ display:grid; grid-template-columns:minmax(0,1fr) 296px; column-gap:72px; }
  #s9bni .s9bni-hero{ grid-column:1 / -1; }
  #s9bni .s9bni-main{ grid-column:1; }
  #s9bni .s9bni-rail{ grid-column:2; display:block; position:sticky; top:calc(var(--stick) + 28px); align-self:start; padding-bottom:40px; }
}

/* 보증이 끝난 지점부터 아래로 이어지는 선 */
#s9bni .s9bni-seg{ position:relative; padding-left:var(--gut); }
#s9bni .s9bni-seg::before{ content:""; position:absolute; left:calc(var(--sx) - 1.5px); top:0; bottom:0; width:3px; background:var(--green); }

/* ── 첫 화면 ───────────────────────── */
#s9bni .s9bni-hero{ padding-top:30px; }
#s9bni .s9bni-pre{ position:relative; height:88px; }
#s9bni .s9bni-pre::before{ content:""; position:absolute; left:calc(var(--sx) - 1.5px); top:10px; bottom:0; width:3px; background:repeating-linear-gradient(180deg,var(--dash) 0 5px,transparent 5px 11px); }
#s9bni .s9bni-pre-dot{ position:absolute; left:var(--sx); top:0; width:13px; height:13px; margin-left:-6.5px; border-radius:50%; background:#fff; border:3px solid var(--dash); }
#s9bni .s9bni-pre p{ position:absolute; left:var(--gut); font-size:calc(.8125 * var(--r)); line-height:1; font-weight:500; color:var(--ink3); }
#s9bni .s9bni-pre-a{ top:0; }
#s9bni .s9bni-pre-b{ top:40px; }

#s9bni .s9bni-hero-body{ padding-bottom:64px; }
#s9bni .s9bni-mk-end{ position:absolute; left:var(--sx); top:0; width:16px; height:16px; margin:-2px 0 0 -8px; transform:rotate(45deg); background:var(--amber); box-shadow:0 0 0 4px #fff; }
#s9bni .s9bni-warranty{ font-size:calc(.8125 * var(--r)); line-height:1; font-weight:700; color:var(--amber-ink); }
#s9bni h1{
  margin-top:28px; font-weight:700; letter-spacing:-.035em; line-height:1.2;
  font-size:clamp(calc(2 * var(--r)), calc((calc(100 * var(--w)) - var(--pad) * 2 - var(--gut)) / var(--h1-fit)), var(--h1-max));
}
#s9bni h1 span span{ white-space:nowrap; }
@container s9bni (min-width:1040px){ #s9bni .s9bni-h1-row{ display:block; }
}
#s9bni .s9bni-hero-foot{ margin-top:30px; display:grid; gap:24px; }
#s9bni .s9bni-who-id{ display:flex; flex-wrap:wrap; align-items:baseline; gap:4px 12px; line-height:1.3; }
#s9bni .s9bni-who-id strong{ font-size:calc(1.625 * var(--r)); font-weight:700; letter-spacing:-.02em; }
#s9bni .s9bni-who-id span{ font-weight:500; color:var(--ink2); }
#s9bni .s9bni-who-desc{ margin-top:8px; max-width:27em; color:var(--ink2); }
#s9bni .s9bni-cta{ display:flex; flex-wrap:wrap; gap:10px; }
#s9bni .s9bni-cta .s9bni-btn{ flex:1 1 auto; }
@container s9bni (min-width:640px){ #s9bni .s9bni-cta .s9bni-btn{ flex:0 0 auto; }
}
#s9bni .s9bni-hero-more{ margin-top:14px; }
#s9bni .s9bni-hero-more a{ display:inline-block; padding:6px 0; font-weight:700; color:var(--green); text-decoration:underline; text-decoration-thickness:1.5px; text-underline-offset:5px; }
@container s9bni (min-width:860px){
  #s9bni .s9bni-hero-foot{ grid-template-columns:minmax(0,1fr) auto; align-items:end; }
}

#s9bni .s9bni-btn{
  display:inline-flex; align-items:center; justify-content:center; gap:8px;
  min-height:48px; padding:0 20px; border:1.5px solid var(--green); border-radius:3px;
  background:#fff; color:var(--green); font-weight:700; font-size:calc(1 * var(--r)); line-height:1.2;
  text-decoration:none; cursor:pointer; transition:background-color .15s, color .15s, border-color .15s;
}
#s9bni .s9bni-btn:hover{ background:var(--green-t); }
#s9bni .s9bni-btn-fill{ background:var(--green); color:#fff; }
#s9bni .s9bni-btn-fill:hover{ background:var(--green-d); border-color:var(--green-d); }
#s9bni .s9bni-btn .s9bni-num{ font-size:calc(1.0625 * var(--r)); }

/* ── 구역 공통 ─────────────────────── */
#s9bni .s9bni-blk{ padding-bottom:72px; }
#s9bni .s9bni-head{ position:relative; }
#s9bni .s9bni-mk-dot{ position:absolute; left:calc(var(--sx) - var(--gut)); top:calc(var(--h2) * .67); width:13px; height:13px; margin:-6.5px 0 0 -6.5px; border-radius:50%; background:var(--green); box-shadow:0 0 0 4px #fff; }
#s9bni h2{ font-size:var(--h2); line-height:1.34; letter-spacing:-.025em; font-weight:700; }
#s9bni h3{ font-size:calc(1.0625 * var(--r)); line-height:1.5; font-weight:700; }
#s9bni h2,#s9bni h3,#s9bni .s9bni-sig-q,#s9bni .s9bni-note strong,#s9bni .s9bni-video-t{ text-wrap:balance; }
#s9bni p,#s9bni dd,#s9bni li{ text-wrap:pretty; }
#s9bni .s9bni-lead{ margin-top:16px; font-size:clamp(calc(1.0625 * var(--r)), calc(4.5 * var(--w)), calc(1.25 * var(--r))); line-height:1.65; font-weight:500; }
#s9bni .s9bni-text{ margin-top:14px; color:var(--ink2); max-width:36em; }
#s9bni .s9bni-fine{ margin-top:12px; font-size:calc(.875 * var(--r)); line-height:1.65; color:var(--ink3); }
#s9bni .s9bni-sub{ margin-top:44px; }

/* ── 소개 ─────────────────────────── */
#s9bni .s9bni-trio{
  margin-top:30px; display:inline-grid; justify-items:end;
  font-size:clamp(calc(3 * var(--r)), calc(17 * var(--w)), calc(5 * var(--r))); line-height:1.1; font-weight:700; letter-spacing:-.045em;
}
#s9bni .s9bni-trio span{ color:var(--quiet); }
#s9bni .s9bni-trio .s9bni-me{ color:var(--ink); }
#s9bni .s9bni-trio b{ font-weight:700; color:var(--green); }
#s9bni .s9bni-facts{ display:grid; gap:12px; margin-top:40px; }
@container s9bni (min-width:640px){ #s9bni .s9bni-facts{ grid-template-columns:1fr 1fr; }
}
#s9bni .s9bni-fact{ background:var(--mist); padding:22px 22px 24px; }
#s9bni .s9bni-fact h3{ margin-top:16px; }
#s9bni .s9bni-fact p{ margin-top:6px; font-size:calc(.9375 * var(--r)); color:var(--ink2); }
#s9bni .s9bni-decode{ display:flex; gap:16px; height:86px; align-items:flex-start; }
#s9bni .s9bni-decode span{ display:grid; justify-items:center; }
#s9bni .s9bni-decode b{ font-family:var(--num); font-weight:700; font-size:calc(3.25 * var(--r)); line-height:1; color:var(--green); }
#s9bni .s9bni-decode i{ position:relative; margin-top:6px; padding-top:13px; font-style:normal; font-weight:700; font-size:calc(1.0625 * var(--r)); line-height:1; }
#s9bni .s9bni-decode i::before{ content:""; position:absolute; left:50%; top:0; width:1.5px; height:9px; margin-left:-.75px; background:var(--dash); }
#s9bni .s9bni-gem{ height:86px; display:flex; align-items:center; color:var(--green); }
#s9bni .s9bni-gem svg{ width:78px; height:auto; aspect-ratio:882/810; }
#s9bni .s9bni-chain{ margin-top:10px; font-size:clamp(calc(1.125 * var(--r)), calc(5 * var(--w)), calc(1.375 * var(--r))); font-weight:700; letter-spacing:-.02em; color:var(--green); }
#s9bni .s9bni-chain i{ font-style:normal; font-weight:400; color:var(--dash); padding:0 .15em; }
#s9bni .s9bni-about .s9bni-btn{ margin-top:26px; }
#s9bni .s9bni-about::before{ bottom:-54px; }          /* 바로 아래 고정 메뉴 구간까지 선을 잇는다 */

/* ── 질문 바로가기 (모바일·태블릿) ──── */
#s9bni .s9bni-qnav{ position:sticky; top:var(--stick); z-index:20; padding-left:var(--gut); margin-right:calc(var(--pad) * -1); }
#s9bni .s9bni-qnav-in{ display:flex; gap:6px; overflow-x:auto; padding:9px var(--pad) 9px 0; background:#fff; border-bottom:1px solid var(--rule); scrollbar-width:none; -webkit-overflow-scrolling:touch; }
#s9bni .s9bni-qnav-in::-webkit-scrollbar{ display:none; }
#s9bni .s9bni-qnav a{
  flex:none; display:inline-flex; align-items:center; gap:6px; height:34px; padding:0 13px;
  border:1px solid var(--rule); border-radius:17px; background:#fff;
  font-size:calc(.84375 * var(--r)); font-weight:500; line-height:1; color:var(--ink2); text-decoration:none; white-space:nowrap;
}
#s9bni .s9bni-qnav a b{ font-family:var(--num); font-weight:700; font-size:calc(.9375 * var(--r)); color:var(--green); }
#s9bni .s9bni-qnav a.s9bni-on{ background:var(--green); border-color:var(--green); color:#fff; }
#s9bni .s9bni-qnav a.s9bni-on b{ color:#fff; }
@container s9bni (min-width:1040px){ #s9bni .s9bni-qnav{ display:none; }
}

/* ── 질문 Q1~Q6 ───────────────────── */
#s9bni [data-s9bni-sec]{ scroll-margin-top:calc(var(--stick) + 54px); }
@container s9bni (min-width:1040px){ #s9bni [data-s9bni-sec]{ scroll-margin-top:calc(var(--stick) + 28px); }
}
#s9bni .s9bni-q{ padding-top:36px; padding-bottom:44px; }
#s9bni .s9bni-q-mk{
  position:absolute; left:calc(var(--sx) - var(--gut)); top:calc(var(--h2) * .67); width:28px; height:28px; margin:-14px 0 0 -14px;
  display:grid; place-items:center; border-radius:50%; background:#fff; border:3px solid var(--green);
  font-family:var(--num); font-weight:700; font-size:calc(.75 * var(--r)); line-height:1; color:var(--green);
  transition:background-color .2s, color .2s;
}
#s9bni .s9bni-q.s9bni-on .s9bni-q-mk{ background:var(--green); color:#fff; }
@container s9bni (min-width:1040px){ #s9bni .s9bni-q-mk{ width:32px; height:32px; margin:-16px 0 0 -16px; font-size:calc(.8125 * var(--r)); }
}
#s9bni .s9bni-q h3{ margin-top:40px; }

#s9bni .s9bni-rows{ margin-top:14px; border-top:1px solid var(--ink); }
#s9bni .s9bni-rows > div{ display:grid; gap:4px; padding:16px 0; border-bottom:1px solid var(--rule); }
#s9bni .s9bni-rows dt{ font-weight:700; line-height:1.5; }
#s9bni .s9bni-rows dt span{ display:block; font-size:calc(.875 * var(--r)); font-weight:500; color:var(--green); }
#s9bni .s9bni-rows dd{ color:var(--ink2); }
@container s9bni (min-width:640px){ #s9bni .s9bni-rows > div{ grid-template-columns:calc(11.5 * var(--r)) minmax(0,1fr); column-gap:24px; }
}

#s9bni .s9bni-notes{ display:grid; gap:12px; margin-top:14px; }
@container s9bni (min-width:640px){ #s9bni .s9bni-notes{ grid-template-columns:1fr 1fr; }
}
#s9bni .s9bni-note{ background:var(--mist); padding:20px 20px 22px; }
#s9bni .s9bni-note strong{ display:block; font-size:calc(1.0625 * var(--r)); line-height:1.45; }
#s9bni .s9bni-note p{ margin-top:8px; font-size:calc(.9375 * var(--r)); color:var(--ink2); }

#s9bni .s9bni-video{
  display:block; margin-top:14px; background:var(--green-d); color:#fff; text-decoration:none;
  clip-path:polygon(0 0, calc(100% - 30px) 0, 100% 30px, 100% 100%, 0 100%);
}
#s9bni .s9bni-video-img{ position:relative; display:block; aspect-ratio:16/9; background:var(--green-d); }
#s9bni .s9bni-video-img img{ width:100%; height:100%; object-fit:cover; }
#s9bni .s9bni-play{ position:absolute; left:50%; top:50%; width:60px; height:60px; margin:-30px 0 0 -30px; border-radius:50%; background:rgba(21,32,27,.84); display:grid; place-items:center; }
#s9bni .s9bni-play::before{ content:""; margin-left:5px; border-left:19px solid #fff; border-top:11px solid transparent; border-bottom:11px solid transparent; }
#s9bni .s9bni-video-txt{ display:block; padding:16px 18px 20px; }
#s9bni .s9bni-video-t{ display:block; font-size:calc(1.0625 * var(--r)); line-height:1.45; font-weight:700; }
#s9bni .s9bni-video-s{ display:block; margin-top:6px; font-size:calc(.875 * var(--r)); line-height:1.4; color:#CFE0D7; text-decoration:underline; text-underline-offset:4px; }
#s9bni .s9bni-video:focus-visible{ outline:none; }
#s9bni .s9bni-video:focus-visible .s9bni-video-txt{ box-shadow:inset 0 0 0 3px #fff; }

#s9bni .s9bni-signals{ margin-top:14px; border-top:1px solid var(--ink); }
#s9bni .s9bni-signals li{ position:relative; padding:18px 0 18px 30px; border-bottom:1px solid var(--rule); }
#s9bni .s9bni-signals li::before{ content:""; position:absolute; left:4px; top:27px; width:12px; height:12px; border-radius:50%; background:var(--amber); box-shadow:0 0 0 4px var(--amber-t); }
#s9bni .s9bni-sig-q{ font-size:calc(1.125 * var(--r)); line-height:1.5; font-weight:700; }
#s9bni .s9bni-sig-a{ margin-top:6px; font-size:calc(.9375 * var(--r)); color:var(--ink2); }

#s9bni .s9bni-vision{ margin-top:14px; padding:22px; background:var(--green-t); }
#s9bni .s9bni-vision p{ font-size:calc(1.0625 * var(--r)); line-height:1.7; font-weight:500; }
#s9bni .s9bni-vision p + p{ margin-top:10px; }

#s9bni .s9bni-gems{ margin-top:12px; display:grid; gap:10px; }
#s9bni .s9bni-gems li{ position:relative; padding-left:20px; color:var(--ink2); }
#s9bni .s9bni-gems li::before{ content:""; position:absolute; left:2px; top:.72em; width:7px; height:7px; background:var(--green); transform:rotate(45deg); }
#s9bni .s9bni-gems b{ display:block; font-weight:700; color:var(--ink); }

#s9bni .s9bni-script{ margin-top:14px; padding:22px; background:var(--mist); }
#s9bni .s9bni-script figcaption{ font-size:calc(.9375 * var(--r)); font-weight:700; color:var(--green); }
#s9bni .s9bni-script blockquote p{ margin-top:12px; font-size:calc(1.0625 * var(--r)); line-height:1.75; }
#s9bni .s9bni-script .s9bni-btn{ margin-top:20px; }

/* ── 마무리·연락처 ─────────────────── */
#s9bni .s9bni-end-lead{ height:56px; }
#s9bni .s9bni-panel{
  position:relative; margin-left:calc(var(--pad) * -1); margin-right:calc(var(--pad) * -1);
  padding:84px var(--pad) 36px calc(var(--pad) + var(--gut));
  background:var(--green); color:#fff;
  clip-path:polygon(0 0, calc(100% - 36px) 0, 100% 36px, 100% 100%, 0 100%);
}
@container s9bni (min-width:640px){ #s9bni .s9bni-panel{ margin-right:0; padding-right:40px; padding-bottom:44px; }
}
#s9bni .s9bni-panel-gem{ position:absolute; left:calc(var(--pad) + var(--sx)); top:28px; width:36px; margin-left:-18px; color:#fff; }
#s9bni .s9bni-panel-gem svg{ width:36px; height:auto; aspect-ratio:882/810; }
#s9bni .s9bni-panel h2{ max-width:16em; }
#s9bni .s9bni-panel-sign{ margin-top:14px; font-weight:500; color:#D6E5DD; }
#s9bni .s9bni-contact{ margin-top:30px; border-top:1px solid rgba(255,255,255,.34); }
#s9bni .s9bni-contact > div{ display:grid; gap:2px; padding:14px 0; border-bottom:1px solid rgba(255,255,255,.34); }
#s9bni .s9bni-contact dt{ font-size:calc(.875 * var(--r)); line-height:1.5; color:#D6E5DD; }
#s9bni .s9bni-contact dd{ font-size:calc(1.0625 * var(--r)); line-height:1.6; font-weight:500; }
#s9bni .s9bni-contact dd a{ display:inline-block; padding:3px 0; text-decoration:underline; text-decoration-thickness:1px; text-underline-offset:4px; }
#s9bni .s9bni-contact .s9bni-num{ font-size:calc(1.5 * var(--r)); line-height:1.3; letter-spacing:.01em; }
@container s9bni (min-width:640px){ #s9bni .s9bni-contact > div{ grid-template-columns:calc(9 * var(--r)) minmax(0,1fr); column-gap:20px; align-items:baseline; }
}
#s9bni .s9bni-panel .s9bni-cta{ margin-top:28px; }
#s9bni .s9bni-btn-inv{ background:#fff; border-color:#fff; color:var(--green); }
#s9bni .s9bni-btn-inv:hover{ background:var(--green-t); border-color:var(--green-t); }
#s9bni .s9bni-btn-ghost{ background:transparent; border-color:rgba(255,255,255,.7); color:#fff; }
#s9bni .s9bni-btn-ghost:hover{ background:rgba(255,255,255,.12); }
#s9bni .s9bni-panel a:focus-visible,#s9bni .s9bni-panel button:focus-visible{ outline-color:#fff; }

#s9bni .s9bni-foot{ max-width:1160px; margin:0 auto; padding:26px var(--pad) 48px; display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px 24px; font-size:calc(.8125 * var(--r)); line-height:1.6; color:var(--ink3); }
#s9bni .s9bni-foot a{ display:inline-block; padding:8px 0; font-weight:700; color:var(--green); text-underline-offset:4px; }

/* ── 옆 기둥 (넓은 화면) ───────────── */
#s9bni .s9bni-card{ padding:22px; border:1px solid var(--rule); }
#s9bni .s9bni-card-gem{ color:var(--green); }
#s9bni .s9bni-card-gem svg{ width:40px; height:auto; aspect-ratio:882/810; }
#s9bni .s9bni-card-name{ margin-top:14px; font-size:calc(1.375 * var(--r)); line-height:1.3; font-weight:700; letter-spacing:-.02em; }
#s9bni .s9bni-card-role{ font-size:calc(.9375 * var(--r)); color:var(--ink2); }
#s9bni .s9bni-card-tel{ display:inline-block; margin-top:12px; font-size:calc(1.75 * var(--r)); line-height:1.15; letter-spacing:.01em; text-decoration:none; }
#s9bni .s9bni-card .s9bni-btn{ width:100%; margin-top:10px; }
#s9bni .s9bni-card .s9bni-btn:first-of-type{ margin-top:16px; }
#s9bni .s9bni-toc{ display:grid; margin-top:24px; }
#s9bni .s9bni-toc a{ display:flex; align-items:baseline; gap:8px; padding:6px 0 6px 14px; border-left:3px solid var(--rule); font-size:calc(.9375 * var(--r)); line-height:1.5; color:var(--ink2); text-decoration:none; }
#s9bni .s9bni-toc a b{ min-width:1.5em; font-family:var(--num); font-weight:700; color:var(--ink3); }
#s9bni .s9bni-toc a:hover{ color:var(--ink); }
#s9bni .s9bni-toc a.s9bni-on{ border-left-color:var(--green); font-weight:700; color:var(--ink); }
#s9bni .s9bni-toc a.s9bni-on b{ color:var(--green); }


/* ── 인사말 ───────────────────────── */
#s9bni .s9bni-greet-grid{ display:grid; gap:30px; }
#s9bni .s9bni-greet .s9bni-sub{ margin-top:30px; }
#s9bni .s9bni-greet-body strong{ font-weight:700; color:var(--ink); }
#s9bni .s9bni-portrait{ display:flex; align-items:center; gap:18px; }
#s9bni .s9bni-portrait img{ width:104px; height:auto; aspect-ratio:496 / 640; object-fit:cover; clip-path:polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%); }
#s9bni .s9bni-portrait figcaption{ font-size:calc(.9375 * var(--r)); line-height:1.5; color:var(--ink2); }
#s9bni .s9bni-portrait figcaption strong{ display:block; margin-top:2px; font-size:calc(1.375 * var(--r)); line-height:1.3; letter-spacing:-.02em; color:var(--ink); }
@container s9bni (min-width:860px){
  #s9bni .s9bni-greet-grid{ grid-template-columns:minmax(0,1fr) 200px; column-gap:40px; align-items:start; }
  #s9bni .s9bni-portrait{ display:block; margin-top:36px; }
  #s9bni .s9bni-portrait img{ width:200px; clip-path:polygon(0 0, calc(100% - 28px) 0, 100% 28px, 100% 100%, 0 100%); }
  #s9bni .s9bni-portrait figcaption{ margin-top:14px; }
}

/* ── 특허·인증 ─────────────────────── */
#s9bni .s9bni-certs::before{ bottom:-54px; }          /* 바로 아래 고정 메뉴 구간까지 선을 잇는다 */
#s9bni .s9bni-docs{ margin-top:14px; border-top:1px solid var(--ink); }
#s9bni .s9bni-docs li{ border-bottom:1px solid var(--rule); }
#s9bni .s9bni-doc{ display:grid; grid-template-columns:56px minmax(0,1fr); column-gap:16px; align-items:center; padding:16px 0; color:inherit; text-decoration:none; }
#s9bni .s9bni-doc-thumb{ display:block; align-self:start; border:1px solid var(--rule); background:#fff; transition:border-color .15s; }
#s9bni .s9bni-doc-thumb img{ width:100%; height:auto; }
#s9bni .s9bni-doc-txt{ display:grid; gap:2px; min-width:0; }
#s9bni .s9bni-doc-no{ font-size:calc(.875 * var(--r)); font-weight:500; color:var(--green); }
#s9bni .s9bni-doc-no .s9bni-num{ font-size:calc(.9375 * var(--r)); }
#s9bni .s9bni-doc-t{ font-weight:700; line-height:1.5; text-wrap:balance; }
#s9bni .s9bni-doc-meta{ font-size:calc(.875 * var(--r)); line-height:1.7; color:var(--ink3); }
#s9bni .s9bni-st{ display:inline-block; margin-left:6px; padding:0 8px; border-radius:2px; font-style:normal; font-weight:700; font-size:calc(.75 * var(--r)); line-height:1.75; vertical-align:1px; }
#s9bni .s9bni-st-on{ background:var(--green-t); color:var(--green-d); }
#s9bni .s9bni-st-off{ background:#fff; color:var(--ink2); box-shadow:inset 0 0 0 1px var(--dash); }
#s9bni .s9bni-doc-go{ grid-column:2; justify-self:start; margin-top:6px; font-size:calc(.875 * var(--r)); font-weight:700; color:var(--green); text-decoration:underline; text-underline-offset:4px; }
#s9bni .s9bni-doc:hover .s9bni-doc-thumb{ border-color:var(--green); }
#s9bni .s9bni-doc:hover .s9bni-doc-go{ color:var(--green-d); }
@container s9bni (min-width:640px){
  #s9bni .s9bni-doc{ grid-template-columns:64px minmax(0,1fr) auto; column-gap:20px; }
  #s9bni .s9bni-doc-go{ grid-column:3; margin-top:0; min-height:40px; display:inline-flex; align-items:center; padding:0 14px; border:1.5px solid var(--green); border-radius:3px; background:#fff; text-decoration:none; transition:background-color .15s; }
  #s9bni .s9bni-doc:hover .s9bni-doc-go{ background:var(--green-t); color:var(--green); }
}

/* 등록민간자격 */
#s9bni .s9bni-qual{ position:relative; margin-top:14px; padding:26px 22px 24px; background:var(--mist); border-top:3px solid var(--green); }
#s9bni .s9bni-qual-gem{ position:absolute; right:22px; top:24px; width:38px; color:var(--green); }
#s9bni .s9bni-qual-gem svg{ width:38px; height:auto; aspect-ratio:882 / 810; }
#s9bni .s9bni-qual-kind{ padding-right:56px; font-size:calc(.875 * var(--r)); font-weight:700; color:var(--green); }
#s9bni .s9bni-qual-name{ margin-top:10px; font-size:clamp(calc(1.375 * var(--r)), calc(6.4 * var(--w)), calc(1.75 * var(--r))); line-height:1.3; letter-spacing:-.025em; font-weight:700; color:var(--ink); }
#s9bni .s9bni-qual-name span{ display:block; font-family:var(--num); letter-spacing:0; }
#s9bni .s9bni-qual-data{ display:flex; flex-wrap:wrap; gap:14px 32px; margin-top:22px; padding-top:18px; border-top:1px solid var(--green-l); }
#s9bni .s9bni-qual-data dt{ font-size:calc(.8125 * var(--r)); line-height:1.5; color:var(--ink3); }
#s9bni .s9bni-qual-data dd{ font-weight:700; line-height:1.45; color:var(--ink); }
#s9bni .s9bni-qual-data dd.s9bni-num{ font-size:calc(1.0625 * var(--r)); }
#s9bni .s9bni-qual > p{ margin-top:18px; max-width:36em; color:var(--ink2); }
#s9bni .s9bni-qual > .s9bni-qual-kind{ margin-top:0; color:var(--green); }
#s9bni .s9bni-qual > .s9bni-qual-name{ margin-top:10px; color:var(--ink); }
#s9bni .s9bni-qual > .s9bni-fine{ margin-top:12px; color:var(--ink3); }
#s9bni .s9bni-qual .s9bni-fine a{ color:var(--green-d); text-underline-offset:3px; }
@container s9bni (min-width:640px){
  #s9bni .s9bni-qual{ padding:30px 30px 28px; }
  #s9bni .s9bni-qual-gem{ right:30px; top:30px; width:44px; }
  #s9bni .s9bni-qual-gem svg{ width:44px; }
}

/* ── 서비스 줄과 연락처의 사이트 주소 ───────── */
#s9bni .s9bni-rows dd a{ display:inline-block; margin-top:4px; padding:2px 0; font-weight:700; color:var(--green); text-underline-offset:4px; }
#s9bni .s9bni-rows dd a:hover{ color:var(--green-d); }
#s9bni .s9bni-contact dd small{ display:block; font-size:calc(.875 * var(--r)); font-weight:400; line-height:1.5; color:#D6E5DD; }

/* ── 증서 보기 창 (화면 폭 기준: 창은 위젯이 아니라 화면 위에 뜬다) ───────── */
#s9bni .s9bni-viewer{ width:min(1000px, calc(100vw - 32px)); max-width:none; height:auto; max-height:calc(100vh - 32px); max-height:calc(100dvh - 32px); margin:auto; padding:0; border:0; border-radius:4px; background:#fff; color:var(--ink); overflow:hidden; }
#s9bni .s9bni-viewer[open]{ display:flex; flex-direction:column; }
#s9bni .s9bni-viewer::backdrop{ background:rgba(21,32,27,.74); }
#s9bni .s9bni-viewer-bar{ flex:none; display:flex; align-items:center; justify-content:space-between; gap:16px; padding:8px 8px 8px 20px; border-bottom:1px solid var(--rule); }
#s9bni .s9bni-viewer-t{ min-width:0; font-weight:700; line-height:1.4; }
#s9bni .s9bni-viewer button{ flex:none; min-height:44px; padding:0 14px; border:0; border-radius:3px; background:none; font-weight:700; color:var(--green); cursor:pointer; }
#s9bni .s9bni-viewer button:hover{ background:var(--green-t); }
#s9bni .s9bni-viewer-body{ flex:1 1 auto; min-height:0; overflow:auto; overscroll-behavior:contain; -webkit-overflow-scrolling:touch; }
#s9bni .s9bni-viewer-fig{ display:grid; justify-items:center; padding:16px; background:var(--mist); }
#s9bni .s9bni-viewer-fig img{ width:100%; max-width:var(--s9bni-vw, 720px); height:auto; background:#fff; box-shadow:0 0 0 1px var(--rule); }
#s9bni .s9bni-viewer-side{ padding:18px 20px 22px; }
#s9bni .s9bni-viewer-more dl > div{ display:grid; grid-template-columns:calc(5.5 * var(--r)) minmax(0,1fr); column-gap:12px; padding:9px 0; border-bottom:1px solid var(--rule); }
#s9bni .s9bni-viewer-more dl > div:first-child{ border-top:1px solid var(--ink); }
#s9bni .s9bni-viewer-more dt{ font-size:calc(.875 * var(--r)); line-height:1.7; color:var(--ink3); }
#s9bni .s9bni-viewer-more dd{ font-weight:500; line-height:1.55; }
#s9bni .s9bni-viewer-more p{ margin-top:14px; font-size:calc(.875 * var(--r)); line-height:1.65; color:var(--ink3); }
#s9bni .s9bni-viewer-more a,#s9bni .s9bni-viewer-open a{ font-weight:700; color:var(--green); text-underline-offset:4px; }
#s9bni .s9bni-viewer-more p a{ font-size:calc(.9375 * var(--r)); }
#s9bni .s9bni-viewer-open{ margin-top:10px; font-size:calc(.9375 * var(--r)); }
#s9bni .s9bni-viewer-nav{ flex:none; display:flex; align-items:center; justify-content:space-between; padding:6px 8px; border-top:1px solid var(--rule); }
#s9bni .s9bni-viewer-count{ color:var(--ink3); }
@media (min-width:860px){
  #s9bni .s9bni-viewer-body{ display:grid; grid-template-columns:minmax(0,1fr) 320px; align-items:start; }
  #s9bni .s9bni-viewer-fig{ min-height:100%; padding:24px; }
  #s9bni .s9bni-viewer-side{ position:sticky; top:0; padding:22px 24px 24px; }
}
@media (max-width:639px){
  #s9bni .s9bni-viewer{ width:100vw; height:100vh; height:100dvh; max-height:none; border-radius:0; }
}

/* 컨테이너 쿼리를 모르는 옛 브라우저에서는 화면 폭 기준으로 같은 규칙을 쓴다 */
@supports not (container-type:inline-size){
  @media (min-width:520px){ #s9bni .s9bni-in{ --h1-fit:9.9; --h1-max:calc(4.25 * var(--r)); } }
  @media (min-width:640px){ #s9bni .s9bni-in{ --pad:32px; --sx:13px; --gut:52px; } }
  @media (min-width:1040px){ #s9bni .s9bni-in{ --pad:40px; --sx:15px; --gut:60px; } }
  @media (min-width:1040px){
  #s9bni .s9bni-shell{ display:grid; grid-template-columns:minmax(0,1fr) 296px; column-gap:72px; }
  #s9bni .s9bni-hero{ grid-column:1 / -1; }
  #s9bni .s9bni-main{ grid-column:1; }
  #s9bni .s9bni-rail{ grid-column:2; display:block; position:sticky; top:calc(var(--stick) + 28px); align-self:start; padding-bottom:40px; }
  }
  @media (min-width:1040px){ #s9bni .s9bni-h1-row{ display:block; }
  }
  @media (min-width:640px){ #s9bni .s9bni-cta .s9bni-btn{ flex:0 0 auto; }
  }
  @media (min-width:860px){
  #s9bni .s9bni-hero-foot{ grid-template-columns:minmax(0,1fr) auto; align-items:end; }
  }
  @media (min-width:640px){ #s9bni .s9bni-facts{ grid-template-columns:1fr 1fr; }
  }
  @media (min-width:1040px){ #s9bni .s9bni-qnav{ display:none; }
  }
  @media (min-width:1040px){ #s9bni [data-s9bni-sec]{ scroll-margin-top:calc(var(--stick) + 28px); }
  }
  @media (min-width:1040px){ #s9bni .s9bni-q-mk{ width:32px; height:32px; margin:-16px 0 0 -16px; font-size:calc(.8125 * var(--r)); }
  }
  @media (min-width:640px){ #s9bni .s9bni-rows > div{ grid-template-columns:calc(11.5 * var(--r)) minmax(0,1fr); column-gap:24px; }
  }
  @media (min-width:640px){ #s9bni .s9bni-notes{ grid-template-columns:1fr 1fr; }
  }
  @media (min-width:640px){ #s9bni .s9bni-panel{ margin-right:0; padding-right:40px; padding-bottom:44px; }
  }
  @media (min-width:640px){ #s9bni .s9bni-contact > div{ grid-template-columns:calc(9 * var(--r)) minmax(0,1fr); column-gap:20px; align-items:baseline; }
  }  @media (min-width:860px){
  #s9bni .s9bni-greet-grid{ grid-template-columns:minmax(0,1fr) 200px; column-gap:40px; align-items:start; }
  #s9bni .s9bni-portrait{ display:block; margin-top:36px; }
  #s9bni .s9bni-portrait img{ width:200px; clip-path:polygon(0 0, calc(100% - 28px) 0, 100% 28px, 100% 100%, 0 100%); }
  #s9bni .s9bni-portrait figcaption{ margin-top:14px; }
}
  @media (min-width:640px){
  #s9bni .s9bni-doc{ grid-template-columns:64px minmax(0,1fr) auto; column-gap:20px; }
  #s9bni .s9bni-doc-go{ grid-column:3; margin-top:0; min-height:40px; display:inline-flex; align-items:center; padding:0 14px; border:1.5px solid var(--green); border-radius:3px; background:#fff; text-decoration:none; transition:background-color .15s; }
  #s9bni .s9bni-doc:hover .s9bni-doc-go{ background:var(--green-t); color:var(--green); }
}
  @media (min-width:640px){
  #s9bni .s9bni-qual{ padding:30px 30px 28px; }
  #s9bni .s9bni-qual-gem{ right:30px; top:30px; width:44px; }
  #s9bni .s9bni-qual-gem svg{ width:44px; }
}

}

/* ── 첫 화면에서 한 번만: 선이 그어진다 ── */
@media (prefers-reduced-motion:no-preference){
  #s9bni .s9bni-pre-dot,#s9bni .s9bni-pre p{ animation:s9bni-fade .4s .05s both; }
  #s9bni .s9bni-pre::before{ transform-origin:top; animation:s9bni-draw .55s .15s both cubic-bezier(.4,0,.2,1); }
  #s9bni .s9bni-mk-end{ animation:s9bni-pop .3s .68s both; }
  #s9bni .s9bni-warranty{ animation:s9bni-fade .3s .72s both; }
  #s9bni .s9bni-hero-body::before{ transform-origin:top; animation:s9bni-draw 1s .9s both cubic-bezier(.4,0,.2,1); }
  #s9bni h1{ animation:s9bni-rise .6s .2s both; }
  #s9bni .s9bni-hero-foot,#s9bni .s9bni-hero-more{ animation:s9bni-fade .6s .45s both; }
}
@keyframes s9bni-draw{ from{ transform:scaleY(0); } }
@keyframes s9bni-fade{ from{ opacity:0; } }
@keyframes s9bni-rise{ from{ opacity:0; transform:translateY(10px); } }
@keyframes s9bni-pop{ from{ opacity:0; transform:rotate(45deg) scale(.2); } }

@media print{
  #s9bni .s9bni-in{ --r:9.5pt; }
  #s9bni *,#s9bni *::before,#s9bni *::after{ animation:none !important; transition:none !important; }
  #s9bni .s9bni-in{ --pad:0px; --sx:9px; --gut:34px; --h2:14.5pt; }
  #s9bni .s9bni-in{ line-height:1.6; }
  #s9bni .s9bni-skip,#s9bni .s9bni-qnav,#s9bni .s9bni-rail,#s9bni .s9bni-btn,#s9bni .s9bni-hero-more,#s9bni .s9bni-play,#s9bni .s9bni-panel-gem,#s9bni .s9bni-foot a{ display:none !important; }
  #s9bni .s9bni-seg::before,#s9bni .s9bni-pre::before,#s9bni .s9bni-pre-dot,#s9bni .s9bni-mk-end,#s9bni .s9bni-mk-dot,#s9bni .s9bni-q-mk,#s9bni .s9bni-signals li::before,#s9bni .s9bni-gems li::before,#s9bni .s9bni-fact,#s9bni .s9bni-note,#s9bni .s9bni-vision,#s9bni .s9bni-script{ -webkit-print-color-adjust:exact; print-color-adjust:exact; }
  #s9bni .s9bni-top{ max-width:none; padding:0; }
  #s9bni .s9bni-shell{ display:block; max-width:none; padding:0; }
  #s9bni .s9bni-hero{ padding-top:16pt; }
  #s9bni .s9bni-pre{ height:50pt; }
  #s9bni .s9bni-pre-b{ top:22pt; }
  #s9bni h1{ margin-top:16pt; font-size:27pt; }
  #s9bni .s9bni-h1-row{ display:block; }
  #s9bni .s9bni-hero-foot{ margin-top:14pt; }
  #s9bni .s9bni-hero-body{ padding-bottom:24pt; }
  #s9bni .s9bni-blk{ padding-bottom:24pt; }
  #s9bni .s9bni-trio{ margin-top:14pt; font-size:36pt; }
  #s9bni .s9bni-lead{ margin-top:8pt; font-size:11.5pt; }
  #s9bni .s9bni-chain{ font-size:12pt; }
  #s9bni .s9bni-facts{ margin-top:18pt; grid-template-columns:1fr 1fr; }
  #s9bni .s9bni-sub{ margin-top:20pt; }
  #s9bni .s9bni-about::before{ bottom:0; }
  #s9bni .s9bni-q{ padding-top:14pt; padding-bottom:14pt; }
  #s9bni .s9bni-q h3{ margin-top:16pt; }
  #s9bni h2,#s9bni h3,#s9bni .s9bni-lead{ break-after:avoid; }
  #s9bni .s9bni-head,#s9bni .s9bni-fact,#s9bni .s9bni-note,#s9bni .s9bni-vision,#s9bni .s9bni-script,#s9bni .s9bni-video,#s9bni .s9bni-signals li,#s9bni .s9bni-rows > div,#s9bni .s9bni-gems li,#s9bni .s9bni-panel{ break-inside:avoid; }
  #s9bni .s9bni-video{ max-width:300pt; clip-path:none; background:none; color:var(--ink); }
  #s9bni .s9bni-video-txt{ padding:8pt 0 0; }
  #s9bni .s9bni-video-s{ color:var(--ink2); text-decoration:none; }
  #s9bni .s9bni-end-lead{ height:18pt; }
  #s9bni .s9bni-panel{ margin:0; padding:18pt 0 0 var(--gut); clip-path:none; background:none; color:var(--ink); border-top:2pt solid var(--green); }
  #s9bni .s9bni-panel-sign,#s9bni .s9bni-contact dt{ color:var(--ink2); }
  #s9bni .s9bni-contact{ margin-top:14pt; }
  #s9bni .s9bni-contact,#s9bni .s9bni-contact > div{ border-color:var(--rule); }
  #s9bni .s9bni-contact > div{ padding:7pt 0; }
  #s9bni .s9bni-panel .s9bni-cta{ display:none; }
  #s9bni .s9bni-foot{ max-width:none; padding:12pt 0 0; }
  #s9bni a{ text-decoration:none !important; }
}
@media print{
  #s9bni .s9bni-viewer,#s9bni .s9bni-doc-go{ display:none !important; }
  #s9bni .s9bni-certs::before{ bottom:0; }
  #s9bni .s9bni-greet .s9bni-sub{ margin-top:14pt; }
  #s9bni .s9bni-greet-grid{ grid-template-columns:minmax(0,1fr) 92pt; column-gap:18pt; gap:14pt 18pt; align-items:start; }
  #s9bni .s9bni-portrait{ display:block; margin-top:14pt; }
  #s9bni .s9bni-portrait img{ width:92pt; clip-path:none; }
  #s9bni .s9bni-portrait figcaption{ margin-top:6pt; }
  #s9bni .s9bni-doc{ grid-template-columns:30pt minmax(0,1fr); column-gap:12pt; padding:8pt 0; break-inside:avoid; }
  #s9bni .s9bni-st,#s9bni .s9bni-qual,#s9bni .s9bni-portrait img,#s9bni .s9bni-doc-thumb{ -webkit-print-color-adjust:exact; print-color-adjust:exact; }
  #s9bni .s9bni-qual{ margin-top:8pt; padding:14pt 14pt 12pt; break-inside:avoid; }
  #s9bni .s9bni-qual-data{ margin-top:10pt; padding-top:8pt; }
  #s9bni .s9bni-qual > p{ margin-top:8pt; }
  #s9bni .s9bni-contact dd small{ color:var(--ink2); }
}
`;

  /* ── 2. 화면 ({{A}} = pages/assets/ 주소, {{VCARD}} = 연락처 파일) ───────── */
  var MARKUP = `<div id="s9bni" lang="ko">
<div class="s9bni-in">

<svg class="s9bni-defs" aria-hidden="true" focusable="false">
  <symbol id="s9bni-s9-icon" viewBox="84 84 882 810"><path fill="currentColor" fill-rule="evenodd" d="M308 85c-3 1-4 3-17 19l-91 112-34 42-31 37-37 46c-13 16-13 14 3 34l27 34 14 14c3 1 138 2 140 1q3-3-5-13l-13-16-31-37c-2-2-3-2-28-2-33 0-32 1-17-17l30-37 100-123 23-26c4-2 367-1 370 0l8 8 99 122 5 5h41c48 0 46 1 36-12l-35-43-75-93-48-56c-6-1-431-1-434 1m63 137-26 30-78 95q-6 7-4 12a827 827 0 0 0 53 63c3 2 11 2 151 2l151-1 24-27 16-21c10-11 12-14 11-17-1-2-19-2-158-2-148 0-157 0-158-2q-2-2 4-9l40-49 6-5 4-3h239l3 3 11 13 32 39c10 13 10 13 1 24l-40 50-9 10-29 37-74 91-10 12c-5 7-7 6-17-7l-20-25c-15-19-33-41-36-42-2-2-256-1-257 0-2 3-1 4 12 20l69 85 45 56 42 51a1071 1071 0 0 0 62 77l8 9 10 12 11 14 7 9 9 10 6 9 10 11 26 33q8 12 13 1l13-15 61-75 31-38 18-23 10-12 69-85 41-51 34-41 63-78 80-98c10-12 11-14 9-17-2-2-137-2-141 0l-12 14-39 50 1 3h23c30 0 31 1 20 13l-24 29-82 100-65 81-24 29-19 24-65 80c-8 9-7 9-22-9l-49-60-78-96-37-46q-5-6-1-8h79q3 1 8 8l24 29 69 81c2 0 1 2 47-56l63-77 7-9 7-8 51-63 27-33 44-55c19-23 19-22 11-31l-28-35-9-10-9-12-20-24-13-17-21-24-4-4-152-1c-147 0-153 0-156 2"/></symbol>
  <symbol id="s9bni-s9-logo" viewBox="84 84 4248 810"><path fill="currentColor" fill-rule="evenodd" d="M308 85c-3 1-4 3-17 19l-91 112-34 42-31 37-37 46c-13 16-13 14 3 34l27 34 14 14c3 1 138 2 140 1q3-3-5-13l-13-16-31-37c-2-2-3-2-28-2-33 0-32 1-17-17l30-37 100-123 23-26c4-2 367-1 370 0l8 8 99 122 5 5h41c48 0 46 1 36-12l-35-43-75-93-48-56c-6-1-431-1-434 1m63 137-26 30-78 95q-6 7-4 12a827 827 0 0 0 53 63c3 2 11 2 151 2l151-1 24-27 16-21c10-11 12-14 11-17-1-2-19-2-158-2-148 0-157 0-158-2q-2-2 4-9l40-49 6-5 4-3h239l3 3 11 13 32 39c10 13 10 13 1 24l-40 50-9 10-29 37-74 91-10 12c-5 7-7 6-17-7l-20-25c-15-19-33-41-36-42-2-2-256-1-257 0-2 3-1 4 12 20l69 85 45 56 42 51a1071 1071 0 0 0 62 77l8 9 10 12 11 14 7 9 9 10 6 9 10 11 26 33q8 12 13 1l13-15 61-75 31-38 18-23 10-12 69-85 41-51 34-41 63-78 80-98c10-12 11-14 9-17-2-2-137-2-141 0l-12 14-39 50 1 3h23c30 0 31 1 20 13l-24 29-82 100-65 81-24 29-19 24-65 80c-8 9-7 9-22-9l-49-60-78-96-37-46q-5-6-1-8h79q3 1 8 8l24 29 69 81c2 0 1 2 47-56l63-77 7-9 7-8 51-63 27-33 44-55c19-23 19-22 11-31l-28-35-9-10-9-12-20-24-13-17-21-24-4-4-152-1c-147 0-153 0-156 2m931 66c-23 2-51 12-67 24q-49 37-49 101a90 90 0 0 0 37 79c18 12 30 17 83 34l26 9c7 3 17 15 19 23q9 32-25 50c-8 4-33 4-43 0-26-10-37-18-56-37-13-13-15-13-20-1l-23 37-9 15c-9 14-9 15 1 24l8 6 23 17c6 3 34 16 43 18 17 6 61 8 89 4 15-2 40-12 57-23a141 141 0 0 0 46-59c13-37 11-79-3-108-13-26-32-38-79-54l-31-10c-7-1-24-7-29-10-4-3-14-13-15-17-2-4-1-18 1-22q11-19 41-20c19 0 47 10 61 22 10 8 13 8 17-2l14-34 12-30c0-3-1-4-13-11-31-19-75-28-116-25m2877 0c-15 1-37 8-52 16a123 123 0 0 0-57 68c-2 6-6 32-6 41l4 32c3 14 16 35 28 43 21 15 37 22 79 34 32 10 46 17 52 29 3 6 4 7 4 19 0 16-3 22-13 29-12 9-18 11-32 12l-16-1q-16-4-36-16c-7-3-24-18-32-27s-10-8-19 7l-9 15-4 7-22 41c1 4 24 23 36 30q21 12 43 20c25 8 84 8 109 0l39-19a163 163 0 0 0 35-37c22-33 26-99 8-130l-4-6c-3-7-15-20-25-26-15-10-54-25-82-32q-44-10-44-37c0-10 1-14 8-20q13-12 33-12a133 133 0 0 1 51 13l12 9c11 10 12 9 20-10l16-37q1-5 4-9c4-10 3-12-7-19-31-20-79-31-121-27m-1500 1a213 213 0 0 0-146 86c-15 23-14 21-21 36l-13 41c-2 12-2 13-2 40 0 26 0 27 3 40q4 19 13 40a205 205 0 0 0 181 121 201 201 0 0 0 211-174 201 201 0 0 0-170-229c-10-1-46-2-56-1m756 0a212 212 0 0 0-147 89 263 263 0 0 0-27 62l-4 18a198 198 0 0 0 85 199l8 6 26 12c35 15 47 17 84 17 26 0 39-1 54-6a271 271 0 0 0 64-29l19-15a200 200 0 0 0-84-347c-19-6-57-9-78-6m-1813 4q-76 6-112 65-19 29-18 76 0 44 17 68c26 37 54 53 94 53l33-4c4-2 5 4 2 8l-51 75-27 41q-5 6 0 8h100q5-4 24-34l40-61a548 548 0 0 0 48-90c5-14 10-36 11-48 4-36-5-77-21-99-14-20-23-28-43-40-22-13-62-21-97-18m674 4c-4 0-6 6-15 37l-7 23-6 21-4 14-20 67-9 32-8 30c-4 19-6 18-14-11a837 837 0 0 0-22-79l-13-44-14-47-11-38c-1-5-3-5-54-5-53 0-51 0-53 7l-1 7-2 14-7 45a1637 1637 0 0 0-17 116l-10 61-5 34-3 18-6 39c-2 7-6 41-5 42l3 3h90q3 1 5-18l7-48 5-37 8-62c3-17 4-21 5-45 2-19 3-23 6-23l6 17 16 60q10 29 12 42l13 43 22 69c2 2 4 2 34 2 38 0 35 1 38-12l60-207q6-38 10 6a1018 1018 0 0 0 15 121l11 85c2 8 0 8 50 8l46-1q4-1 2-14l-7-39-14-90-6-43-8-55-3-20-12-81-4-22c-2-16-3-19-6-21-2-1-91-2-98-1m647 3c-3 4-3 82 0 86l2 3h40c38 0 39 0 41 2s2 3 2 145l1 146c3 2 99 3 102 0 2-2 2-9 2-146V392l2-1c2-2 8-2 41-2 38 0 39 0 41-2 3-3 3-84 0-88l-2-2h-270zm790-1c-3 2-3 379-1 383 3 3 93 2 96 0l1-72c0-61 0-69 2-70s6 4 17 26l7 11 8 14 17 29 37 62c2 2 112 2 115 0q4-2-6-14l-23-35-65-95q-10-10 8-15c30-8 54-32 64-61q10-30 5-70c-4-28-22-57-44-71-33-22-42-23-159-24-75 0-78 0-79 2m-2108 73c-28 5-45 29-43 61 3 39 30 59 72 53 16-2 33-16 40-32 4-9 4-39 0-49-3-7-11-19-17-24-12-9-32-13-52-9m1057 7a87 87 0 0 0-35 16 99 99 0 0 0-38 51c-14 41-8 88 13 118q29 40 80 39c51 0 88-34 99-90 2-11 1-40-1-48l-9-26-5-11a113 113 0 0 0-42-41q-12-8-40-9zm757 0a104 104 0 0 0-61 43l-5 10q-12 20-13 46-6 74 46 110c28 20 76 21 105 1q40-27 47-74 10-83-47-122a71 71 0 0 0-49-15zm394 0c-4 1-4 2-4 49 0 42 0 47 2 49l1 2h20c32-1 45-6 55-22q7-9 6-26c0-21-3-30-15-40q-10-10-30-12z"/></symbol>
</svg>

<div class="s9bni-top" id="s9bni-top">
  <a class="s9bni-brand" href="#s9bni-top" aria-label="S9 MOTORS">
    <svg viewBox="0 0 4248 810" aria-hidden="true"><use href="#s9bni-s9-logo"/></svg>
  </a>
  <p class="s9bni-top-note">BNI 코어그룹 원투원 프로필</p>
</div>

<div class="s9bni-shell">

  <section class="s9bni-hero" aria-labelledby="s9bni-hero-t">
    <div class="s9bni-pre">
      <span class="s9bni-pre-dot" aria-hidden="true"></span>
      <p class="s9bni-pre-a">출고</p>
      <p class="s9bni-pre-b">제조사 보증 기간</p>
    </div>
    <div class="s9bni-seg s9bni-hero-body">
      <span class="s9bni-mk-end" aria-hidden="true"></span>
      <p class="s9bni-warranty">보증 종료</p>
      <h1 id="s9bni-hero-t"><span class="s9bni-h1-row"><span>보증이 끝난</span> <span>수입차를 고치고,</span></span> <span class="s9bni-h1-row"><span>그 기술을</span> <span>가르칩니다.</span></span></h1>
      <div class="s9bni-hero-foot">
        <div class="s9bni-who">
          <p class="s9bni-who-id"><strong>배선구</strong> <span>S9커뮤니케이션즈 대표</span></p>
          <p class="s9bni-who-desc">경기도 광명에서 수입차 정비소 S9모터스와, 정비사를 가르치는 S9정비연구소를 운영합니다.</p>
        </div>
        <div class="s9bni-cta">
          <a class="s9bni-btn s9bni-btn-fill" data-s9bni-vcard href="{{VCARD}}" download="배선구_S9모터스.vcf">연락처 저장</a>
          <a class="s9bni-btn" href="tel:+821041466461">전화 걸기 <span class="s9bni-num">010-4146-6461</span></a>
        </div>
      </div>
      <p class="s9bni-hero-more"><a href="#s9bni-q2">어떤 분을 소개하면 좋을까요?</a></p>
    </div>
  </section>

  <div class="s9bni-main">

    <!-- 소개 -->
    <section class="s9bni-seg s9bni-blk s9bni-about" id="s9bni-about" data-s9bni-sec aria-labelledby="s9bni-about-t">
      <div class="s9bni-head">
        <span class="s9bni-mk-dot" aria-hidden="true"></span>
        <h2 id="s9bni-about-t">유능한 사람 곁에는 ‘사’ 자로 끝나는 사람 셋이 꼭 있어야 한다고 합니다.</h2>
      </div>
      <p class="s9bni-trio" aria-hidden="true">
        <span>의<b>사</b></span>
        <span>변호<b>사</b></span>
        <span class="s9bni-me">정비<b>사</b></span>
      </p>
      <p class="s9bni-lead">의사, 변호사, 그리고 정비사입니다. 그중에 저는 정비사입니다.</p>
      <p class="s9bni-text">안녕하세요. 광명에서 수입차 정비소 S9모터스를 운영하는 배선구입니다.</p>

      <div class="s9bni-facts">
        <div class="s9bni-fact">
          <div class="s9bni-decode" aria-hidden="true">
            <span><b>S</b><i>선</i></span>
            <span><b>9</b><i>구</i></span>
          </div>
          <h3>S9은 제 이름 ‘선구’입니다</h3>
          <p>S는 ‘선’, 9는 ‘구’입니다. 이름처럼, 정비소를 운영하는 데 그치지 않고 자동차 정비 시장의 선구자 역할을 하기 위해 노력하고 있습니다.</p>
        </div>
        <div class="s9bni-fact">
          <div class="s9bni-gem" aria-hidden="true"><svg viewBox="0 0 882 810"><use href="#s9bni-s9-icon"/></svg></div>
          <h3>로고는 다이아몬드 모양입니다</h3>
          <p>S9을 만나면 다이아몬드 같은 가치를 만들어 드리겠다는 뜻입니다.</p>
        </div>
      </div>

      <h3 class="s9bni-sub">현장에서 필요해서, 직접 만들었습니다</h3>
      <p class="s9bni-chain">정비 <i aria-hidden="true">→</i> 장비 <i aria-hidden="true">→</i> 프로그램 <i aria-hidden="true">→</i> 교육</p>
      <p class="s9bni-text">자동차 정비로 시작했습니다. 필요한 장비가 있어 직접 만들었고, 고객 관리를 위해 예약 프로그램을 만들었습니다. 직원들에게 기술을 가르치다 보니 교육 플랫폼까지 운영하게 됐습니다.</p>
      <p class="s9bni-text">현장의 필요를 하나씩 사업으로 발전시키며 특허 세 건을 등록했습니다. 그 과정에서 S9만의 커뮤니티가 만들어졌고, 사명도 S9커뮤니케이션즈로 바꿨습니다.</p>
      <p class="s9bni-text">BNI에서도 제가 가진 기술과 경험을 먼저 나누며, 서로의 사업을 이해하고 함께 성장하고 싶습니다.</p>
      <button type="button" class="s9bni-btn" data-s9bni-copy="intro">자기소개 복사</button>
    </section>

    <!-- 인사말 -->
    <section class="s9bni-seg s9bni-blk s9bni-greet" id="s9bni-greet" data-s9bni-sec aria-labelledby="s9bni-greet-t">
      <div class="s9bni-head">
        <span class="s9bni-mk-dot" aria-hidden="true"></span>
        <h2 id="s9bni-greet-t">S9모터스 인사말</h2>
      </div>
      <div class="s9bni-greet-grid">
        <div class="s9bni-greet-body">
          <h3 class="s9bni-sub">S9모터스의 역사와 철학</h3>
          <p class="s9bni-text">S9모터스는 1990년부터 2대째 이어온 30년 이상의 정비 노하우를 바탕으로, 2005년부터 본격적인 자동차 정비를 시작했습니다.</p>
          <p class="s9bni-text"><strong>“어떻게 하면 자동차를 고장 없이 오래 탈 수 있을까?”</strong>라는 질문에서 출발해 지금까지 끊임없는 연구와 개선을 이어왔습니다.</p>
          <p class="s9bni-text">매년 새롭게 등장하는 자동차와 첨단 기술을 꾸준히 학습하고 실제 수리에 적용하며, 한 가지 중요한 결론에 도달했습니다. 미래의 자동차는 친환경 중심으로 발전하며, 과거의 잦은 고장을 줄이고 시스템 효율을 극대화하는 방향으로 진화하고 있다는 사실입니다.</p>
          <p class="s9bni-text">과거의 기술과 현재의 기술을 모두 깊이 이해하는 것이 곧 미래를 준비하는 길이며, 이 철학은 S9모터스의 모든 서비스에 녹아 있습니다.</p>
          <h3 class="s9bni-sub">전문성과 서비스 가치</h3>
          <p class="s9bni-text">S9모터스는 올드카부터 슈퍼카까지 폭넓게 다룰 수 있는 기술력을 보유하고 있으며, 특히 역사가 깊은 유럽차를 전문으로 정비합니다. 신뢰도 높은 기술력을 기반으로 한 세밀한 진단과 정비를 통해 고객에게 최상의 만족을 제공하고 있습니다.</p>
          <p class="s9bni-text">S9모터스의 심볼 ‘다이아몬드’는 <strong>“S9모터스를 거친 자동차는 다이아몬드처럼 견고하고 특별해진다”</strong>라는 의미를 담고 있습니다.</p>
          <p class="s9bni-text">앞으로도 고객 신뢰를 최우선 가치로 삼고, 꾸준한 기술 개발과 혁신을 통해 미래 정비 시장을 선도하는 기업이 될 것을 약속드립니다.</p>
        </div>
        <figure class="s9bni-portrait">
          <img src="{{A}}profile-portrait.jpg" alt="배선구 대표" width="496" height="640" loading="lazy">
          <figcaption>S9커뮤니케이션즈 대표 <strong>배선구</strong></figcaption>
        </figure>
      </div>
    </section>

    <!-- 특허·인증 -->
    <section class="s9bni-seg s9bni-blk s9bni-certs" id="s9bni-certs" data-s9bni-sec aria-labelledby="s9bni-certs-t">
      <div class="s9bni-head">
        <span class="s9bni-mk-dot" aria-hidden="true"></span>
        <h2 id="s9bni-certs-t">특허와 인증</h2>
      </div>
      <p class="s9bni-lead">현장에서 필요해 만든 장비와 프로그램은 특허로, 가르치던 내용은 자격 과정으로 남겼습니다.</p>

      <h3 class="s9bni-sub">특허 현황</h3>
      <ul class="s9bni-docs">
        <li>
          <a class="s9bni-doc" href="{{A}}profile-patent-10-2687053.webp" target="_blank" rel="noopener" data-s9bni-view data-s9bni-w="520">
            <span class="s9bni-doc-thumb"><img src="{{A}}profile-patent-10-2687053-thumb.jpg" alt="" width="220" height="311" loading="lazy"></span>
            <span class="s9bni-doc-txt">
              <span class="s9bni-doc-no">특허 제<span class="s9bni-num">10-2687053</span>호</span>
              <strong class="s9bni-doc-t">차량의 제원 및 정비 정보를 제공하는 차량 정비 정보 제공 시스템</strong>
              <span class="s9bni-doc-meta"><span class="s9bni-num">2024.07.17</span> 등록 <em class="s9bni-st s9bni-st-on">등록 유지</em></span>
            </span>
            <span class="s9bni-doc-go">특허증 보기</span>
          </a>
          <div class="s9bni-doc-more" hidden>
            <dl>
              <div><dt>특허번호</dt><dd>제10-2687053호</dd></div>
              <div><dt>발명의 명칭</dt><dd>차량의 제원 및 정비 정보를 제공하는 차량 정비 정보 제공 시스템</dd></div>
              <div><dt>출원일</dt><dd>2022년 5월 13일</dd></div>
              <div><dt>등록일</dt><dd>2024년 7월 17일</dd></div>
              <div><dt>특허권자</dt><dd>배선구</dd></div>
              <div><dt>권리 상태</dt><dd>등록 유지 (2026년 12월 16일 확인)</dd></div>
            </dl>
            <p>액자에 든 특허증을 촬영해 보정한 이미지입니다. 생년월일은 가렸습니다.</p>
            <p><a href="https://doi.org/10.8080/1020220058929" target="_blank" rel="noopener">특허정보검색서비스(KIPRIS)에서 확인</a></p>
          </div>
        </li>
        <li>
          <a class="s9bni-doc" href="{{A}}profile-patent-10-2116433.webp" target="_blank" rel="noopener" data-s9bni-view data-s9bni-w="720">
            <span class="s9bni-doc-thumb"><img src="{{A}}profile-patent-10-2116433-thumb.jpg" alt="" width="220" height="311" loading="lazy"></span>
            <span class="s9bni-doc-txt">
              <span class="s9bni-doc-no">특허 제<span class="s9bni-num">10-2116433</span>호</span>
              <strong class="s9bni-doc-t">차량 정비 예약 시스템 및 방법</strong>
              <span class="s9bni-doc-meta"><span class="s9bni-num">2020.05.22</span> 등록 <em class="s9bni-st s9bni-st-on">등록 유지</em></span>
            </span>
            <span class="s9bni-doc-go">특허증 보기</span>
          </a>
          <div class="s9bni-doc-more" hidden>
            <dl>
              <div><dt>특허번호</dt><dd>제10-2116433호</dd></div>
              <div><dt>발명의 명칭</dt><dd>차량 정비 예약 시스템 및 방법</dd></div>
              <div><dt>적용 서비스</dt><dd>S9 Working Manager (s9wm.com)</dd></div>
              <div><dt>출원일</dt><dd>2018년 9월 17일</dd></div>
              <div><dt>등록일</dt><dd>2020년 5월 22일</dd></div>
              <div><dt>특허권자</dt><dd>배선구</dd></div>
              <div><dt>권리 상태</dt><dd>등록 유지 (2026년 12월 16일 확인)</dd></div>
            </dl>
            <p>액자에 든 특허증을 촬영해 보정한 이미지입니다. 생년월일은 가렸습니다. 유리에 빛이 비친 자리는 글자가 일부 지워져 있습니다.</p>
            <p><a href="https://doi.org/10.8080/1020180110810" target="_blank" rel="noopener">특허정보검색서비스(KIPRIS)에서 확인</a></p>
          </div>
        </li>
        <li>
          <a class="s9bni-doc" href="{{A}}profile-patent-10-1880435.webp" target="_blank" rel="noopener" data-s9bni-view data-s9bni-w="600">
            <span class="s9bni-doc-thumb"><img src="{{A}}profile-patent-10-1880435-thumb.jpg" alt="" width="220" height="311" loading="lazy"></span>
            <span class="s9bni-doc-txt">
              <span class="s9bni-doc-no">특허 제<span class="s9bni-num">10-1880435</span>호</span>
              <strong class="s9bni-doc-t">엔진 흡기구 클리닝용 샌드 블라스터</strong>
              <span class="s9bni-doc-meta"><span class="s9bni-num">2018.07.16</span> 등록 <em class="s9bni-st s9bni-st-off">2024년 권리 소멸</em></span>
            </span>
            <span class="s9bni-doc-go">특허증 보기</span>
          </a>
          <div class="s9bni-doc-more" hidden>
            <dl>
              <div><dt>특허번호</dt><dd>제10-1880435호</dd></div>
              <div><dt>발명의 명칭</dt><dd>엔진 흡기구 클리닝용 샌드 블라스터</dd></div>
              <div><dt>출원일</dt><dd>2017년 5월 26일</dd></div>
              <div><dt>등록일</dt><dd>2018년 7월 16일</dd></div>
              <div><dt>특허권자</dt><dd>배선구</dd></div>
              <div><dt>권리 상태</dt><dd>2024년 7월 17일 권리 소멸 (2026년 12월 16일 확인)</dd></div>
            </dl>
            <p>액자에 든 특허증을 촬영해 보정한 이미지입니다. 생년월일은 가렸습니다. 유리에 빛이 비친 자리는 글자가 일부 지워져 있습니다.</p>
            <p><a href="https://doi.org/10.8080/1020170065104" target="_blank" rel="noopener">특허정보검색서비스(KIPRIS)에서 확인</a></p>
          </div>
        </li>
      </ul>
      <p class="s9bni-fine">권리 상태는 2026년 12월 16일 특허정보검색서비스(KIPRIS) 조회 기준입니다.</p>

      <h3 class="s9bni-sub">벤처기업 확인</h3>
      <ul class="s9bni-docs">
        <li>
          <a class="s9bni-doc" href="{{A}}profile-venture.webp" target="_blank" rel="noopener" data-s9bni-view data-s9bni-w="720">
            <span class="s9bni-doc-thumb"><img src="{{A}}profile-venture-thumb.jpg" alt="" width="220" height="311" loading="lazy"></span>
            <span class="s9bni-doc-txt">
              <span class="s9bni-doc-no">벤처기업확인서</span>
              <strong class="s9bni-doc-t">벤처기업 확인 (혁신성장유형)</strong>
              <span class="s9bni-doc-meta">유효기간 <span class="s9bni-num">2026.07.29 ~ 2029.07.28</span></span>
            </span>
            <span class="s9bni-doc-go">확인서 보기</span>
          </a>
          <div class="s9bni-doc-more" hidden>
            <dl>
              <div><dt>기업명</dt><dd>S9커뮤니케이션즈</dd></div>
              <div><dt>대표자</dt><dd>배선구</dd></div>
              <div><dt>확인유형</dt><dd>혁신성장유형</dd></div>
              <div><dt>유효기간</dt><dd>2026년 7월 29일 ~ 2029년 7월 28일</dd></div>
              <div><dt>발급번호</dt><dd>제20260729030023호</dd></div>
              <div><dt>확인기관</dt><dd>벤처기업확인기관 ((사)벤처기업협회)</dd></div>
            </dl>
            <p>발급받은 확인서 파일을 그대로 옮긴 이미지입니다.</p>
          </div>
        </li>
      </ul>

      <h3 class="s9bni-sub">등록민간자격</h3>
      <div class="s9bni-qual">
        <span class="s9bni-qual-gem" aria-hidden="true"><svg viewBox="0 0 882 810"><use href="#s9bni-s9-icon"/></svg></span>
        <p class="s9bni-qual-kind">직접 만들어 등록한 자격</p>
        <p class="s9bni-qual-name"><span>XENTRY, ISTA, ODIS</span> 진단기 활용전문가</p>
        <dl class="s9bni-qual-data">
          <div><dt>주무부처</dt><dd>국토교통부</dd></div>
          <div><dt>등록번호</dt><dd class="s9bni-num">2025-001426</dd></div>
          <div><dt>등급</dt><dd>단일등급</dd></div>
        </dl>
        <p>벤츠의 XENTRY, BMW의 ISTA, 폭스바겐·아우디의 ODIS는 제조사 정비망에서 쓰는 진단 프로그램입니다. 이 세 가지를 현장에서 다루는 능력을 검정하는 자격을 만들어 2025년에 등록했습니다.</p>
        <p class="s9bni-fine">자격기본법에 따라 등록한 민간자격이며, 국가공인 자격은 아닙니다. 등록 내용은 <a href="https://www.pqi.or.kr" target="_blank" rel="noopener">민간자격정보서비스(pqi.or.kr)</a>에서 등록번호로 확인할 수 있습니다.</p>
      </div>
    </section>

    <div class="s9bni-qs">
    <nav class="s9bni-qnav" aria-label="질문 바로가기">
      <div class="s9bni-qnav-in">
        <a href="#s9bni-q1" data-s9bni-spy><b>Q1</b>제품·서비스</a>
        <a href="#s9bni-q2" data-s9bni-spy><b>Q2</b>목표시장</a>
        <a href="#s9bni-q3" data-s9bni-spy><b>Q3</b>받는 소개</a>
        <a href="#s9bni-q4" data-s9bni-spy><b>Q4</b>드리는 연결</a>
        <a href="#s9bni-q5" data-s9bni-spy><b>Q5</b>쓰는 서비스</a>
        <a href="#s9bni-q6" data-s9bni-spy><b>Q6</b>초대 대본</a>
        <a href="#s9bni-contact" data-s9bni-spy>연락처</a>
      </div>
    </nav>

    <!-- Q1 -->
    <section class="s9bni-seg s9bni-q" id="s9bni-q1" data-s9bni-sec aria-labelledby="s9bni-q1-t">
      <div class="s9bni-head">
        <span class="s9bni-q-mk" aria-hidden="true">Q1</span>
        <h2 id="s9bni-q1-t">제공하는 제품과 서비스</h2>
      </div>
      <p class="s9bni-lead">보증이 끝난 수입차를 전문으로 수리하고 관리하며, 현장에서 쌓은 정비 기술을 가르치는 일을 합니다.</p>

      <dl class="s9bni-rows">
        <div>
          <dt>S9모터스<span>수입차 진단과 수리</span></dt>
          <dd>유럽 수입차와 전기차, 클래식카의 고장 원인을 찾고 수리합니다. 필요한 부품은 해외 조달까지 함께 검토합니다.<br><a href="http://s9motors.co.kr" target="_blank" rel="noopener">s9motors.co.kr</a></dd>
        </div>
        <div>
          <dt>S9정비연구소<span>정비 기술 교육</span></dt>
          <dd>전용 진단기 활용부터 실제 고장 사례까지, 정비사가 현장에서 바로 쓸 수 있는 기술을 가르칩니다.<br><a href="https://s9a.co.kr" target="_blank" rel="noopener">s9a.co.kr</a></dd>
        </div>
        <div>
          <dt>S9 Working Manager<span>정비소 예약·작업 관리</span></dt>
          <dd>정비소를 운영하며 직접 만든 예약·작업 관리 시스템입니다. 전화가 오면 고객 정보를 보여 주고, 예약과 작업 내역을 PC와 휴대폰에서 관리합니다. 특허 제10-2116433호로 등록된 시스템입니다.<br><a href="http://s9wm.com" target="_blank" rel="noopener">s9wm.com</a></dd>
        </div>
        <div>
          <dt>장비·프로그램 개발<span>현장의 필요를 직접</span></dt>
          <dd>정비하며 필요했던 장비와 프로그램을 직접 만들었습니다. 그 과정에서 특허 세 건을 등록했습니다.</dd>
        </div>
      </dl>

      <h3>현장에서 있었던 일</h3>
      <div class="s9bni-notes">
        <div class="s9bni-note">
          <strong>수리가 멈춰 있던 2025년식 포르쉐 타이칸</strong>
          <p>보증수리를 받지 못해 다른 정비공장에서 수리가 멈춰 있던 차였습니다. 필요한 부품을 직접 수입해 고쳤습니다.</p>
        </div>
        <div class="s9bni-note">
          <strong>매일 아침 10분, 정비나침반</strong>
          <p>실제 정비 사례로 스스로 공부하는 교육을 이어가고 있습니다. 스스로 공부할 수 있는 플랫폼을 만들어 줘서 고맙다는 말씀을 들었습니다.</p>
        </div>
      </div>

      <h3>영상으로 보는 정비</h3>
      <!-- 사진을 바꾸려면 아래 img 의 src 를 새 이미지 주소(또는 data: 주소)로 바꾸세요. 가로:세로 비율은 16:9 (960×540) 입니다. -->
      <a class="s9bni-video" href="https://www.youtube.com/watch?v=vMPYpIo5xPc" target="_blank" rel="noopener">
        <span class="s9bni-video-img">
          <img src="https://i.ytimg.com/vi/vMPYpIo5xPc/maxresdefault.jpg" loading="lazy" width="960" height="540" alt="정비소 리프트에 올린 노란색 벤츠 G바겐 컨버터블과 뒷바퀴 쪽에서 작업하는 정비사. 영상 썸네일 자막: 21년 된 희귀차를 직수입하면 생기는 일">
          <span class="s9bni-play" aria-hidden="true"></span>
        </span>
        <span class="s9bni-video-txt">
          <span class="s9bni-video-t">2003년식 벤츠 G바겐 컨버터블 AMG 살리기, 장기 프로젝트 1부</span>
          <span class="s9bni-video-s">S9모터스 유튜브에서 영상 보기</span>
        </span>
      </a>
      <p class="s9bni-fine">유튜브 S9MOTORS 채널에 영상 1,000여 편을 올렸고, 구독자는 2만 1천여 명입니다(2026년 12월 기준).</p>
    </section>

    <!-- Q2 -->
    <section class="s9bni-seg s9bni-q" id="s9bni-q2" data-s9bni-sec aria-labelledby="s9bni-q2-t">
      <div class="s9bni-head">
        <span class="s9bni-q-mk" aria-hidden="true">Q2</span>
        <h2 id="s9bni-q2-t">목표시장, 만나고 싶은 고객</h2>
      </div>
      <p class="s9bni-lead">목표 고객은 보증이 끝난 수입차의 전문적인 수리와 관리를 원하는 분들입니다.</p>

      <h3>이런 말이 들리면 저를 떠올려 주세요</h3>
      <ul class="s9bni-signals">
        <li>
          <p class="s9bni-sig-q">“보증이 끝났는데, 어디에 맡겨야 할지 모르겠어요.”</p>
          <p class="s9bni-sig-a">차량 상태를 확인하고 필요한 점검과 수리를 상담합니다.</p>
        </li>
        <li>
          <p class="s9bni-sig-q">“다른 곳에서 수리를 진행하기 어렵다고 하네요.”</p>
          <p class="s9bni-sig-a">차량 정보와 증상을 바탕으로 진단과 부품 조달 방법을 검토합니다.</p>
        </li>
        <li>
          <p class="s9bni-sig-q">“직원들에게 수입차 진단을 제대로 가르치고 싶어요.”</p>
          <p class="s9bni-sig-a">정비소와 수강생에게 필요한 실무 교육을 함께 이야기합니다.</p>
        </li>
      </ul>

      <h3>만나고 싶은 분</h3>
      <dl class="s9bni-rows">
        <div>
          <dt>수입차 차주</dt>
          <dd>제조사 보증이 끝났거나 보증수리를 받기 어려운 유럽 수입차 소유주입니다. BMW·벤츠·아우디·포르쉐 등을 타면서, 차를 계속 믿고 맡길 정비소를 찾는 분들입니다.</dd>
        </div>
        <div>
          <dt>수입차 판매업체</dt>
          <dd>수입차 판매업체와 중고차 매매업체 가운데, 구매 전 점검과 판매 후 정비를 함께할 파트너가 필요한 대표님입니다.</dd>
        </div>
        <div>
          <dt>정비 교육이 필요한 분</dt>
          <dd>직원의 정비 실력을 키우고 싶은 정비소 대표님, 수입차 진단을 배우려는 정비사, 자동차 분야 실무교육을 준비하는 기업·교육기관 담당자입니다.</dd>
        </div>
      </dl>

      <h3>S9 Motors가 가려는 곳</h3>
      <div class="s9bni-vision">
        <p>S9 Motors를 기술력과 전문성을 갖춘 사람들이 모인 브랜드로 키우고 싶습니다.</p>
        <p>구성원들이 S9 Motors에서 일한다는 자부심을 갖게 하고 싶습니다.</p>
      </div>
    </section>

    <!-- Q3 -->
    <section class="s9bni-seg s9bni-q" id="s9bni-q3" data-s9bni-sec aria-labelledby="s9bni-q3-t">
      <div class="s9bni-head">
        <span class="s9bni-q-mk" aria-hidden="true">Q3</span>
        <h2 id="s9bni-q3-t">저에게 비즈니스를 보내 주시는 분들</h2>
      </div>
      <p class="s9bni-lead">주로 저희에게 수입차 수리를 맡겨 주시는 고객분들입니다.</p>
      <p class="s9bni-text">다양한 고객분들이 계셔서 특정인의 이름을 일일이 나열하기는 어렵습니다. 실제 소개해 주시는 분들은 원투원에서 함께 확인해 정리하겠습니다.</p>

      <h3>원투원에서 함께 살펴보고 싶은 소개 경로</h3>
      <ul class="s9bni-gems">
        <li><b>기존 고객의 지인</b></li>
        <li><b>수입차 판매업 관계자</b></li>
        <li><b>판금·도장 전문업체</b></li>
        <li><b>자동차보험 관계자</b></li>
      </ul>
      <p class="s9bni-text">이분들의 고객 가운데 차량 진단이나 정비가 필요한 분과 닿을 접점을 찾고 싶습니다. 교육 쪽에서는 정비소 대표님과 정비사, 자동차 관련 교육 담당자와의 관계도 함께 살펴보겠습니다.</p>
    </section>

    <!-- Q4 -->
    <section class="s9bni-seg s9bni-q" id="s9bni-q4" data-s9bni-sec aria-labelledby="s9bni-q4-t">
      <div class="s9bni-head">
        <span class="s9bni-q-mk" aria-hidden="true">Q4</span>
        <h2 id="s9bni-q4-t">제가 비즈니스를 보내 드리는 분들</h2>
      </div>
      <p class="s9bni-lead">제가 실제로 비즈니스를 연결할 수 있는 분들을 원투원에서 함께 살펴보고 정리해 보겠습니다.</p>
      <p class="s9bni-text">이 부분도 관계된 고객분들이 다양해 특정인의 이름으로 나열하기는 어렵습니다.</p>

      <h3>제 사업에서 일이 생기는 분야</h3>
      <dl class="s9bni-rows">
        <div>
          <dt>정비 현장</dt>
          <dd>차량에 맞는 부품을 공급하는 업체, 정비·진단장비 업체, 해외 부품 조달을 도와줄 파트너</dd>
        </div>
        <div>
          <dt>사업 운영</dt>
          <dd>웹사이트와 프로그램 개발·유지보수, 촬영과 영상 편집, 교육 콘텐츠 제작</dd>
        </div>
        <div>
          <dt>교육에 참여하는 정비소</dt>
          <dd>직원 관리와 수익 관리를 도울 경영 컨설팅, 세무·노무 전문가</dd>
        </div>
      </dl>
    </section>

    <!-- Q5 -->
    <section class="s9bni-seg s9bni-q" id="s9bni-q5" data-s9bni-sec aria-labelledby="s9bni-q5-t">
      <div class="s9bni-head">
        <span class="s9bni-q-mk" aria-hidden="true">Q5</span>
        <h2 id="s9bni-q5-t">공장과 사무실에서 쓰는 제품과 서비스</h2>
      </div>
      <dl class="s9bni-rows">
        <div>
          <dt>정비공장</dt>
          <dd>Xentry·ISTA·ODIS 같은 진단 프로그램과 진단장비, 정비공구, 차량 부품</dd>
        </div>
        <div>
          <dt>사무실</dt>
          <dd>고객 관리·예약 프로그램, 웹사이트, TeamViewer 같은 원격지원 서비스</dd>
        </div>
        <div>
          <dt>교육사업</dt>
          <dd>촬영·녹음 장비, 영상 편집 프로그램, 교안 제작 도구, 온라인 교육 플랫폼</dd>
        </div>
      </dl>
    </section>

    <!-- Q6 -->
    <section class="s9bni-seg s9bni-q" id="s9bni-q6" data-s9bni-sec aria-labelledby="s9bni-q6-t">
      <div class="s9bni-head">
        <span class="s9bni-q-mk" aria-hidden="true">Q6</span>
        <h2 id="s9bni-q6-t">협업 파트너 초대 대본</h2>
      </div>
      <p class="s9bni-lead">협업 파트너를 초대하는 말은 원투원 미팅에서 함께 작성하고 연습하겠습니다.</p>

      <figure class="s9bni-script">
        <figcaption>함께 다듬을 초안</figcaption>
        <blockquote>
          <p>“대표님, 저는 자동차를 정비하고 그 기술을 가르치는 S9커뮤니케이션즈 배선구입니다. 제가 활동하는 BNI에서는 여러 업종의 대표님들이 서로의 사업을 이해하고 협업할 기회를 찾고 있습니다.</p>
          <p>대표님과도 고객에게 함께 도움을 드릴 수 있는 부분을 이야기해 보고 싶어 연락드렸습니다. 비지터로 참석하셔서 사업을 소개하고 저희 멤버들과 이야기를 나눠 보시면 어떨까요?”</p>
        </blockquote>
        <button type="button" class="s9bni-btn" data-s9bni-copy="script">대본 복사</button>
      </figure>
    </section>

    </div>

    <!-- 마무리·연락처 -->
    <section id="s9bni-contact" data-s9bni-sec aria-labelledby="s9bni-contact-t">
      <div class="s9bni-seg s9bni-end-lead" aria-hidden="true"></div>
      <div class="s9bni-panel">
        <span class="s9bni-panel-gem" aria-hidden="true"><svg viewBox="0 0 882 810"><use href="#s9bni-s9-icon"/></svg></span>
        <h2 id="s9bni-contact-t">차 때문에 곤란하실 때, 의사나 변호사를 찾듯 저를 떠올려 주십시오.</h2>
        <p class="s9bni-panel-sign">S9커뮤니케이션즈 대표 배선구</p>
        <dl class="s9bni-contact">
          <div><dt>전화</dt><dd><a class="s9bni-num" href="tel:+821041466461">010-4146-6461</a></dd></div>
          <div><dt>이메일</dt><dd><a href="mailto:bae6461@naver.com">bae6461@naver.com</a></dd></div>
          <div><dt>찾아오시는 곳</dt><dd>경기도 광명시 두길로 10 S9모터스<br><a href="https://map.naver.com/p/search/S9%EB%AA%A8%ED%84%B0%EC%8A%A4%20%EA%B4%91%EB%AA%85" target="_blank" rel="noopener">네이버 지도에서 보기</a></dd></div>
          <div><dt>S9모터스 홈페이지</dt><dd><a href="http://s9motors.co.kr" target="_blank" rel="noopener">s9motors.co.kr</a></dd></div>
          <div><dt>S9정비연구소</dt><dd><a href="https://s9a.co.kr" target="_blank" rel="noopener">s9a.co.kr</a></dd></div>
          <div><dt>S9 Working Manager</dt><dd><a href="http://s9wm.com" target="_blank" rel="noopener">s9wm.com</a><small>정비소 예약·작업 관리 시스템</small></dd></div>
          <div><dt>유튜브</dt><dd><a href="https://www.youtube.com/@s9motors" target="_blank" rel="noopener">S9MOTORS 에스나인모터스</a><br><a href="https://www.youtube.com/@s9lab_s9a" target="_blank" rel="noopener">S9 정비나침반</a></dd></div>
        </dl>
        <div class="s9bni-cta">
          <a class="s9bni-btn s9bni-btn-inv" data-s9bni-vcard href="{{VCARD}}" download="배선구_S9모터스.vcf">연락처 저장</a>
          <button type="button" class="s9bni-btn s9bni-btn-ghost" data-s9bni-share hidden>프로필 공유</button>
        </div>
      </div>
    </section>

  </div>

  <aside class="s9bni-rail" aria-label="연락처와 목차">
    <div class="s9bni-card">
      <div class="s9bni-card-gem" aria-hidden="true"><svg viewBox="0 0 882 810"><use href="#s9bni-s9-icon"/></svg></div>
      <p class="s9bni-card-name">배선구</p>
      <p class="s9bni-card-role">S9커뮤니케이션즈 대표</p>
      <a class="s9bni-card-tel s9bni-num" href="tel:+821041466461">010-4146-6461</a>
      <a class="s9bni-btn s9bni-btn-fill" data-s9bni-vcard href="{{VCARD}}" download="배선구_S9모터스.vcf">연락처 저장</a>
      <button type="button" class="s9bni-btn" data-s9bni-copy="tel">전화번호 복사</button>
    </div>
    <nav class="s9bni-toc" aria-label="목차">
      <a href="#s9bni-about" data-s9bni-spy><b></b>소개</a>
      <a href="#s9bni-greet" data-s9bni-spy><b></b>인사말</a>
      <a href="#s9bni-certs" data-s9bni-spy><b></b>특허·인증</a>
      <a href="#s9bni-q1" data-s9bni-spy><b>Q1</b>제품과 서비스</a>
      <a href="#s9bni-q2" data-s9bni-spy><b>Q2</b>목표시장</a>
      <a href="#s9bni-q3" data-s9bni-spy><b>Q3</b>받는 소개</a>
      <a href="#s9bni-q4" data-s9bni-spy><b>Q4</b>드리는 연결</a>
      <a href="#s9bni-q5" data-s9bni-spy><b>Q5</b>쓰는 제품·서비스</a>
      <a href="#s9bni-q6" data-s9bni-spy><b>Q6</b>초대 대본</a>
      <a href="#s9bni-contact" data-s9bni-spy><b></b>연락처</a>
    </nav>
  </aside>

</div>

<div class="s9bni-foot">
  <p>S9커뮤니케이션즈 대표 배선구의 BNI 코어그룹 원투원 프로필입니다.</p>
  <p><a href="#s9bni-top">맨 위로</a></p>
</div>

<dialog class="s9bni-viewer" aria-labelledby="s9bni-viewer-t">
  <div class="s9bni-viewer-bar">
    <p class="s9bni-viewer-t" id="s9bni-viewer-t"></p>
    <button type="button" class="s9bni-viewer-x" data-s9bni-close>닫기</button>
  </div>
  <div class="s9bni-viewer-body" tabindex="-1">
    <figure class="s9bni-viewer-fig"><img alt="" decoding="async"></figure>
    <div class="s9bni-viewer-side">
      <div class="s9bni-viewer-more"></div>
      <p class="s9bni-viewer-open"><a target="_blank" rel="noopener">이미지만 크게 열기</a></p>
    </div>
  </div>
  <div class="s9bni-viewer-nav">
    <button type="button" data-s9bni-prev>이전</button>
    <span class="s9bni-viewer-count s9bni-num" aria-live="polite"></span>
    <button type="button" data-s9bni-next>다음</button>
  </div>
</dialog>
</div>
</div>`;

  var style = document.createElement('style');
  style.setAttribute('data-s9bni-css', '');
  style.textContent = CSS;
  document.head.appendChild(style);
  slot.innerHTML = MARKUP.split('{{A}}').join(ASSETS).split('{{VCARD}}').join('data:text/vcard;charset=utf-8,' + encodeURIComponent(VCARD));

  /* ── 3. 동작 ─────────────────────────────────────────────── */
  var root = document.getElementById('s9bni');
  if (!root || root.getAttribute('data-s9bni-on')) return;
  root.setAttribute('data-s9bni-on', '1');
  var box = root.querySelector('.s9bni-in') || root;
  function $(s) { return root.querySelector(s); }
  function $$(s) { return Array.prototype.slice.call(root.querySelectorAll(s)); }
  var calm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* 알림: 화면 맨 아래에 뜨도록 body 에 붙인다 */
  var toast = document.createElement('div');
  toast.id = 's9bni-toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  (document.body || document.documentElement).appendChild(toast);
  var toastTimer;
  function say(msg) {
    toast.textContent = msg;
    toast.classList.add('s9bni-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('s9bni-on'); }, 2800);
  }

  /* 복사 */
  var TEXT = {
    intro: [
      "유능한 사람 곁에는 '사' 자로 끝나는 사람 셋이 꼭 있어야 한다고 합니다. 누구인지 아십니까?",
      "의사, 변호사, 그리고 정비사입니다. 그중에 저는 정비사입니다.",
      "",
      "안녕하세요. 광명에서 수입차 정비소 S9모터스를 운영하는 배선구입니다.",
      "",
      "저희 로고는 다이아몬드 모양입니다. S9을 만나면 다이아몬드 같은 가치를 만들어 드리겠다는 뜻입니다.",
      "",
      "S9은 제 이름 '선구'입니다. S는 '선', 9는 '구'입니다. 이름처럼, 정비소를 운영하는 데 그치지 않고 자동차 정비 시장의 선구자 역할을 하기 위해 노력하고 있습니다.",
      "",
      "차 때문에 곤란하실 때, 의사나 변호사를 찾듯 저를 떠올려 주십시오. 감사합니다."
    ].join('\n'),
    script: [
      "대표님, 저는 자동차를 정비하고 그 기술을 가르치는 S9커뮤니케이션즈 배선구입니다. 제가 활동하는 BNI에서는 여러 업종의 대표님들이 서로의 사업을 이해하고 협업할 기회를 찾고 있습니다.",
      "",
      "대표님과도 고객에게 함께 도움을 드릴 수 있는 부분을 이야기해 보고 싶어 연락드렸습니다. 비지터로 참석하셔서 사업을 소개하고 저희 멤버들과 이야기를 나눠 보시면 어떨까요?"
    ].join('\n'),
    tel: "010-4146-6461"
  };
  var COPIED = {
    intro: '자기소개를 복사했습니다',
    script: '대본을 복사했습니다',
    tel: '전화번호를 복사했습니다'
  };
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;left:0;top:0;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    return ok;
  }
  function copy(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }
  $$('[data-s9bni-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-s9bni-copy');
      copy(TEXT[key]).then(function (ok) {
        say(ok ? COPIED[key] : '복사하지 못했습니다. 글을 길게 눌러 직접 복사해 주세요.');
      });
    });
  });

  /* 연락처 저장 (vCard) */
  $$('[data-s9bni-vcard]').forEach(function (a) {
    var fallback = a.getAttribute('href');
    a.addEventListener('click', function () {
      try {
        var url = URL.createObjectURL(new Blob([VCARD], { type: 'text/vcard;charset=utf-8' }));
        a.setAttribute('href', url);
        setTimeout(function () { a.setAttribute('href', fallback); URL.revokeObjectURL(url); }, 2000);
      } catch (e) { /* 기본 링크(data:)로 내려받는다 */ }
    });
  });

  /* 프로필 공유: 웹에 올라가 있을 때만 보인다 */
  var shareBtn = $('[data-s9bni-share]');
  if (shareBtn && /^https?:$/.test(location.protocol)) {
    var canShare = typeof navigator.share === 'function';
    shareBtn.textContent = canShare ? '프로필 공유' : '프로필 링크 복사';
    shareBtn.hidden = false;
    shareBtn.addEventListener('click', function () {
      if (canShare) {
        navigator.share({ title: document.title, text: '배선구 대표(S9모터스)의 BNI 원투원 프로필', url: location.href }).catch(function () {});
      } else {
        copy(location.href).then(function (ok) { say(ok ? '프로필 링크를 복사했습니다' : '링크를 복사하지 못했습니다'); });
      }
    });
  }

  /* 증서 보기: 목록의 줄을 누르면 창을 띄워 크게 보여 준다.
     창을 띄울 수 없는 옛 브라우저에서는 링크 그대로 새 탭에 이미지가 열린다. */
  var viewer = $('.s9bni-viewer');
  var docs = $$('a[data-s9bni-view]');
  if (viewer && typeof viewer.showModal === 'function' && docs.length) {
    var vTitle = viewer.querySelector('.s9bni-viewer-t');
    var vImg = viewer.querySelector('.s9bni-viewer-fig img');
    var vMore = viewer.querySelector('.s9bni-viewer-more');
    var vOpen = viewer.querySelector('.s9bni-viewer-open a');
    var vCount = viewer.querySelector('.s9bni-viewer-count');
    var vBody = viewer.querySelector('.s9bni-viewer-body');
    var at = 0;
    var showDoc = function (i) {
      at = (i + docs.length) % docs.length;
      var a = docs[at];
      var no = a.querySelector('.s9bni-doc-no'), name = a.querySelector('.s9bni-doc-t');
      var label = no ? no.textContent.replace(/\s+/g, ' ').trim() : '';
      var more = a.parentNode.querySelector('.s9bni-doc-more');
      vTitle.textContent = label;
      vImg.removeAttribute('src');                       /* 앞의 이미지가 잠깐 남아 보이지 않게 */
      vImg.style.setProperty('--s9bni-vw', (a.getAttribute('data-s9bni-w') || '720') + 'px');
      vImg.setAttribute('alt', label + (name ? ' · ' + name.textContent.trim() : ''));
      vImg.setAttribute('src', a.getAttribute('href'));
      vMore.innerHTML = more ? more.innerHTML : '';
      vOpen.setAttribute('href', a.getAttribute('href'));
      vCount.textContent = (at + 1) + ' / ' + docs.length;
      vBody.scrollTop = 0;
    };
    docs.forEach(function (a, i) {
      a.addEventListener('click', function (e) {
        if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;   /* 새 탭으로 열려는 클릭은 그대로 둔다 */
        e.preventDefault();
        showDoc(i);
        if (!viewer.open) viewer.showModal();
      });
    });
    viewer.addEventListener('click', function (e) {
      var t = e.target;
      if (t === viewer) { viewer.close(); return; }      /* 창 바깥의 어두운 부분 */
      if (!t.closest) return;
      if (t.closest('[data-s9bni-close]')) viewer.close();
      else if (t.closest('[data-s9bni-prev]')) showDoc(at - 1);
      else if (t.closest('[data-s9bni-next]')) showDoc(at + 1);
    });
    viewer.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') showDoc(at - 1);
      else if (e.key === 'ArrowRight') showDoc(at + 1);
    });
    viewer.addEventListener('close', function () {
      vImg.removeAttribute('src');
      try { docs[at].focus({ preventScroll: true }); } catch (err) {}
    });
  }

  /* 바깥 페이지에 맞추기 ① 좌우 여백: 바깥 페이지가 이미 여백을 주고 있으면 안쪽 여백을 줄인다 */
  function fitPad() {
    try {
      var r = root.getBoundingClientRect();
      var vw = document.documentElement.clientWidth;
      var gap = Math.max(0, Math.min(r.left, vw - r.right));
      if (gap >= 4) box.style.setProperty('--s9bni-pad', Math.max(8, 16 - Math.round(gap)) + 'px');
      else box.style.removeProperty('--s9bni-pad');
    } catch (e) {}
  }

  /* 바깥 페이지에 맞추기 ② 화면 위에 고정된 헤더(여러 줄일 수 있다)가 있으면 그 높이만큼 고정 메뉴를 내린다 */
  var hostTop = 0;
  function fixedBottomAt(x, y, vw, vh) {
    var els = document.elementsFromPoint(x, y);
    for (var i = 0; i < els.length; i++) {
      var node = els[i];
      if (root.contains(node) || node === toast) continue;
      while (node && node !== document.body && node !== document.documentElement) {
        var pos = window.getComputedStyle(node).position;
        if (pos === 'fixed' || pos === 'sticky') {
          var b = node.getBoundingClientRect();
          if (b.top <= y && b.bottom > y && b.width >= vw * 0.5 && b.height < vh * 0.4) return Math.round(b.bottom);
          break;
        }
        node = node.parentElement;
      }
    }
    return 0;
  }
  function measureHostTop() {
    var top = 0;
    try {
      if (!document.elementsFromPoint) return 0;
      var vw = document.documentElement.clientWidth, vh = window.innerHeight;
      for (var n = 0; n < 4; n++) {
        var bottom = fixedBottomAt(Math.round(vw / 2), top + 1, vw, vh);
        if (!bottom || bottom <= top || bottom > vh * 0.45) break;
        top = bottom;
      }
    } catch (e) {}
    return top;
  }

  /* 지금 읽는 구역 표시 */
  var secs = $$('[data-s9bni-sec]');
  var links = $$('a[data-s9bni-spy]');
  var strip = $('.s9bni-qnav-in');
  var current = null, ticking = false;
  function tick() {
    ticking = false;
    var top = measureHostTop();
    if (top !== hostTop) {
      hostTop = top;
      if (top) box.style.setProperty('--s9bni-top', top + 'px'); else box.style.removeProperty('--s9bni-top');
    }
    var line = hostTop + (window.innerHeight - hostTop) * 0.4, now = null;
    for (var i = 0; i < secs.length; i++) {
      if (secs[i].getBoundingClientRect().top <= line) now = secs[i];
    }
    if (now === current) return;
    current = now;
    var hash = now ? '#' + now.id : '';
    secs.forEach(function (s) { s.classList.toggle('s9bni-on', s === now); });
    links.forEach(function (a) {
      var on = a.getAttribute('href') === hash;
      a.classList.toggle('s9bni-on', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
    var chip = strip && strip.querySelector('a.s9bni-on');
    if (chip && strip.scrollWidth > strip.clientWidth) {
      var left = chip.offsetLeft - (strip.clientWidth - chip.offsetWidth) / 2;
      if (strip.scrollTo) strip.scrollTo({ left: left, behavior: calm ? 'auto' : 'smooth' }); else strip.scrollLeft = left;
    }
  }
  function onScroll() { if (!ticking) { ticking = true; window.requestAnimationFrame(tick); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { fitPad(); onScroll(); });
  window.addEventListener('load', function () { fitPad(); onScroll(); });
  fitPad();
  tick();

  /* 위젯 안의 바로가기: 주소(#)를 바꾸지 않고 그 자리로 옮긴다 */
  root.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="#s9bni-"]') : null;
    if (!a || !root.contains(a)) return;
    var target = document.getElementById(a.getAttribute('href').slice(1));
    if (!target) return;
    e.preventDefault();
    e.stopPropagation();
    target.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    try { target.focus({ preventScroll: true }); } catch (err) {}
  });
})();

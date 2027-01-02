# s9aauto/s9a — S9 사이트(s9a.co.kr) 운영 페이지 (아임웹 jsDelivr 로더용)

아임웹 코드 위젯에는 **로더 몇 줄**만 두고, 실제 화면·동작(CSS·JS)은 이 저장소의 `pages/` 파일이 jsDelivr로 서빙됩니다.
파일을 고쳐 push 한 뒤 퍼지 주소를 한 번 열면 사이트에 반영됩니다 (아임웹은 손대지 않음).

> 공개 저장소입니다. 비밀번호·API 키·토큰·고객 정보는 절대 넣지 마세요.
> 페이지 접근 제한은 아임웹 회원 등급(페이지 접근 권한)으로 처리합니다.

| 파일 | 아임웹 페이지 | 내용 | 설정 줄(키) |
|---|---|---|---|
| `pages/branch.js` · `branch.css` | 지점 전용 페이지 | 근태 · 가격표 · 운영 · 경영 보고 링크 모음 | 없음 |
| `pages/branch-contrib.js` | 지점 전용 페이지 `?view=contrib` | 회원 기여 현황 (운영진 전용 · 바꿀 수 있는 것은 XIO 수료 켜기·끄기뿐) — S9지점·회원 계정별 작업일지·작업시간 제안·제원정보·정비사례·방문·XIO 이수. `branch.js` 가 같은 커밋에서 부름 | 없음 (로그인에 쓰는 공개 키는 `branch.js` 가 넘겨줌) |
| `pages/profile.js` · `profile.app.js` | `/121` | 배선구 대표 소개 페이지 (BNI 원투원 프로필 · 인사말 · 특허·인증) | 없음 |
| `pages/cfo.js` | `/s9_cfo` | CFO 보고 업로드 (지점 담당자용) | `cfoUploadKey` |
| `pages/cfo_daily.js` | `/s9_cfo_daily` | 일일결산 입력 (지점 직원용) | `cfoUploadKey` |
| `pages/cfo_admin.js` | `/s9_cfo_admin` | CFO 관리자 (대표용) | `cfoAdminKey` |
| `pages/worklog.js` | `/worklog` | 작업일지 기록 (직원용) — 2027-01-01 부터 「S9 계정 이메일」 칸: 적어 두면 그 이름·번호의 기록이 S9지점 계정의 기여로 함께 집계(서버 함수 `member-profile` 의 `worklog_link`) | 없음 |
| `pages/work_admin.js` | `/work_admin` | 작업일지 검토 (관리자) | `workAdminKey` |
| `pages/worklog_admin.js` | `/worklog_admin` | 작업시간 변경요청 승인 (관리자) | `laborAdminKey` |
| `pages/pit_stop.js` · `pit_stop.app.js` | `/pit_stop` | 피트스톱 연차 신청 (직원용) — 내 연차 · 전체 일정(전 직원 휴무 달력) 탭. `pit_stop.js` 는 로더, 고칠 때는 `pit_stop.app.js` | 없음 |
| `pages/pit_stop_admin.js` | `/pit_stop_admin` | 피트스톱 연차 관리자 | `pitstopAdminPw` |
| `pages/diag/powertrain.js` · `chassis.js` · `body.js` · `electrical.js` | 증상·고장코드 4분야 다이어그램 | 파워트레인·섀시·차체·전기 진단 다이어그램 (원본 OneDrive 008 디자인, 07-03~08-30판) | 없음 |
| `pages/diag/back_<분야>.js` | 각 분야 게시판 상단 | 다이어그램으로 돌아가기 버튼 | 없음 |
| `pages/diag_start.js` · `diag_start.app.js` | `/diag_start` | 정비 진단실 — 차량진단 · 고장사례 검색 · 사례 수정 · 보고서 (v17 · 2027-01-03: S9 로그인 · 역할별 화면 · 회원이 올린 사례 검수). `diag_start.js` 는 로더, 고칠 때는 `diag_start.app.js` | `diagAdminPw` |
| `pages/diag_data_backup.js` · `diag_data_backup.app.js` | `/diag_data_backup` | 지난 정비사례 이관 · 직접 등록 (PPT·PDF·이미지 → AI 추출 → 저장, 자동 일괄 · 보완 모드 · v2 2027-01-03: S9 로그인 · 이용권 회원에게는 「정비사례 올리기」). `diag_data_backup.js` 는 로더, 고칠 때는 `diag_data_backup.app.js` | 없음 |
| `pages/cases.js` · `cases.app.js` | `/cases` | 고장코드별 정비사례 게시판 — 게시글 아래 "회원 전용 전체 내용" 칸 (서버 함수 `case-view` 가 회원·열람권을 확인한 뒤에만 유료 내용을 줌). `cases.js` 는 로더, 고칠 때는 `cases.app.js` | 없음 |
| `pages/side.js` · `side.app.js` | 증상별 게시판 좌측 칸 (2027-01-01 엔진냉각 `/1_1_01_001` 부터) | 내 기여 카드 — 로그인한 S9 계정의 프로필(표시 이름·업체명·이메일·뺏지) · 수강 과정(XIO 과정 기한·강의실 입장, 2027-01-02) · 이용권(무제한 / 열람권 남은 건수와 결제 단추) · 작업일지·작업시간 제안·제원정보 업로드·정비사례 요약, 운영진에게는 검수 대기와 「회원 기여 현황 열기」 (서버 함수 `member-profile` 의 `my_card` · `my_card_save`). PC 화면 전용. `side.js` 는 로더, 고칠 때는 `side.app.js` | 없음 (로그인에 쓰는 공개 키는 `side.js` 에 — `branch.js` 와 같은 값) |
| `pages/work_manual.js` · `work_manual.app.js` | `/work_manual` | 작업 매뉴얼 작성 v10.7 (구독자용 — 사진·PPTX·PDF → AI 읽기 → 적용 범위 → 접수·보완). 2027-01-02 부터 소개 글 아래 「S9 로그인 · 제원정보 업로드 기여」 줄: S9 회원으로 로그인한 채 접수하면 그 계정의 기여로 적힘(서버 함수 `manual-submit` v5.5). `work_manual.js` 는 로더, 고칠 때는 `work_manual.app.js` | `memberToken` |
| `pages/upload.js` · `upload.app.js` | `/s9upload` | 자료 올리기 (2027-01-02) — 정비사례 · 정비 매뉴얼 · 작업시간을 한곳에서 골라 지금 있는 올리는 화면(`/diag_data_backup` · `/work_manual` · `/worklog`)으로 잇는 페이지. S9 회원으로 로그인한 이용권 회원과 S9지점에게 열리고 내가 올린 건수를 보여 줌(서버 함수 `member-profile` 의 `my_card`). `upload.js` 는 로더, 고칠 때는 `upload.app.js` | 없음 (공개 키는 `upload.js` 가 넘겨줌) |
| `pages/manual_admin.js` · `manual_admin.app.js` | `/manual_admin` | 작업 매뉴얼 승인 v6.3 (관리자 — 직접 수정·저장·승인·보완 요청·거절). `manual_admin.js` 는 로더, 고칠 때는 `manual_admin.app.js` | `laborAdminKey` · `memberToken` |
| `pages/edu/s9edu.js` | `/s9edu` | 에스나인 전문가 과정 소개 (원본 `src/edu/s9edu.html`) | 없음 |
| `pages/xio/members.js` | `/xio_members` | XIO 자격증 이수자 확인 — 지도·목록 (원본 `src/xio/members.html`, Supabase `xio_members` 공개 읽기) | 없음 |
| `pages/xio/bmw.js` · `benz.js` · `vag.js` (+ `.app.js`) | `/xio_bmw` · `/xio_benz` · `/xio_vag` | XIO 전용진단기 과정 강의실 — 화면만 여기 있고 강의 자료는 서버 함수 `xio-course` 가 권한을 확인한 뒤에만 줌. BMW 는 2027-01-02 부터 S9 회원 로그인(좌측 카드) + 수강권으로 열림(아래 「XIO 전용 진단기 온라인 과정」). `.js` 는 로더, 만들 때는 `tools/build_xio.py` · `tools/rewrap_xio.py` | 없음 (BMW) · 위젯의 `data-token` (벤츠·VAG, 예전 방식) |
| `pages/xio/lab.js` | `/XIO_lab` | XIO 전용진단기 과정 입구 — 브랜드별 수강생 입장·결제 연결 (원본 `src/xio/lab.html`, 주소는 스크립트 맨 위 COURSE·PAY) | 없음 |
| `pages/assets/` | | 피트스톱 로고·아이콘·글꼴 (원본의 base64 그림을 파일로 뺌) · 소개 페이지 사진과 증서 이미지(`profile-*`) | |

새 운영 페이지는 `pages/<이름>.js` 로 추가하고 위 표에 한 줄 적습니다.

## 키·비밀번호는 저장소에 넣지 않습니다
관리자 키·페이지 키·비밀번호는 **아임웹 코드 위젯**에만 둡니다(자리 div의 `data-cfg`와 설정 줄 `window.S9_CFG` 두 곳). 각 페이지 JS는 둘 다 읽고, 설정이 늦게 실행돼도 최대 6초 기다린 뒤 원본 스크립트를 실행합니다. 끝내 없으면 화면 위에 빨간 안내를 띄웁니다. Supabase 주소와 공개용 키(`sb_publishable_…`, anon)는 원래 브라우저에 공개되는 값이라 저장소에 둡니다.

```html
<div id="s9-cfo_admin" data-cfg='{"cfoAdminKey":"(값)"}'></div>
<script>window.S9_CFG=Object.assign(window.S9_CFG||{},{"cfoAdminKey":"(값)"});</script>
<script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/cfo_admin.js"></script>
```
- 첫 줄(자리 div)이 꼭 있어야 합니다. 화면이 그 안에 그려지므로 사이트 하단 정보(상호·주소) 위로 올라오지 않습니다. 키가 없는 페이지도 `<div id="s9-이름"></div>`를 둡니다.
- 키를 바꿀 때는 서버(Supabase 함수·DB)와 아임웹 위젯의 두 곳만 바꾸면 되고 저장소는 그대로입니다.

## 운영 페이지 JS 구조
각 `pages/<이름>.js` 는 원본 아임웹 코드를 그대로 담고 있습니다.
1. 맨 위 블록: 스타일(`CSS`)과 화면(`HTML`)을 로더 자리에 넣음 — 원본 `<style>`·마크업 그대로
2. 그 아래 「원본 스크립트」: 원본 `<script>` 그대로, 키 값만 `window.S9_CFG` 에서 읽도록 바꿈

## S9 지점 전용 페이지 — 아임웹 코드 위젯 2줄 (2026-12-28 부터 커밋 고정)
```html
<div id="s9-branch" data-branch=""></div>
<script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@<커밋 해시>/pages/branch.js"></script>
```
- `data-branch="강남점"` 처럼 넣으면 헤더에 지점명 표시, 비우면 "지점 전용 페이지"
- `branch.js` 가 같은 커밋의 `branch.css` 를 자동으로 불러옴
- 링크 추가·수정: `branch.js` 의 `MARKUP` 안 `<ul class="bay">` 의 `<li>` 를 복사해 고침
- 반영: push → 아임웹 `/s9team` 위젯(코드 설정)의 src 커밋 해시를 새 해시로 바꾸고 게시. `@main` + 퍼지 방식은 push 직후 퍼지하면 예전 내용이 다시 저장되는 일이 있어(12-28) 이 페이지는 커밋 고정으로 바꿈. 지금 위젯: `0c2962d32ac53dd0327a7e4efb122be321f99feb`
- "데이터 검수함" 항목 옆 **대기 건수 배지**: 이 브라우저에 검수함(`/s9review`) 직원 로그인이 남아 있을 때만 표시(Edge `review` 의 `count`). 직원이 아니면 아무것도 안 보임

### 회원 기여 현황 (운영진 전용 · 2027-01-01)
- 여는 길: 지점 페이지 「운영」 맨 아래 **회원 기여 현황** → 주소 `/s9team?view=contrib`. 메뉴 대신 그 화면을 보이고, 위쪽 「← 지점 메뉴로」로 돌아갑니다.
- 화면은 같은 커밋의 `pages/branch-contrib.js` 입니다. 위젯의 커밋 해시를 바꾸면 함께 따라옵니다(따로 퍼지할 것 없음).
- 클래스 이름 주의(2027-01-01 밤 수정): 아임웹 공통 모양이 이름 `num`(어떤 태그든 가로·세로 22px · 분홍 배경 · 흰 글씨 · inline-block)과 `btn`(아임웹 단추 모양)에 걸려 있습니다. 표의 숫자 칸에 `num` 을 썼다가 줄마다 일곱 칸이 한곳에 겹쳐 보였고, `s9c-num` 으로 바꿨습니다. 아임웹 페이지에 넣는 화면은 이름 앞에 화면 이름을 붙이고, 올리기 전에 실제 페이지에서 그 이름에 걸린 공통 모양이 없는지 봅니다.
- 로그인은 S9 회원 로그인(검수함과 같은 계정·같은 저장 키 `s9_member_session_v1`). **운영진인지는 서버가 확인**합니다(Supabase 함수 `member-profile` → DB 의 S9지점 명단 `s9_branch` 에서 `ops` 인 계정). 화면 파일에는 키가 없고 권한 판단도 없습니다.
- 보는 화면입니다(바꿀 수 있는 것은 아래 XIO 수료 하나). 회원 이름·이메일이 보이므로 운영진 계정에만 열립니다. 운영진·S9지점 명단을 바꾸는 일은 DB 함수 `s9_profile_branch` (서비스 롤 전용)로 합니다.
- 작업일지(`/worklog`)는 로그인 없이 이름·휴대폰 번호로 쓰는 화면이라, 작업자가 「S9 계정 이메일」을 한 번 적으면 그 이름·번호가 그 S9지점 계정에 이어집니다(본인 확인은 아님 — 권한은 생기지 않고 집계에만 쓰며, 승인된 기록만 기여로 셉니다).
- **XIO 수료 켜기·끄기(2027-01-02)**: 계정을 펼치면 「XIO 수료」 칸에서 운영진이 [수료 활성화] · [이수자 명단에서 고르기] · [수료 해제]를 누릅니다. 켜는 것은 그 계정을 이수자 명단(`xio_members`)의 한 사람과 잇는 일이고, 과목·자격번호는 명단에 적힌 그대로 따라갑니다(명단 자체는 이 화면이 바꾸지 않음). 이름이 같다는 이유만으로는 켜지지 않고, 이미 다른 계정에 이어진 사람은 고를 수 없습니다. 서버 함수 `member-profile` 의 `admin_xio_roster` · `admin_xio_set` → DB 함수 `s9_profile_xio_roster` · `s9_profile_xio_set`(서비스 롤 전용 · 안에서 운영진인지 다시 확인 · 기록은 `s9_member_log` 의 `profile_xio` · `profile_xio_clear`). 바꾸는 요청은 같은 곳에서 1분에 12번까지. 수강권(강의실 입장 — `xio_course_grants`)과는 다른 것입니다: 수강권은 과정을 듣는 권한, 수료는 과정을 마친 사람 표시.
- 되돌리기: 위젯의 커밋 해시를 예전 것으로 바꾸면 메뉴 줄과 화면이 함께 사라집니다. `worklog.js` 는 해당 커밋을 revert 하고 퍼지합니다.

## 배선구 대표 소개 페이지 — 아임웹 코드 위젯 2줄
```html
<div id="s9-profile"></div>
<script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/profile.js"></script>
```
- `profile.js` 는 작은 로더이고, 스타일·화면·동작은 `profile.app.js` 한 파일에 차례로 들어 있습니다(`CSS` → `MARKUP` → 동작). 글은 `MARKUP`, 복사 버튼에 들어가는 글은 `TEXT` 를 고칩니다
- 로더를 따로 둔 이유: jsDelivr 는 `@main` 파일을 방문자 브라우저에 7일 동안 저장하게 합니다(`max-age=604800`). 로더가 `profile.app.js` 를 10분마다 바뀌는 주소(`?t=`)로 부르므로, 고친 내용이 이미 다녀간 사람에게도 10분 안에 보입니다. `profile.js` 자체는 고치지 않습니다
- 클래스와 id 는 모두 `s9bni-` 로 시작하고 스타일은 `#s9bni` 안에서만 적용됩니다(아임웹 스타일과 섞이지 않음). 폭은 화면이 아니라 위젯이 놓인 칸의 폭을 따릅니다
- 사진·증서 이미지는 `pages/assets/profile-*` 입니다. 같은 이름으로 바꿔 올릴 때는 `MARKUP` 의 그 주소 끝에 `?v=2` 처럼 숫자를 붙입니다(브라우저 7일 저장 때문)
  - 특허증 이미지는 생년월일을 가린 것입니다. 가리지 않은 원본은 올리지 않습니다
  - 특허청 전자등록증(PDF)을 받으면 `profile-patent-(번호).webp` 와 `-thumb.jpg` 를 그것으로 바꿉니다
- 특허의 권리 상태(등록 유지 · 소멸)는 KIPRIS 조회 결과를 적은 것입니다(2026-12-16 확인). 바뀌면 `MARKUP` 의 해당 줄과 확인 날짜를 고칩니다
- `s9motors.co.kr` 과 `s9wm.com` 은 https 인증서가 없어 `http://` 주소로 연결했습니다. 인증서를 달면 `https://` 로 바꿉니다
- 반영: push 하고 **5분쯤 뒤** `https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/profile.app.js` 를 엽니다. push 직후에 열면 jsDelivr 가 예전 내용을 다시 저장합니다(2026-12-16 확인)

## 수정 → 반영 순서
1. `pages/` 파일 수정 → `git commit` → `git push`
2. 퍼지(캐시 비우기) — 브라우저에서 바꾼 파일마다 한 번씩 열기. 안 열면 최대 12시간 뒤 반영
   - `https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/branch.js`
   - `https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/branch.css`
   - (다른 페이지도 같은 형식: `…/pages/cfo_admin.js` 등)
3. 되돌리기: GitHub 에서 이전 커밋으로 revert 후 다시 퍼지

## 증상·고장코드 다이어그램 — 아임웹 코드 위젯 2줄
```html
<div id="s9-diag-powertrain"></div>
<script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/diag/powertrain.js"></script>
```
- 분야: powertrain · chassis · body · electrical (자리 id 도 `s9-diag-<분야>`)
- 돌아가기 버튼: `<div id="s9-diag-back-<분야>"></div>` + `pages/diag/back_<분야>.js`
- 만드는 법: 원본 HTML 을 고친 뒤 `python3 tools/wrap_widget.py <원본.html> pages/diag/<분야>.js s9-diag-<분야> "설명"` → push → 퍼지
- 파워트레인의 변속기 3개(오일 누유·레버 오작동·변속 이상)와 하이브리드·EV 3개 항목은 원본에서 링크가 비어 있음(`#`)


## XIO 전용 진단기 온라인 과정 (pages/xio, 2026-12-17 · 2027-01-02 BMW 는 S9 회원 로그인으로)
- 벤츠·BMW·VAG 과정의 **화면만** 있습니다. 강의 영상 번호·문제·정답·해설은 이 저장소에 없습니다.
- 강의 자료는 Supabase 함수 `xio-course` 가 권한을 확인한 뒤에만 보내고, 로더가 받아서 화면(iframe) 안에 넣습니다. 확인하는 길은 둘입니다.
  - **S9 회원 로그인 + 수강권 (BMW, 2027-01-02)** — 게시판 좌측 「내 기여 카드」의 S9 로그인과 같은 로그인입니다(저장 자리 `s9_member_session_v1`). 로더는 로그인 토큰만 보내고, 누구인지·수강권이 있는지는 서버가 확인합니다(DB 함수 `xio_course_access_for`). 수강권이 있으면 「교육생 확인」(이름·휴대폰 뒷자리) 없이 바로 열리고, 진도는 서버가 알려 준 교육생 번호(`s9:회원번호`)로 저장됩니다. 영상 유의사항 동의 창은 처음 한 번 그대로 뜹니다.
  - **페이지 토큰 (예전 방식 — 벤츠·VAG 는 아직 이 방식)** — 위젯의 `data-token` 을 보내면, DB 표 `xio_course_access` 에 그 과정의 토큰이 켜져(`active`) 있을 때만 통합니다. 이때는 예전처럼 「교육생 확인」 화면이 나옵니다. **BMW 의 토큰은 2027-01-02 08:37 에 껐습니다**(`update public.xio_course_access set active = false where brand = 'bmw';` — 페이지가 로그인 없이 열리는 상태였고 토큰이 페이지 소스에 보였음). 새 로더가 실제 페이지에 반영된 것을 확인한 뒤에 껐고, 이제 BMW 강의실은 S9 로그인 + 수강권(또는 운영진)으로만 열립니다. 아임웹 위젯에 남아 있는 `data-token` 은 쓰이지 않으니 지워도 됩니다.
- **결제 → 수강권 (자동)**: 과정 상품표 `xio_course_products`(아임웹 상품 번호 → 과정·이용 일수)에 켜진 상품의 결제를 `s9-pay` 가 5분마다 확인해, 결제한 계정(사이트 가입 이메일)의 S9 회원에 수강권(`xio_course_grants`)을 넣습니다(DB 함수 `xio_course_grant`, 장부 `xio_pay_orders`). 지금 켜진 상품: **320 = BMW, 결제 시각부터 30일**. 계정이 없으면 열람권 결제와 같은 규칙으로 만들어집니다(처음 비밀번호 = 휴대폰 번호 뒤 네 자리, 첫 로그인 때 바꿔야 열림). 유효한 수강권이 있는 과정을 다시 결제하면 그 끝에서 이어 붙고, 취소·환불이 접수된 주문은 장부에 `review` 로 남아 담당자가 확인합니다(수강권을 자동으로 끄지 않음).
- **승인 → 수강권 (담당자)**: 결제와 상관없이 이메일에 직접 넣을 때 — SQL 편집기에서 `select public.xio_course_approve('이메일', 'bmw', 30, '메모', '이름', '휴대폰 뒤 네 자리');` 끄기는 `update public.xio_course_grants set active = false where id = <번호>;`
- 운영진(S9지점 명단 `s9_branch` 의 `ops`)은 수강권이 없어도 강의실이 열립니다(확인·관리용). 화면 위쪽 줄에 「운영진 계정으로 열람 중」이라고 나옵니다.
- 화면: 로그인 전에는 안내와 [S9 로그인]·[과정 결제하기]. [S9 로그인]은 좌측 카드가 보이는 화면에서는 카드의 로그인을 열고(카드가 `data-s9-login` 을 가로챔), 카드가 없는 좁은 화면에서는 그 자리에서 로그인합니다(처음 비밀번호 바꾸기 · 비밀번호 다시 정하기 포함). 수강권이 없는 계정에는 결제 안내와 「결제했어요 · 결제 확인」(`s9-pay` 의 `check`)이 나옵니다. 열린 뒤에는 위쪽 줄에 이름·수강 기한·로그아웃이 보입니다.
- 만들기: 로더 틀은 `tools/xio_loader.js`(그대로도 문법이 맞는 JS), 과정 이름·결제 주소는 `tools/xio_loader.py` 의 `COURSE`.
  - 원본 HTML 을 고쳤을 때: `python3 tools/build_xio.py <benz|bmw|vag> <원본.html> <자료.json>` → push → 퍼지. 자료.json 은 절대 이 저장소에 넣지 마세요(서버의 `xio_course_data` 에 올립니다).
  - 로더만 바꿀 때(화면은 그대로): `python3 tools/rewrap_xio.py <benz|bmw|vag>` → push → 5분쯤 뒤 `https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/xio/<브랜드>.app.js`
- **벤츠·VAG 를 같은 방식으로 바꿀 때**: ① `xio_course_products` 에 상품 줄 추가(벤츠 321 · VAG 322, `mode` 는 `dry` 로 먼저 보고 `on`) ② `python3 tools/rewrap_xio.py benz vag` 후 push·퍼지 — 그 전에 원본 화면이 교육생 번호를 받는 자리(`window.IMWEB_MEMBER`)를 BMW 와 같게 쓰는지 확인(2027-01-02 기준 벤츠·VAG 원본은 BMW 와 조금 다름) ③ 실제 페이지에서 확인한 뒤 `update public.xio_course_access set active = false where brand = '<브랜드>';` 로 토큰을 끔. 지금은 `/xio_benz`·`/xio_vag` 도 로그인 없이 열리는 상태입니다.
- 되돌리기(BMW 를 예전 방식으로): `update public.xio_course_access set active = true where brand = 'bmw';` — 토큰이 다시 통해 누구나 「교육생 확인」으로 들어올 수 있게 됩니다. 로더는 그대로 두어도 됩니다(로그인한 수강생은 회원 방식, 나머지는 토큰 방식으로 열림).


## 정비 진단실 (pages/diag_start, 2026-12-19)
```html
<div id="s9-diag_start" data-cfg='{"diagAdminPw":"(값)"}'></div>
<script>window.S9_CFG=Object.assign(window.S9_CFG||{},{"diagAdminPw":"(값)"});</script>
<script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/diag_start.js"></script>
```
- 원본 아임웹 코드 위젯 v16 을 옮긴 것에 v17(2027-01-03)을 붙였습니다(붙인 자리 12곳). `diag_start.app.js` 안에 `CSS` → `HTML` → `main`(원본 스크립트) 순서로 들어 있습니다
- **v17 (2027-01-03 · 정비사례 유료 구독 설계)**: S9 회원 로그인(내 기여 카드 · 자료 올리기와 같은 계정 · 같은 저장 자리)을 했으면 그 로그인 토큰으로 DB 를 부릅니다. DB 함수 `s9d_whoami` 가 알려 준 역할대로 보여 줍니다 — 검수 관리자(전부 + 회원이 올린 사례 「정비사례로 등록」 · 「반려(사유)」) · S9지점(S9 자체 자료) · 이용권 회원(자기가 올린 것만 · 검수 상태 · 「다시 내기」)
  - DB 는 `s9d_member_upload_v1`(2027-01-03 적용 — 올린 사람 기록 · 검수 대기열 · 판매 승인 때 기여 연결)까지 올라가 있습니다. **문 잠그기(`s9d_member_lock_v1`)는 아직 올리지 않았습니다.** 그 전에는 v16 처럼 로그인 없이 열리고 맨 위에 안내 한 줄만 생깁니다. 잠그면 서버가 알려 주는 `locked` 값으로 화면이 스스로 로그인 문으로 바뀝니다(화면을 다시 올릴 필요 없음)
  - 화면이 가리는 것은 보기 편하게 하는 것뿐입니다. 읽고 쓰는 권한은 DB 의 행 보안 정책이 로그인 토큰의 주인으로 정합니다
  - 붙이는 도구 · 시험 기록 · 되돌리기는 Claude 프로젝트 「s9a-정비사례 열람권·구독 연동」 문서 75 · 78 에 있습니다. 화면만 되돌릴 때는 이 커밋을 revert 하고 퍼지합니다(DB 는 그대로 두어도 v16 이 전과 같이 동작합니다)
- 관리자 비밀번호는 저장소에 없고 위젯의 `diagAdminPw` 에서 읽습니다. 값이 없으면 관리자 확인 창에서 안내가 뜹니다
- `diag_start.js`(로더)는 고치지 않습니다. `diag_start.app.js` 를 10분마다 바뀌는 주소로 부르므로 고친 내용이 10분 안에 보입니다
- 반영: push 하고 5분쯤 뒤 `https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/diag_start.app.js` 를 엽니다

## 정비사례 직접 등록 · 이관 (pages/diag_data_backup, 2026-12-19)
```html
<div id="s9-diag_data_backup"></div>
<script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/diag_data_backup.js"></script>
```
- 원본 아임웹 코드 위젯을 옮긴 것에 v2(2027-01-03)를 붙였습니다(붙인 자리 7곳). 구조와 반영 방법은 위 정비 진단실과 같습니다
- **v2 (2027-01-03)**: 정비 진단실 v17 과 같은 방식입니다(S9 로그인 토큰 · `s9d_whoami` 역할). 이용권 회원에게는 제목이 「정비사례 올리기」로 바뀌고 대량 이관 · 보완 대기 · 게시판 글 · 고질병 등록이 가려지며, 저장한 사례는 검수 대기로 들어갑니다. 문 잠그기 전에는 전과 같이 열리고 맨 위에 안내 한 줄만 생깁니다. 도구 · 시험 기록: 같은 프로젝트 문서 75 · 79
- supabase-js 와 JSZip 은 `diag_data_backup.app.js` 가 직접 불러오므로 위젯에 따로 넣지 않습니다
- 반영: push 하고 5분쯤 뒤 `https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/diag_data_backup.app.js` 를 엽니다

## 고장코드별 정비사례 (pages/cases, 2026-12-27)
```html
<div id="s9-cases"></div>
<script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/cases.js"></script>
```
- 공개 게시판 `/cases` 의 게시글 아래에 "회원 전용 전체 내용" 칸을 그립니다. 공개 글(게시판 본문)은 건드리지 않습니다
- 유료 내용은 서버 함수 `case-view` 가 회원과 열람권을 확인한 뒤에만 줍니다. 이 파일은 받은 것만 그립니다. 사례는 게시글 번호로만 찾고 사례 번호는 쓰지 않습니다
- 로그인은 정비제원(4시리즈) 페이지와 같은 S9 회원 계정이고 브라우저 저장 키도 같습니다(`s9_member_session_v1`). 정기구독 회원은 `/s9_sub` 의 키로 확인합니다
- 사례 출력표(`s9d_case_pub`)에 없는 게시글에는 칸이 생기지 않습니다. 판매를 켜지 않은 사례는 "검수 중"으로 나옵니다
- 확인용 주소 `/cases/?s9case=<게시글 번호>` 는 게시글 없이 한 건을 봅니다(테스트 사례용)
- "전문가를 찾는다면" 칸은 꺼 두었습니다(`XIO_ON`). XIO 업체 동의를 확인한 뒤에 켭니다
- `cases.js`(로더)는 고치지 않습니다. 반영: push 하고 5분쯤 뒤 `https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/cases.app.js` 를 엽니다

## 게시판 좌측 칸 — 내 기여 카드 (pages/side, 2027-01-01 · 같은 날 밤 2판 · 2027-01-02 2.1판 로그인 한 곳으로 · 2.2판 XIO 과정 수강권)
```html
<div id="s9-side"></div>
<script async src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/side.js"></script>
```
- 증상별 게시판 페이지의 **좌측 칸(섹션의 사이드 영역)**에 코드 위젯으로 넣습니다. 아임웹이 이 칸을 991px 이하에서 숨기므로 PC 화면에서만 보입니다. 게시판 목록과 글 보기 화면에 같이 나옵니다
- `async` 를 꼭 붙입니다. 위젯이 게시판 본문보다 앞에 놓이므로, `async` 가 없으면 jsDelivr 가 늦거나 막힌 날 게시판 본문까지 이 파일을 기다립니다
- 로그인 전에는 「S9 로그인」 단추만 보이고 서버를 부르지 않습니다. 로그인은 정비제원·검수함·지점 페이지와 같은 S9 회원 계정이고 브라우저 저장 키도 같습니다(`s9_member_session_v1`) — 다른 S9 화면에서 로그인했으면 카드도 로그인된 상태로 뜹니다
- 로그인 뒤에는 **본인 것만** 보입니다(2판): 프로필(표시 이름 · 업체명 · 로그인한 이메일 · 뺏지) → 이용권 → 내 기여(작업일지(S9지점) · 작업시간 제안 · 제원정보 업로드 · 정비사례). 운영진에게는 검수 대기·계정 수와 「회원 기여 현황 열기」(`/s9team?view=contrib`)가 더 보입니다
  - 뺏지: 활동 등급(새내기~마스터) · 이용권(무제한/열람권) · S9지점/운영진 · XIO 이수 과목. 원 안은 표시 이름 첫 글자, 테두리 색이 활동 등급
  - 이용권: **무제한**(정기구독 — 단추 없음) / **열람권 N건 남음**(유효기간 · 오늘 쓴 건수 / 하루 한도 · 그중 정비사례 한도) / **이용권 없음**. 값은 정비제원·정비사례와 같은 DB 함수(`s9_member_effective_tier` · `s9_credit_use`)에서 읽기만 합니다(카드를 열어도 차감되지 않음)
  - 결제 단추(모두 기존 열람권 결제 페이지 `/1532/?idx=440`, 새 창): 남은 건수가 있고 기한 안이면 「열람권 추가 · 갱신」, 기한이 지났거나 0건이면 「열람권 갱신하기」, 이용권이 없으면 「열람권 결제하기」. 갱신 전용 페이지는 따로 없고 다시 결제하는 것이 갱신입니다. 「결제했어요 · 결제 확인」은 정비사례 화면과 같은 `s9-pay` 의 `check` 를 부른 뒤 카드를 다시 불러옵니다
  - 「프로필 꾸미기」: 표시 이름(2~20자)·업체명(40자까지) 두 칸을 본인이 고칩니다(`member-profile` 의 `my_card_save` → DB 함수 `s9_profile_card_save`). 공개되지 않고 본인 카드와 운영진 화면(회원 기여 현황)에만 보입니다. 이메일은 보여 주기만 합니다
- **로그인 한 곳으로(2.1판, 2027-01-02)**: S9 로그인은 이 카드에서 합니다. 같은 페이지에 떠 있는 정비제원 화면의 [구독자 로그인](위 띠 · 구독 안내 창)과 정비사례 화면의 [로그인]·[관리자 로그인]을 눌러도 카드의 로그인이 열립니다
  - 카드가 보일 때만 가로챕니다(문서 맨 위에서 누름을 먼저 받아 넘김). 좌측 칸이 숨겨진 좁은 화면과 카드가 없는 페이지에서는 화면 안 로그인 창이 그대로 뜹니다. 화면 쪽 파일(브랜드 번들 · `cases.app.js`)은 고치지 않았습니다 — 그쪽의 단추 표시(`data-s9-login` · `.s9-sub-ov [data-sub-act="login"]` · `#s9cv [data-act="login"]`)가 바뀌면 이 파일도 맞춰야 합니다
  - 카드에서 로그인·로그아웃·비밀번호 바꾸기를 마치면, S9 로그인을 쓰는 화면이 있는 페이지(`window.S9Member` 가 있음)는 새로 불러옵니다(그 화면이 새 로그인으로 다시 열리게 — 화면 안 로그인도 같은 방식이었음). 그런 화면이 없는 게시판 페이지는 카드만 바뀝니다
  - 카드 로그인 창으로 옮겨 온 것: 처음 비밀번호 안내 · 로그인이 안 되면 결제 확인을 한 번 돌리고 다시 로그인(방금 결제한 분, 페이지당 한 번) · 비밀번호 다시 정하기(메일 인증번호 — Supabase 로그인 서버의 `recover`·`verify`) · 카카오톡 문의
  - 정기구독(사이트 로그인)으로 열린 화면에서는 카드에 그 사실을 적습니다(그 화면은 구독자 키로 열려 열람권이 차감되지 않음). 정비사례 화면의 [로그아웃]을 누르면 카드도 로그인 전 모양으로 따라갑니다
- **XIO 과정 수강권(2.2판, 2027-01-02)**: 과정 결제(또는 담당자 승인)로 수강권이 들어온 계정에는 프로필 아래 「수강 과정」 칸이 생깁니다 — 과정 이름 · 기한(남은 날) · 「강의실 입장」 단추(`/xio_bmw` 등), 뺏지 「수강 BMW」
  - 값은 서버가 `my_card` 의 이용권(`plan`) 안에 `courses` 로 함께 줍니다(DB 함수 `s9_profile_card` — 지금 유효한 수강권만, 과정마다 가장 늦은 기한). 함수 `member-profile` 은 `plan` 을 통째로 넘기므로 고치지 않았습니다. 열람권 칸은 과정과 별개라 그대로 나옵니다
  - 강의실 페이지(XIO 로더가 `window.S9Xio` 를 둠)에서는 로그인 전 문구가 「과정 수강생은 여기서 로그인해 주세요」로 바뀌고, 그 과정은 단추 대신 「지금 이 화면이 강의실이에요」로 나옵니다. 강의실의 [S9 로그인] 단추도 이 카드의 로그인을 엽니다(자리 이름 `s9-xio-<브랜드>-page` 안의 `data-s9-login` — 2.1판의 가로채기 그대로)
  - 강의실 로더는 `window.S9Member` 를 만들므로(정비사례 화면과 같은 것), 카드에서 로그인·로그아웃·비밀번호 바꾸기를 마치면 강의실 페이지도 새로 불러와집니다
- 누구의 것인지는 **서버가 로그인 토큰으로 확인**합니다(Supabase 함수 `member-profile` 의 `my_card` → DB 함수 `s9_profile_card`, 서비스 롤 전용). 화면은 동작 이름과 로그인 토큰(꾸미기 저장 때는 두 칸도)만 보내고, 이메일·회원번호·역할·이용권을 보내지 않습니다. 답에는 이메일·전화·번호·다른 사람 이름이 없습니다(이메일은 화면이 이 브라우저의 로그인 것을 보여 줌)
- 받은 값은 1분 동안 브라우저에 두었다가 다시 씁니다(`s9_side_card_v2` — 남은 건수가 보이므로 짧게. 1판은 5분). 좌측 칸이 숨겨진 화면에서는 서버를 부르지 않습니다
- 너비(2판): 아임웹 좌측 칸(200px)과 본문은 그대로 두고, 화면이 넓어 좌측 칸 왼쪽에 빈 여백이 있으면 **카드만 그 여백으로 넓힙니다**(화면 끝에서 12px, 최대 400px, 24px 미만이면 그대로). `margin-left:-N` + `min-width:calc(100% + N)` 으로 적습니다 — px 로 못 박으면 표의 칸인 좌측 칸이 스스로 넓어져 본문을 밉니다. 카드 자체는 `width:0; min-width:100%` 라 긴 글(이메일 등)이 좌측 칸을 넓히지 못합니다. 브라우저 가로 1,920px 에서 약 364px, 1,600px 이하에서는 185px 그대로
- `side.app.js` 에는 키가 없습니다. Supabase 주소와 공개 키는 `side.js`(로더)가 속성으로 넘깁니다(`branch.js` 에 이미 있는 값과 같음)
- 2027-01-02 「내 기여」 아래 단추: [작업일지 쓰기](S9지점에게만 · `/worklog`)가 [자료 올리기](이용권 회원 · S9지점 · 운영진에게 · `/s9upload`)로 바뀌었습니다. 작업일지 이메일 안내 글(S9지점 · 아직 이어지지 않았을 때)은 그대로입니다. 바꾼 곳은 파일 안에 `[2027-01-02 자료 올리기]` 로 표시했습니다
- `side.js`(로더)는 고치지 않습니다. 반영: push 하고 5분쯤 뒤 `https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/side.app.js` 를 엽니다. 퍼지 뒤에 CDN 파일이 새 것인지 꼭 확인하고, 옛 내용이면 몇 분 뒤 다시 퍼지합니다(2027-01-01: push 5분 뒤 퍼지에서는 옛 내용이 다시 잡혔고, 11분 뒤 퍼지에서 바뀜)
- 내릴 때: 가장 확실한 길은 아임웹에서 좌측 칸의 코드 위젯을 지우고 게시하는 것입니다. 아임웹을 건드리지 않으려면 `side.app.js` 를 빈 파일로 바꿔 push·퍼지합니다 — 퍼지가 제대로 먹으면 10분쯤 뒤부터 카드가 사라지지만, 위 줄처럼 퍼지가 옛 내용을 다시 잡으면 더 걸립니다
- 아임웹은 코드 위젯의 `<script>` 를 위젯 자리에서 빼서 본문 끝으로 옮겨 싣습니다(`async` 는 그대로). 그래서 자리 `<div id="s9-side"></div>` 가 꼭 있어야 카드가 좌측 칸에 뜹니다
- 넣은 곳: 엔진냉각 `/1_1_01_001` (위젯 ID `w20270101c851d3e895fb2`, 2027-01-01) · 브랜드 선택 페이지 7곳 `/bmw_select` `/benz_select` `/landrover_select` `/porsche_select` `/vw_select` `/audi_select` `/mini_select` (대표가 엔진냉각의 위젯을 복사해 넣음, 2027-01-02 소스에서 확인) · XIO 강의실 3곳 `/xio_bmw` `/xio_benz` `/xio_vag` (같은 날 소스에서 확인, `/xio_bmw` 의 위젯 ID `w2027010295658d79e1a27`). 좌측 칸 윗선에서 20px 내려 시작합니다(본문 쪽 첫 위젯과 윗선 맞춤)

## 자료 올리기 (pages/upload, 2027-01-02)
```html
<div id="s9-upload"></div>
<script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@(커밋 해시 40자)/pages/upload.js"></script>
```
- 아임웹 `/s9upload` 페이지(전체 공개 · 메뉴 숨김 · 검색엔진 차단)의 코드 위젯입니다(위젯 ID `w2027010251809f2c94d18`, 2027-01-02 게시). 내 기여 카드의 [자료 올리기] 단추가 이 페이지로 옵니다
- 위젯은 커밋 해시로 고정해 두었습니다(지금 `eae37fbf8984ad0dc0094f941d17e8eb31b61bb0`). 로더는 제 주소와 같은 자리에서 화면 파일을 부르므로 화면 파일도 그 커밋 것이 뜹니다. 화면 파일을 고치면 위젯의 해시를 새 커밋으로 바꾸고 게시합니다(`/s9team` 과 같은 방식). 게시한 날 jsDelivr 의 `@main` 새로 고침(purge)이 잦은 요청으로 막혀 있어 이렇게 했습니다. `@main` 으로 바꾸면 게시 없이 10분 안에 반영되지만 push 뒤 5분쯤 지나 purge 를 한 번만 해야 합니다
- 세 칸에서 고르면 지금 있는 올리는 화면으로 갑니다: 정비사례 → `/diag_data_backup` · 정비 매뉴얼 → `/work_manual` · 정비 작업시간 → `/worklog`. 올리는 화면과 그 권한(아임웹 회원 그룹)은 그대로입니다. 이 페이지는 안내와 연결만 합니다
- 누구에게 열지는 서버가 정합니다: 카드와 같은 호출(`member-profile` 의 `my_card`)에 로그인 토큰만 보냅니다. 이용권(무제한 · 열람권) 회원과 S9지점 · 운영진이면 단추가 열립니다
- 로그인은 카드와 같은 S9 회원 계정 · 같은 저장 자리입니다. 카드가 보이는 화면에서는 [S9 로그인]이 카드의 로그인을 엽니다(자리 이름 `s9-upload-page` 안의 `data-s9-login`). 카드가 없으면 이 화면 안의 로그인 창을 씁니다
- 올리는 화면을 지금 브라우저로 열 수 있는지 머리만 묻는 요청(HEAD)으로 미리 보고, 아임웹이 로그인 화면으로 돌려보내면 그 칸에 알립니다
- `upload.app.js` 에는 키가 없습니다. `upload.js`(로더)는 고치지 않습니다
- 화면 파일의 `CREDIT_MANUAL` 은 작업 매뉴얼 쪽 기여 기록(`manual-submit` v5.5 · 프로필 설정 `mode on`)이 켜져 있을 때만 true 로 둡니다
- 되돌리기: 카드(`side.app.js`)의 단추를 예전 [작업일지 쓰기]로 → 아임웹 페이지 내림. 서버 · DB 는 이 페이지 때문에 바뀐 것이 없습니다

## 작업 매뉴얼 작성 (pages/work_manual, 2026-12-19)
```html
<div id="s9-work_manual" data-cfg='{"memberToken":"(값)"}' data-brand="" data-admin-url="/manual_admin"></div>
<script>window.S9_CFG=Object.assign(window.S9_CFG||{},{"memberToken":"(값)"});</script>
<script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/work_manual.js"></script>
```
- 원본 아임웹 코드 위젯 v10.7 을 그대로 옮긴 것입니다. 바꾼 곳은 회원 토큰 한 곳 — 저장소에 두지 않고 위젯의 `memberToken` 에서 읽습니다(최대 6초 기다림, 없으면 빨간 안내)
- `data-brand="bmw"` 처럼 넣으면 그 브랜드만 보이고, `data-admin-url` 은 맨 아래 관리자 버튼이 여는 주소입니다 (원본 `#s9mw` 의 속성과 같은 뜻)
- JSZip · pdf.js 는 PPTX·PDF 를 넣을 때 파일이 직접 불러옵니다
- 2027-01-02 「S9 로그인 · 제원정보 업로드 기여」: 소개 글 아래 한 줄(`#mwAcct`). S9 회원으로 로그인한 채 접수하면 서버(`manual-submit` v5.5)가 그 계정의 「제원정보 업로드」로 적습니다(내 기여 카드 · 회원 기여 현황). 「이름(표시용)」 칸은 예전 그대로 표시용입니다. 서버가 이 기능을 꺼 두었으면 그 줄은 나오지 않고 예전과 같습니다. 바꾼 곳은 파일 안에 `[2027-01]` 로 표시했습니다
- 반영: push 하고 5분쯤 뒤 `https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/work_manual.app.js` 를 엽니다
## 분류표 (data/categories.json, 2026-12-19)
- 증상·고장코드 4분야(파워트레인 P·섀시 C·차체 B·전기 E) 다이어그램, 정비사례(s9d_cases.category_code), 정비나침반 강의가 **같은 분류 코드**를 쓰도록 만든 목록입니다.
- 주소: `https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/data/categories.json`
- 분류 이름이나 항목을 고칠 땐 이 파일 한 곳만 고칩니다. 비밀값은 없습니다.

## 작업 매뉴얼 승인 (pages/manual_admin, 2026-12-19)
```html
<div id="s9-manual_admin" data-cfg='{"laborAdminKey":"(값)","memberToken":"(값)"}' data-write-url="/work_manual"></div>
<script>window.S9_CFG=Object.assign(window.S9_CFG||{},{"laborAdminKey":"(값)","memberToken":"(값)"});</script>
<script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/manual_admin.js"></script>
```
- 원본 아임웹 코드 위젯 v6.3 을 그대로 옮긴 것입니다. 바꾼 곳은 관리자 키와 회원 토큰 — 저장소에 두지 않고 위젯 설정에서 읽습니다(최대 6초 기다림, 없으면 빨간 안내)
- `laborAdminKey` 는 작업시간 승인 페이지(`worklog_admin`)와 같은 값(manual-submit 의 ADMIN_KEY), `memberToken` 은 작성 페이지(`work_manual`)와 같은 값입니다
- `data-write-url` 은 위쪽 "✎ 작성 페이지" 링크 주소입니다(비우면 링크 숨김)
- 반영: push 하고 5분쯤 뒤 `https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/manual_admin.app.js` 를 엽니다

## 메인 · 자동차 제원, 정보 (pages/main/brands.js, 2026-12-19)
```html
<div id="s9m1-root"></div>
<script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/main/brands.js"></script>
```
- 원본 아임웹 코드 위젯을 그대로 옮긴 것입니다(바꾼 내용 없음). 원본은 `src/main/brands.html`
- 고칠 땐 `src/main/brands.html` 을 고친 뒤 `python3 tools/wrap_widget.py src/main/brands.html pages/main/brands.js s9m1-root "메인 · 자동차 제원"` → push → 5분쯤 뒤 `https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/main/brands.js`

## 메인 · 증상 및 고장코드 별 진단 사례 4분야 (pages/main/diag_cats.js, 2026-12-19)
```html
<div id="s9m2-root"></div>
<script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/main/diag_cats.js"></script>
```
- 원본 아임웹 코드 위젯을 그대로 옮긴 것입니다(바꾼 내용 없음, 내장 글꼴 2개 포함). 원본은 `src/main/diag_cats.html`
- 고칠 땐 원본을 고친 뒤 `python3 tools/wrap_widget.py src/main/diag_cats.html pages/main/diag_cats.js s9m2-root "메인 · 4분야"` → push → 5분쯤 뒤 `https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/main/diag_cats.js`

## 로더와 .app.js (2026-12-21)
`pages/main`·`pages/diag`·`pages/edu`·`pages/xio` 의 `X.js` 는 바뀌지 않는 로더이고, 실제 화면은 같은 폴더의 `X.app.js` 입니다. 로더가 `X.app.js` 를 10분마다 바뀌는 주소로 불러오므로, `X.app.js` 를 고쳐 push 하고 퍼지하면 방문자에게 10분 안에 반영됩니다. `wrap_widget.py`·`build_xio.py` 는 끝에서 `make_boot.py` 를 불러 자동으로 나눕니다. 아임웹 위젯 줄은 그대로입니다.

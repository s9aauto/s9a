# s9aauto/s9a — S9 사이트(s9a.co.kr) 운영 페이지 (아임웹 jsDelivr 로더용)

아임웹 코드 위젯에는 **로더 몇 줄**만 두고, 실제 화면·동작(CSS·JS)은 이 저장소의 `pages/` 파일이 jsDelivr로 서빙됩니다.
파일을 고쳐 push 한 뒤 퍼지 주소를 한 번 열면 사이트에 반영됩니다 (아임웹은 손대지 않음).

> 공개 저장소입니다. 비밀번호·API 키·토큰·고객 정보는 절대 넣지 마세요.
> 페이지 접근 제한은 아임웹 회원 등급(페이지 접근 권한)으로 처리합니다.

| 파일 | 아임웹 페이지 | 내용 | 설정 줄(키) |
|---|---|---|---|
| `pages/branch.js` · `branch.css` | 지점 전용 페이지 | 근태 · 가격표 · 운영 · 경영 보고 링크 모음 | 없음 |
| `pages/profile.js` | `/121` | 배선구 대표 소개 페이지 (BNI 원투원 프로필 · 인사말 · 특허·인증) | 없음 |
| `pages/cfo.js` | `/s9_cfo` | CFO 보고 업로드 (지점 담당자용) | `cfoUploadKey` |
| `pages/cfo_daily.js` | `/s9_cfo_daily` | 일일결산 입력 (지점 직원용) | `cfoUploadKey` |
| `pages/cfo_admin.js` | `/s9_cfo_admin` | CFO 관리자 (대표용) | `cfoAdminKey` |
| `pages/worklog.js` | `/worklog` | 작업일지 기록 (직원용) | 없음 |
| `pages/work_admin.js` | `/work_admin` | 작업일지 검토 (관리자) | `workAdminKey` |
| `pages/worklog_admin.js` | `/worklog_admin` | 작업시간 변경요청 승인 (관리자) | `laborAdminKey` |
| `pages/pit_stop.js` | `/pit_stop` | 피트스톱 연차 신청 (직원용) | 없음 |
| `pages/pit_stop_admin.js` | `/pit_stop_admin` | 피트스톱 연차 관리자 | `pitstopAdminPw` |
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

## S9 지점 전용 페이지 — 아임웹 코드 위젯 2줄
```html
<div id="s9-branch" data-branch=""></div>
<script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/branch.js"></script>
```
- `data-branch="강남점"` 처럼 넣으면 헤더에 지점명 표시, 비우면 "지점 전용 페이지"
- `branch.js` 가 같은 폴더의 `branch.css` 를 자동으로 불러옴
- 링크 추가·수정: `branch.js` 의 `MARKUP` 안 `<ul class="bay">` 의 `<li>` 를 복사해 고침

## 배선구 대표 소개 페이지 — 아임웹 코드 위젯 2줄
```html
<div id="s9-profile"></div>
<script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/profile.js"></script>
```
- 스타일·화면·동작이 `profile.js` 한 파일에 차례로 들어 있습니다(`CSS` → `MARKUP` → 동작). 글은 `MARKUP`, 복사 버튼에 들어가는 글은 `TEXT` 를 고칩니다
- 클래스와 id 는 모두 `s9bni-` 로 시작하고 스타일은 `#s9bni` 안에서만 적용됩니다(아임웹 스타일과 섞이지 않음). 폭은 화면이 아니라 위젯이 놓인 칸의 폭을 따릅니다
- 사진·증서 이미지는 `pages/assets/profile-*` 입니다. 같은 이름으로 바꿔 올리면 교체됩니다
  - 특허증 이미지는 생년월일을 가린 것입니다. 가리지 않은 원본은 올리지 않습니다
  - 특허청 전자등록증(PDF)을 받으면 `profile-patent-(번호).webp` 와 `-thumb.jpg` 를 그것으로 바꿉니다
- 특허의 권리 상태(등록 유지 · 소멸)는 KIPRIS 조회 결과를 적은 것입니다(2026-12-16 확인). 바뀌면 `MARKUP` 의 해당 줄과 확인 날짜를 고칩니다
- 퍼지: `https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/profile.js` (이미지를 바꿨으면 그 파일 주소도)

## 수정 → 반영 순서
1. `pages/` 파일 수정 → `git commit` → `git push`
2. 퍼지(캐시 비우기) — 브라우저에서 바꾼 파일마다 한 번씩 열기. 안 열면 최대 12시간 뒤 반영
   - `https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/branch.js`
   - `https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/branch.css`
   - (다른 페이지도 같은 형식: `…/pages/cfo_admin.js` 등)
3. 되돌리기: GitHub 에서 이전 커밋으로 revert 후 다시 퍼지

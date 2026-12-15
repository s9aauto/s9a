# s9aauto/s9a — S9 사이트(s9a.co.kr) 운영 페이지 (아임웹 jsDelivr 로더용)

아임웹 코드 위젯에는 **로더 몇 줄**만 두고, 실제 화면·동작(CSS·JS)은 이 저장소의 `pages/` 파일이 jsDelivr로 서빙됩니다.
파일을 고쳐 push 한 뒤 퍼지 주소를 한 번 열면 사이트에 반영됩니다 (아임웹은 손대지 않음).

> 공개 저장소입니다. 비밀번호·API 키·토큰·고객 정보는 절대 넣지 마세요.
> 페이지 접근 제한은 아임웹 회원 등급(페이지 접근 권한)으로 처리합니다.

| 파일 | 내용 |
|---|---|
| `pages/branch.js` · `pages/branch.css` | S9 지점 전용 페이지 (근태 · 가격표 · 운영 · 경영 보고 링크 모음) |

새 운영 페이지는 `pages/<이름>.js` · `pages/<이름>.css` 로 추가하고 위 표에 한 줄 적습니다.

## S9 지점 전용 페이지 — 아임웹 코드 위젯 2줄
```html
<div id="s9-branch" data-branch=""></div>
<script src="https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/pages/branch.js"></script>
```
- `data-branch="강남점"` 처럼 넣으면 헤더에 지점명 표시, 비우면 "지점 전용 페이지"
- `branch.js` 가 같은 폴더의 `branch.css` 를 자동으로 불러옴
- 링크 추가·수정: `branch.js` 의 `MARKUP` 안 `<ul class="bay">` 의 `<li>` 를 복사해 고침

## 수정 → 반영 순서
1. `pages/` 파일 수정 → `git commit` → `git push`
2. 퍼지(캐시 비우기) — 브라우저에서 바꾼 파일마다 한 번씩 열기. 안 열면 최대 12시간 뒤 반영
   - `https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/branch.js`
   - `https://purge.jsdelivr.net/gh/s9aauto/s9a@main/pages/branch.css`
3. 되돌리기: GitHub 에서 이전 커밋으로 revert 후 다시 퍼지

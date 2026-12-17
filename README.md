# 배움 카드

배운 내용을 수업 카드 한 장씩으로 정리하는 React SPA입니다.
카드를 등록·조회·수정·삭제할 수 있고, 데이터는 Supabase에 저장됩니다.

- 배포 주소: https://baeum-cards.vercel.app
- 저장소: https://github.com/SeungA-Ye/baeum-cards

## 기술 스택

| 구분 | 사용 기술 |
| --- | --- |
| UI | React 19, JavaScript |
| 빌드 도구 | Vite |
| 라우팅 | React Router 7 |
| 백엔드 | Supabase (Postgres 테이블 `cards`) |
| 스타일 | 순수 CSS (`src/index.css`) |
| 배포 | Vercel |

## 실행 방법

Node.js 20 이상이 필요합니다.

```bash
# 1. 설치
npm install

# 2. 환경변수 파일 만들기 (.env는 GitHub에 올라가지 않습니다)
cp .env.example .env
#    .env를 열어 Supabase 주소와 키를 채웁니다.

# 3. 개발 서버 실행 → http://localhost:5173
npm run dev

# 배포용 빌드 / 빌드 결과 미리보기
npm run build
npm run preview
```

### Supabase 준비

1. supabase.com에서 새 프로젝트를 만듭니다.
2. SQL Editor에 `supabase/schema.sql` 내용을 붙여 넣고 Run을 누릅니다. (테이블 + 권한 + 예시 카드 3장)
3. Project Settings → API에서 Project URL과 anon(publishable) 키를 복사해 `.env`에 넣습니다.

### Vercel 배포

1. Vercel에서 이 GitHub 저장소를 Import 합니다. (Framework: Vite 자동 인식)
2. Environment Variables에 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`를 등록합니다.
3. Deploy. `vercel.json`이 모든 주소를 `index.html`로 보내 주어, `/cards/3`에서 새로고침해도 404가 나지 않습니다.

## 라우트 (7개)

| 주소 | 페이지 | 하는 일 |
| --- | --- | --- |
| `/` | HomePage | 소개 + 최근 카드 3장 |
| `/cards` | CardListPage | 목록, 수준 필터, 검색 |
| `/cards/new` | CardNewPage | 등록 폼 |
| `/cards/:id` | CardDetailPage | 상세, 삭제 |
| `/cards/:id/edit` | CardEditPage | 수정 폼 |
| `/about` | AboutPage | 서비스·구조 소개 |
| 그 외 | NotFoundPage | 404 |

## 폴더 구조

```
src/
├─ main.jsx            앱 시작점 (라우터·전역 알림 연결)
├─ App.jsx             주소 ↔ 페이지 연결표
├─ pages/              라우트 단위 화면 (데이터를 불러오고 컴포넌트를 조립)
├─ components/         재사용 UI (props만 받아 그림)
│   Layout, PageHeader, Button, Field(Input·Textarea·Select), Badge,
│   CardItem, CardList, CardForm, FilterBar, ConfirmBox, Toast,
│   Loading, ErrorState, EmptyState, StatusView
├─ hooks/              커스텀 훅: useCards(목록), useCard(id)(상세), useToast
├─ context/            전역 상태: ToastContext (알림)
└─ lib/                supabase 연결, cardsApi(CRUD 요청), cardRules(검증·수준)
supabase/schema.sql    테이블 생성 SQL
```

## 설계 설명 (과제 목표 5가지)

**1. 컴포넌트를 쪼갠 기준**
- 페이지 = "어떤 데이터를 불러와 무엇을 조립할지" 정하는 곳, 컴포넌트 = "받은 props를 어떻게 그릴지"만 아는 곳.
- 두 번 이상 나오는 모양은 컴포넌트로 뺐다. 예: 등록·수정이 `CardForm` 하나를 함께 쓴다.
- 로딩/에러/빈 상태는 `StatusView` 하나가 갈라 준다 → 모든 페이지에서 같은 모양.

**2. props와 state, 상태를 둔 위치**
- props: 부모가 내려 주는 값(읽기 전용). state: 컴포넌트가 스스로 기억하고 바꾸는 값.
- 원격 데이터(목록·상세·로딩·에러) → 커스텀 훅.
- 필터 값(`level`, `keyword`) → `CardListPage`. 필터 줄과 목록이 둘 다 써야 하므로 공통 부모에 둔다(상태 끌어올리기). `FilterBar`는 값과 변경 함수를 props로 받는다(값은 아래로, 이벤트는 위로).
- 폼 입력 값·제출 중·제출 에러 → `CardForm` 안. 다른 곳에서 쓸 일이 없기 때문.
- 알림 → Context(전역). 어느 페이지에서든 띄워야 하기 때문.

**3. useEffect와 데이터 요청**
- useEffect는 화면이 그려진 뒤 실행된다. `useCard(id)`의 의존성은 `[id, reloadKey]` → 처음 한 번, 그리고 주소의 id가 바뀌거나 "다시 시도"를 누를 때 다시 요청한다.
- 정리 함수의 `ignore = true`: 응답이 오기 전에 페이지를 떠나면 늦게 도착한 결과를 버린다.

**4. 로딩/성공/실패/빈 상태**
- 훅이 `status`를 `'loading' → 'success' | 'error'`로 바꾸고, `StatusView`가 status에 따라 `Loading` / `ErrorState`(다시 시도 버튼) / `EmptyState` / 실제 화면 중 하나를 그린다.

**5. 기능 하나의 연결 (예: 수준 필터)**
- 라우팅 `/cards` → `CardListPage` → `FilterBar`의 버튼 클릭(이벤트) → `setLevel`(상태 변경) → `visibleCards` 다시 계산 → `CardList`가 다시 그려짐(렌더링).

### 상태 변경 → 화면 변화가 보이는 곳

1. 필터 버튼·검색어 → 목록과 "전체 N장 중 M장" 숫자가 바뀜 (`CardListPage`)
2. 폼 입력 → 오른쪽 미리보기 카드가 바로 바뀜 (`CardForm`)
3. 제출 버튼 → 에러 메시지 표시 / 버튼이 "저장 중…" + 비활성화 (`CardForm`)
4. 저장·수정·삭제 성공 → 화면 구석 알림 (`ToastContext`)
5. 삭제 버튼 → 확인 상자가 열림 (`CardDetailPage`)

### 보너스

- 전역 상태: 알림을 Context로 관리 (`context/ToastContext.jsx`)
- 성능 최적화: `useMemo`(필터 결과), `React.memo`(`CardItem`), `useCallback`(`showToast`, `reload`)
- 인증: 넣지 않았다. 그래서 주소를 아는 사람은 누구나 카드를 고치고 지울 수 있다.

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

## 배포 동작 확인

배포 주소 https://baeum-cards.vercel.app 에서 2026-12-17에 아래 흐름을 직접 실행해 확인했습니다.

| 확인한 흐름 | 실행한 주소 | 결과 |
| --- | --- | --- |
| 목록 조회 | `/cards` | Supabase에 저장된 카드 3장이 표시됨 |
| 등록 | `/cards/new` | 폼 저장 후 새 카드의 상세(`/cards/5`)로 이동, 저장 알림 표시 |
| 상세 조회 | `/cards/5` | 방금 등록한 카드의 제목·수준·내용 표시 |
| 수정 | `/cards/5/edit` | 주제를 바꿔 저장하니 상세 화면에 반영됨 |
| 삭제 | `/cards/5` | 확인 상자를 거쳐 삭제, 목록으로 이동해 3장으로 돌아옴 |
| 없는 카드 | `/cards/5` (삭제 후 주소 직접 입력) | "카드를 찾을 수 없습니다" 빈 상태 표시 |
| 없는 주소 | `/no/such` | 404 화면 표시 |
| 주소 직접 입력·새로고침 | `/cards`, `/cards/5` | `vercel.json`의 rewrite 덕분에 404 없이 열림 |

환경변수(`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`)는 Vercel 대시보드에 등록했고, 저장소에는 `.env.example`만 올렸습니다.

## Supabase를 고른 이유와 연동하며 겪은 어려움

**고른 이유**

- 카드 데이터가 제목·수준·주제·내용처럼 칸이 정해진 표 모양이라, 표(테이블)로 저장하는 Supabase(Postgres)가 잘 맞았다.
- SQL 파일 하나(`supabase/schema.sql`)로 테이블·권한·예시 데이터를 한 번에 만들 수 있어, 같은 환경을 다시 만들기 쉽다.
- `supabase.from('cards').select()`처럼 요청 코드가 짧아, 과제의 중심인 React 구조와 데이터 흐름에 집중할 수 있다.

**겪은 어려움과 해결**

| 어려움 | 원인 | 해결 |
| --- | --- | --- |
| 첫 배포에서 흰 화면만 나옴 | Vercel 환경변수의 주소 값이 잘못 들어가 `createClient`가 앱 시작과 동시에 에러를 던짐 | `src/lib/supabase.js`에서 연결 실패를 `try/catch`로 잡아 `null`로 두고, 요청 시점에 `ErrorState` 화면으로 알리도록 수정 |
| Vercel에서 환경변수 값을 고칠 수 없음 | `VITE_`로 시작하는 변수를 Secret 유형으로 만들어 수정이 막힘 | 변수를 지우고 Config 유형으로 다시 등록한 뒤 재배포 |
| 브라우저에서 테이블을 읽고 쓸 권한 | 테이블을 만들기만 해서는 공개 키(anon)로 접근할 수 없음 | `schema.sql`에 `grant`와 RLS 정책 4개(조회·등록·수정·삭제)를 추가 |
| 네트워크가 끊기면 에러 화면이 늦게 나옴 | Supabase 라이브러리가 조회 요청을 자동으로 재시도함 | 그동안 `Loading`을 보여 주고, 재시도가 끝나면 `ErrorState`와 "다시 시도" 버튼을 보여 줌 |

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

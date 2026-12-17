-- Supabase 대시보드 → SQL Editor 에 통째로 붙여 넣고 Run 을 누른다.

-- 1) 수업 카드 테이블
create table if not exists public.cards (
  id bigint generated always as identity primary key,
  title text not null,
  level text not null check (level in ('elementary', 'beginner')),
  topic text not null default '',
  content text not null,
  created_at timestamptz not null default now()
);

-- 2) 브라우저(anon 키)에서 읽기·쓰기가 되도록 권한을 연다.
--    과제용 설정이다: 주소를 아는 사람은 누구나 카드를 고치고 지울 수 있다.
grant select, insert, update, delete on public.cards to anon, authenticated;

alter table public.cards enable row level security;

drop policy if exists "cards_select" on public.cards;
drop policy if exists "cards_insert" on public.cards;
drop policy if exists "cards_update" on public.cards;
drop policy if exists "cards_delete" on public.cards;

create policy "cards_select" on public.cards for select to anon, authenticated using (true);
create policy "cards_insert" on public.cards for insert to anon, authenticated with check (true);
create policy "cards_update" on public.cards for update to anon, authenticated using (true) with check (true);
create policy "cards_delete" on public.cards for delete to anon, authenticated using (true);

-- 3) 처음 화면이 비어 보이지 않도록 예시 카드 3장
insert into public.cards (title, level, topic, content) values
  ('HTML 뼈대는 집의 기둥', 'elementary', 'HTML',
   'HTML은 웹페이지의 뼈대예요. head에는 페이지 설명이, body에는 눈에 보이는 내용이 들어가요.'),
  ('CSS 변수로 색 한 번에 바꾸기', 'beginner', 'CSS',
   ':root에 --color-primary를 만들고 var()로 꺼내 쓰면, 한 줄만 고쳐도 같은 색을 쓰는 모든 곳이 바뀐다.'),
  ('이벤트 → 상태 → 화면', 'beginner', 'JavaScript',
   '버튼을 누르면(이벤트) 값이 바뀌고(상태) 그 값에 맞춰 화면을 다시 그린다(렌더링). React는 이 흐름을 자동으로 이어 준다.');

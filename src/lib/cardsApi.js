import { supabase } from './supabase.js'

// Supabase의 cards 테이블과 주고받는 요청을 한 파일에 모았다.
// 페이지·훅은 이 함수들만 부르면 되고, Supabase 문법은 몰라도 된다.

function client() {
  if (!supabase) {
    throw new Error(
      'Supabase 환경변수(VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY)가 없거나 형식이 올바르지 않습니다.',
    )
  }
  return supabase
}

// 요청이 실패하면 사람이 읽을 수 있는 에러로 바꿔 던진다.
function check(error) {
  if (!error) return
  const offline = /failed to fetch|networkerror|load failed/i.test(error.message ?? '')
  throw new Error(
    offline ? '네트워크 연결을 확인해 주세요.' : error.message || '알 수 없는 오류가 발생했습니다.',
  )
}

// 목록 조회 (최신순)
export async function fetchCards() {
  const { data, error } = await client()
    .from('cards')
    .select('*')
    .order('created_at', { ascending: false })
  check(error)
  return data
}

// 상세 조회. 없는 카드면 null을 돌려준다.
export async function fetchCard(id) {
  if (!/^\d+$/.test(String(id))) return null // 숫자가 아닌 id는 존재할 수 없다
  const { data, error } = await client().from('cards').select('*').eq('id', id).maybeSingle()
  check(error)
  return data
}

// 등록. 새로 만들어진 카드를 돌려준다.
export async function createCard(values) {
  const { data, error } = await client().from('cards').insert(values).select().single()
  check(error)
  return data
}

// 수정
export async function updateCard(id, values) {
  const { data, error } = await client()
    .from('cards')
    .update(values)
    .eq('id', id)
    .select()
    .single()
  check(error)
  return data
}

// 삭제
export async function deleteCard(id) {
  const { error } = await client().from('cards').delete().eq('id', id)
  check(error)
}

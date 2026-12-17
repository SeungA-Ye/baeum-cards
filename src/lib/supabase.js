import { createClient } from '@supabase/supabase-js'

// .env(로컬) 또는 Vercel 환경변수(배포)에서 값을 읽는다.
// Vite에서는 이름이 VITE_ 로 시작하는 변수만 브라우저 코드에서 읽을 수 있다.
const url = import.meta.env.VITE_SUPABASE_URL?.trim()
const key = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim()

// 값이 빠졌거나 주소 형식이 틀려도 앱 전체가 흰 화면으로 죽지 않게 한다.
// 연결에 실패하면 null로 두고, 요청 시점에 에러 화면으로 알려 준다.
function connect() {
  if (!url || !key) return null
  try {
    return createClient(url, key)
  } catch {
    return null
  }
}

export const supabase = connect()
export const isConfigured = supabase !== null

import { createClient } from '@supabase/supabase-js'

// .env(로컬) 또는 Vercel 환경변수(배포)에서 값을 읽는다.
// Vite에서는 이름이 VITE_ 로 시작하는 변수만 브라우저 코드에서 읽을 수 있다.
const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

export const isConfigured = Boolean(url && key)

// 값이 빠져 있으면 앱 전체가 죽지 않도록 null로 두고, 요청 시점에 에러로 알려 준다.
export const supabase = isConfigured ? createClient(url, key) : null

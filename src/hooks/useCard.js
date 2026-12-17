import { useCallback, useEffect, useState } from 'react'
import { fetchCard } from '../lib/cardsApi.js'

// 커스텀 훅: 카드 한 장을 id로 불러온다.
// card가 null이고 status가 'success'면 "그런 카드가 없다"는 뜻(빈 상태).
export function useCard(id) {
  const [card, setCard] = useState(null)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  // 의존성 [id, reloadKey]: 주소의 id가 바뀌면 새 카드를 다시 요청한다.
  useEffect(() => {
    let ignore = false
    setStatus('loading')
    setError(null)

    fetchCard(id)
      .then((data) => {
        if (ignore) return
        setCard(data)
        setStatus('success')
      })
      .catch((err) => {
        if (ignore) return
        setError(err.message)
        setStatus('error')
      })

    return () => {
      ignore = true
    }
  }, [id, reloadKey])

  const reload = useCallback(() => setReloadKey((key) => key + 1), [])

  return { card, status, error, reload }
}

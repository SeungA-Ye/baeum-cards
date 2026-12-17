import { useCallback, useEffect, useState } from 'react'
import { fetchCards } from '../lib/cardsApi.js'

// 커스텀 훅: "카드 목록을 불러오는 일"을 통째로 묶었다.
// 돌려주는 것: 목록(cards), 진행 상태(status), 에러 메시지(error), 다시 불러오기(reload)
// status는 'loading' → 'success' 또는 'error' 로 바뀐다.
export function useCards() {
  const [cards, setCards] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  // useEffect: 화면이 그려진 "뒤에" 실행된다.
  // 의존성 [reloadKey]: 처음 한 번 + reloadKey가 바뀔 때마다 다시 실행.
  useEffect(() => {
    let ignore = false // 응답이 오기 전에 페이지를 떠났으면 결과를 버린다
    setStatus('loading')
    setError(null)

    fetchCards()
      .then((data) => {
        if (ignore) return
        setCards(data)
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
  }, [reloadKey])

  const reload = useCallback(() => setReloadKey((key) => key + 1), [])

  return { cards, status, error, reload }
}

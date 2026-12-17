import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import CardList from '../components/CardList.jsx'
import EmptyState from '../components/EmptyState.jsx'
import FilterBar from '../components/FilterBar.jsx'
import PageHeader from '../components/PageHeader.jsx'
import StatusView from '../components/StatusView.jsx'
import { useCards } from '../hooks/useCards.js'

// 목록(/cards)
export default function CardListPage() {
  // 원격 데이터 상태는 훅이, 필터 상태는 이 페이지가 가진다.
  const { cards, status, error, reload } = useCards()
  const [level, setLevel] = useState('all')
  const [keyword, setKeyword] = useState('')

  // 필터 결과는 state가 아니라 계산 값이다.
  // useMemo: cards·level·keyword가 그대로면 지난 계산 결과를 다시 쓴다.
  const visibleCards = useMemo(() => {
    const word = keyword.trim().toLowerCase()
    return cards.filter((card) => {
      const levelOk = level === 'all' || card.level === level
      const text = `${card.title} ${card.topic} ${card.content}`.toLowerCase()
      return levelOk && (word === '' || text.includes(word))
    })
  }, [cards, level, keyword])

  function resetFilters() {
    setLevel('all')
    setKeyword('')
  }

  return (
    <>
      <PageHeader
        title="카드 목록"
        description={status === 'success' ? `전체 ${cards.length}장 중 ${visibleCards.length}장` : null}
        action={
          <Link to="/cards/new" className="btn btn-primary">
            새 카드
          </Link>
        }
      />

      <StatusView
        status={status}
        error={error}
        onRetry={reload}
        isEmpty={cards.length === 0}
        emptyDescription="첫 카드를 만들어 보세요."
        emptyAction={
          <Link to="/cards/new" className="btn btn-primary">
            첫 카드 만들기
          </Link>
        }
      >
        <FilterBar
          level={level}
          onLevelChange={setLevel}
          keyword={keyword}
          onKeywordChange={setKeyword}
        />
        {visibleCards.length === 0 ? (
          <EmptyState
            title="조건에 맞는 카드가 없습니다."
            action={
              <Button variant="secondary" onClick={resetFilters}>
                필터 초기화
              </Button>
            }
          />
        ) : (
          <CardList cards={visibleCards} />
        )}
      </StatusView>
    </>
  )
}

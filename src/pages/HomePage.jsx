import { Link } from 'react-router-dom'
import CardList from '../components/CardList.jsx'
import StatusView from '../components/StatusView.jsx'
import { useCards } from '../hooks/useCards.js'

// 홈(/): 서비스 소개 + 최근 카드 3장
export default function HomePage() {
  const { cards, status, error, reload } = useCards()
  const recentCards = cards.slice(0, 3)

  return (
    <>
      <section className="hero">
        <h1>배운 것을 한 장씩, 수업 카드로</h1>
        <p>
          오늘 배운 개념을 카드 한 장으로 정리해 두면, 다음에 누군가에게 설명할 때 그대로 꺼내 쓸 수
          있습니다.
        </p>
        <div className="hero-actions">
          <Link to="/cards/new" className="btn btn-primary">
            새 카드 만들기
          </Link>
          <Link to="/cards" className="btn btn-secondary">
            카드 전체 보기
          </Link>
        </div>
      </section>

      <section>
        <h2 className="section-title">최근 카드</h2>
        <StatusView
          status={status}
          error={error}
          onRetry={reload}
          isEmpty={recentCards.length === 0}
          emptyTitle="아직 카드가 없습니다."
          emptyDescription="첫 카드를 만들어 보세요."
          emptyAction={
            <Link to="/cards/new" className="btn btn-primary">
              첫 카드 만들기
            </Link>
          }
        >
          <CardList cards={recentCards} />
        </StatusView>
      </section>
    </>
  )
}

import { memo } from 'react'
import { Link } from 'react-router-dom'
import Badge from './Badge.jsx'
import { formatDate, levelLabel } from '../lib/cardRules.js'

// 카드 한 장의 요약 모습.
// preview가 true면 링크 없이 모양만 보여 준다(폼의 미리보기에서 사용).
// memo: 받은 props가 그대로면 다시 그리지 않는다(검색어를 칠 때 안 바뀐 카드는 건너뜀).
function CardItem({ card, preview = false }) {
  const body = (
    <>
      <div className="card-badges">
        <Badge tone={card.level === 'elementary' ? 'warm' : 'cool'}>{levelLabel(card.level)}</Badge>
        {card.topic && <Badge>{card.topic}</Badge>}
      </div>
      <h3 className="card-title">{card.title || '제목이 여기에 보입니다'}</h3>
      <p className="card-excerpt">{card.content || '내용이 여기에 보입니다.'}</p>
      {card.created_at && <p className="card-date">{formatDate(card.created_at)}</p>}
    </>
  )

  if (preview) return <article className="card">{body}</article>

  return (
    <article className="card card-clickable">
      <Link to={`/cards/${card.id}`} className="card-link">
        {body}
      </Link>
    </article>
  )
}

export default memo(CardItem)

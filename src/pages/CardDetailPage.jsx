import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import ConfirmBox from '../components/ConfirmBox.jsx'
import StatusView from '../components/StatusView.jsx'
import { useCard } from '../hooks/useCard.js'
import { useToast } from '../hooks/useToast.js'
import { deleteCard } from '../lib/cardsApi.js'
import { formatDate, levelLabel } from '../lib/cardRules.js'

// 상세(/cards/:id)
export default function CardDetailPage() {
  const { id } = useParams() // 주소의 :id 자리에 들어온 값
  const navigate = useNavigate()
  const { showToast } = useToast()
  const { card, status, error, reload } = useCard(id)

  const [confirming, setConfirming] = useState(false) // 삭제 확인 상자를 열었는가
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState(null)

  async function handleDelete() {
    setDeleting(true)
    setDeleteError(null)
    try {
      await deleteCard(id)
      showToast('카드를 삭제했습니다.')
      navigate('/cards') // 삭제 후 목록으로 이동 → 목록이 새로 불러와진다
    } catch (err) {
      setDeleteError(err.message)
      setDeleting(false)
    }
  }

  return (
    <StatusView
      status={status}
      error={error}
      onRetry={reload}
      isEmpty={!card}
      emptyTitle="카드를 찾을 수 없습니다."
      emptyDescription="삭제되었거나 주소가 잘못되었습니다."
      emptyAction={
        <Link to="/cards" className="btn btn-secondary">
          목록으로
        </Link>
      }
    >
      {card && (
        <article className="detail">
          <Link to="/cards" className="back-link">
            ← 목록으로
          </Link>
          <div className="card-badges">
            <Badge tone={card.level === 'elementary' ? 'warm' : 'cool'}>
              {levelLabel(card.level)}
            </Badge>
            {card.topic && <Badge>{card.topic}</Badge>}
          </div>
          <h1>{card.title}</h1>
          <p className="card-date">{formatDate(card.created_at)} 작성</p>
          <p className="detail-content">{card.content}</p>

          {deleteError && (
            <div className="form-alert" role="alert">
              삭제에 실패했습니다. 다시 시도하세요. ({deleteError})
            </div>
          )}

          {confirming ? (
            <ConfirmBox
              message="이 카드를 삭제할까요? 되돌릴 수 없습니다."
              confirmLabel="삭제"
              loading={deleting}
              onConfirm={handleDelete}
              onCancel={() => setConfirming(false)}
            />
          ) : (
            <div className="detail-actions">
              <Link to={`/cards/${card.id}/edit`} className="btn btn-primary">
                수정
              </Link>
              <Button variant="danger" onClick={() => setConfirming(true)}>
                삭제
              </Button>
            </div>
          )}
        </article>
      )}
    </StatusView>
  )
}

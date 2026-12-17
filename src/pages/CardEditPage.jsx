import { Link, useNavigate, useParams } from 'react-router-dom'
import CardForm from '../components/CardForm.jsx'
import PageHeader from '../components/PageHeader.jsx'
import StatusView from '../components/StatusView.jsx'
import { useCard } from '../hooks/useCard.js'
import { useToast } from '../hooks/useToast.js'
import { updateCard } from '../lib/cardsApi.js'
import { toFormValues } from '../lib/cardRules.js'

// 수정(/cards/:id/edit): 기존 카드를 불러와 폼에 채운 뒤 저장한다.
export default function CardEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { showToast } = useToast()
  const { card, status, error, reload } = useCard(id)

  async function handleUpdate(values) {
    await updateCard(id, values)
    showToast('카드를 수정했습니다.')
    navigate(`/cards/${id}`)
  }

  return (
    <>
      <PageHeader title="카드 수정" description="* 표시는 꼭 채워야 하는 칸입니다." />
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
          <CardForm
            key={card.id}
            initialValues={toFormValues(card)}
            onSubmit={handleUpdate}
            submitLabel="수정 저장"
            cancelTo={`/cards/${id}`}
          />
        )}
      </StatusView>
    </>
  )
}

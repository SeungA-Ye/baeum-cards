import { useNavigate } from 'react-router-dom'
import CardForm from '../components/CardForm.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { useToast } from '../hooks/useToast.js'
import { createCard } from '../lib/cardsApi.js'

// 등록(/cards/new)
export default function CardNewPage() {
  const navigate = useNavigate()
  const { showToast } = useToast()

  // 폼이 검증을 마친 값을 넘겨 주면: 저장 → 알림 → 새 카드 상세로 이동
  async function handleCreate(values) {
    const created = await createCard(values)
    showToast('카드를 저장했습니다.')
    navigate(`/cards/${created.id}`)
  }

  return (
    <>
      <PageHeader title="새 카드" description="* 표시는 꼭 채워야 하는 칸입니다." />
      <CardForm onSubmit={handleCreate} submitLabel="저장" cancelTo="/cards" />
    </>
  )
}

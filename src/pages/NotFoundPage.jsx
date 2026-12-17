import { Link } from 'react-router-dom'
import EmptyState from '../components/EmptyState.jsx'

// 없는 주소로 들어왔을 때
export default function NotFoundPage() {
  return (
    <EmptyState
      title="404 — 페이지를 찾을 수 없습니다."
      description="주소가 잘못되었거나 사라진 페이지입니다."
      action={
        <Link to="/" className="btn btn-primary">
          홈으로
        </Link>
      }
    />
  )
}

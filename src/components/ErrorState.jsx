import Button from './Button.jsx'

// 에러 상태. onRetry를 주면 "다시 시도" 버튼이 생긴다.
export default function ErrorState({ message, onRetry }) {
  return (
    <div className="state state-error" role="alert">
      <p className="state-title">요청에 실패했습니다. 다시 시도하세요.</p>
      {message && <p className="state-detail">{message}</p>}
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          다시 시도
        </Button>
      )}
    </div>
  )
}

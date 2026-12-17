import Button from './Button.jsx'

// "정말 할까요?"를 묻는 상자. 삭제처럼 되돌릴 수 없는 일 앞에 쓴다.
export default function ConfirmBox({ message, confirmLabel, loading, onConfirm, onCancel }) {
  return (
    <div className="confirm" role="alertdialog" aria-label={message}>
      <p>{message}</p>
      <div className="confirm-actions">
        <Button variant="danger" loading={loading} onClick={onConfirm}>
          {loading ? '처리 중…' : confirmLabel}
        </Button>
        <Button variant="secondary" disabled={loading} onClick={onCancel}>
          취소
        </Button>
      </div>
    </div>
  )
}

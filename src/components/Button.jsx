// 재사용 버튼.
// variant: 'primary' | 'secondary' | 'danger' — 모양이 달라진다.
// loading: true면 스피너를 보여 주고 누를 수 없게 막는다.
export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  loading = false,
  disabled = false,
  onClick,
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variant}`}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading && <span className="spinner spinner-small" aria-hidden="true" />}
      {children}
    </button>
  )
}

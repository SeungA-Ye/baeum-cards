// 빈 상태. action 자리에 버튼이나 링크를 넣을 수 있다.
export default function EmptyState({
  title = '표시할 데이터가 없습니다.',
  description,
  action,
}) {
  return (
    <div className="state">
      <p className="state-title">{title}</p>
      {description && <p className="state-detail">{description}</p>}
      {action}
    </div>
  )
}

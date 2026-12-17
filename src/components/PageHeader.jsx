// 페이지 맨 위의 제목 줄. action 자리에 버튼·링크를 넣을 수 있다.
export default function PageHeader({ title, description, action }) {
  return (
    <div className="page-header">
      <div>
        <h1>{title}</h1>
        {description && <p className="page-description">{description}</p>}
      </div>
      {action}
    </div>
  )
}

// 로딩 상태. 모든 페이지가 이 컴포넌트 하나를 쓴다.
export default function Loading({ text = '불러오는 중입니다…' }) {
  return (
    <div className="state" role="status">
      <span className="spinner" aria-hidden="true" />
      <p>{text}</p>
    </div>
  )
}

// 작은 이름표. tone에 따라 색이 달라진다.
export default function Badge({ children, tone = 'neutral' }) {
  return <span className={`badge badge-${tone}`}>{children}</span>
}

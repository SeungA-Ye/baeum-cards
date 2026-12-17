import Loading from './Loading.jsx'
import ErrorState from './ErrorState.jsx'
import EmptyState from './EmptyState.jsx'

// 비동기 화면의 4가지 상태를 한 곳에서 가른다.
//   loading → <Loading />,  error → <ErrorState />,  비어 있음 → <EmptyState />,  성공 → children
// 모든 핵심 페이지가 이 컴포넌트를 써서 로딩/에러/빈 상태가 같은 모양으로 나온다.
export default function StatusView({
  status,
  error,
  isEmpty = false,
  onRetry,
  loadingText,
  emptyTitle,
  emptyDescription,
  emptyAction,
  children,
}) {
  if (status === 'loading') return <Loading text={loadingText} />
  if (status === 'error') return <ErrorState message={error} onRetry={onRetry} />
  if (isEmpty) {
    return <EmptyState title={emptyTitle} description={emptyDescription} action={emptyAction} />
  }
  return children
}

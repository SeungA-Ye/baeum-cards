import PageHeader from '../components/PageHeader.jsx'

const FLOW = [
  { step: '라우팅', text: '주소 /cards 가 CardListPage 컴포넌트와 연결된다.' },
  { step: '컴포넌트', text: '페이지가 FilterBar, CardList, StatusView를 조립한다.' },
  { step: '상태', text: 'useCards 훅이 목록·로딩·에러를, 페이지가 필터 값을 가진다.' },
  { step: '이벤트', text: '필터 버튼을 누르면 setLevel이 상태를 바꾼다.' },
  { step: '렌더링', text: '바뀐 상태로 목록을 다시 계산해 화면이 바뀐다.' },
]

// 소개(/about): 이 서비스가 무엇이고 어떻게 만들어졌는지
export default function AboutPage() {
  return (
    <>
      <PageHeader title="소개" description="배움 카드는 배운 내용을 수업 카드로 모으는 작은 서비스입니다." />
      <section className="about">
        <h2 className="section-title">기능 하나가 만들어지는 흐름</h2>
        <ol className="flow">
          {FLOW.map((item) => (
            <li key={item.step}>
              <strong>{item.step}</strong>
              <span>{item.text}</span>
            </li>
          ))}
        </ol>

        <h2 className="section-title">기술 스택</h2>
        <ul className="plain-list">
          <li>React + Vite (JavaScript)</li>
          <li>React Router — 페이지 이동</li>
          <li>Supabase — 카드 데이터 저장</li>
          <li>순수 CSS · Vercel 배포</li>
        </ul>
      </section>
    </>
  )
}

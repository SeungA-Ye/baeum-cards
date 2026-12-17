import { Link, NavLink, Outlet } from 'react-router-dom'

const NAV_ITEMS = [
  { to: '/', label: '홈', end: true },
  { to: '/cards', label: '카드 목록', end: true },
  { to: '/cards/new', label: '새 카드' },
  { to: '/about', label: '소개' },
]

// 공통 레이아웃: 모든 페이지 위에 같은 헤더·네비게이션을 보여 준다.
// <Outlet /> 자리에 지금 주소에 맞는 페이지가 들어온다.
export default function Layout() {
  return (
    <div className="app">
      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="logo">
            배움 카드
          </Link>
          <nav className="nav" aria-label="주요 메뉴">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="container main">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container">배운 것을 한 장씩 수업 카드로 · React + Supabase</div>
      </footer>
    </div>
  )
}

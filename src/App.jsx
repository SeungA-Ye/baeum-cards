import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import CardListPage from './pages/CardListPage.jsx'
import CardDetailPage from './pages/CardDetailPage.jsx'
import CardNewPage from './pages/CardNewPage.jsx'
import CardEditPage from './pages/CardEditPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

// 주소(라우트)와 페이지 컴포넌트를 짝지어 주는 지도.
// Layout 안에 넣은 라우트는 모두 같은 헤더·네비게이션을 쓴다.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/cards" element={<CardListPage />} />
        <Route path="/cards/new" element={<CardNewPage />} />
        <Route path="/cards/:id" element={<CardDetailPage />} />
        <Route path="/cards/:id/edit" element={<CardEditPage />} />
        <Route path="/about" element={<AboutPage />} />
        {/* 위 어느 주소에도 맞지 않으면 Not Found */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

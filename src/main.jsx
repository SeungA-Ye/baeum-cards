import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { ToastProvider } from './context/ToastContext.jsx'
import './index.css'

// index.html의 <div id="root"> 안에 App 컴포넌트를 그린다.
// BrowserRouter: 주소(URL)에 따라 다른 페이지를 보여 주는 기능을 켠다.
// ToastProvider: 어느 페이지에서든 알림을 띄울 수 있게 전역 상태를 감싼다.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ToastProvider>
        <App />
      </ToastProvider>
    </BrowserRouter>
  </StrictMode>,
)

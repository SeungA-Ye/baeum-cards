import { createContext, useCallback, useMemo, useState } from 'react'
import Toast from '../components/Toast.jsx'

// 전역 상태(Context): 알림 목록.
// props로 한 단계씩 내려 주지 않아도, 앱 어디서든 알림을 띄울 수 있다.
export const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const removeToast = useCallback((id) => {
    setToasts((list) => list.filter((toast) => toast.id !== id))
  }, [])

  const showToast = useCallback(
    (message, type = 'success') => {
      const id = `${Date.now()}-${Math.random()}`
      setToasts((list) => [...list, { id, message, type }])
      setTimeout(() => removeToast(id), 3000) // 3초 뒤 자동으로 사라진다
    },
    [removeToast],
  )

  const value = useMemo(() => ({ showToast }), [showToast])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="toast-area" aria-live="polite">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>
    </ToastContext.Provider>
  )
}

import { useEffect, useState } from 'react'
import LoginForm from './components/auth/LoginForm.jsx'
import DashboardLayout from './components/layout/DashboardLayout.jsx'

function App() {
  const [token, setToken] = useState(null)

  useEffect(() => {
    const stored = window.localStorage.getItem('token')
    if (stored) {
      setToken(stored)
    }
  }, [])

  const handleLogin = (newToken) => {
    window.localStorage.setItem('token', newToken)
    setToken(newToken)
  }

  const handleLogout = () => {
    window.localStorage.removeItem('token')
    setToken(null)
  }

  if (!token) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950">
        <LoginForm onLogin={handleLogin} />
      </div>
    )
  }

  return <DashboardLayout token={token} onLogout={handleLogout} />
}

export default App

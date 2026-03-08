import React, { useEffect } from 'react'
import { useAuthStore } from './store'
import Login from './components/Login'
import Sidebar from './components/Sidebar'
import ChatWindow from './components/ChatWindow'

export default function App() {
  const user = useAuthStore((s) => s.user)
  const setUser = useAuthStore((s) => s.setUser)

  useEffect(() => {
    const savedUser = localStorage.getItem('chat_currentUser')
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch (e) {
        console.error('Failed to parse saved user', e)
      }
    }
  }, [setUser])

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      {user && <Sidebar />}
      <div style={{ flex: 1 }}>
        {user ? <ChatWindow /> : <Login />}
      </div>
    </div>
  )
}

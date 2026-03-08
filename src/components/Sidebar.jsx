import React, { useState, useEffect } from 'react'
import { useAuthStore } from '../store'
import UsersList from './UsersList'
import ChatRooms from './ChatRooms'

export default function Sidebar() {
  const user = useAuthStore((s) => s.user)
  const setUser = useAuthStore((s) => s.setUser)
  const [tab, setTab] = useState('chats')

  // Auto-switch to Friends tab on first login
  useEffect(() => {
    if (user) {
      setTab('users')
    }
  }, [user])

  const handleSignOut = () => {
    localStorage.removeItem('chat_currentUser')
    setUser(null)
  }

  return (
    <aside style={{ width: '320px', height: '100%', borderRight: '1px solid #334155', display: 'flex', flexDirection: 'column', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}>
      {/* Header */}
      <div style={{ padding: '16px', borderBottom: '1px solid #334155' }}>
        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img src={user.photoURL} alt="avatar" style={{ width: '48px', height: '48px', borderRadius: '50%', border: '2px solid #a855f7', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '14px', fontWeight: '600', color: '#f1f5f9', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.displayName}</div>
              <div style={{ fontSize: '12px', color: '#94a3b8', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.email}</div>
            </div>
            <button style={{ fontSize: '14px', backgroundColor: 'rgba(220, 38, 38, 0.2)', color: '#f87171', padding: '4px 8px', borderRadius: '4px', border: 'none', cursor: 'pointer' }} onClick={handleSignOut}>
              🚪
            </button>
          </div>
        ) : (
          <div style={{ fontSize: '14px', color: '#94a3b8', textAlign: 'center' }}>Not signed in</div>
        )}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', padding: '16px', borderBottom: '1px solid #334155' }}>
        <button
          onClick={() => setTab('chats')}
          style={{ flex: 1, padding: '8px 16px', borderRadius: '8px', fontWeight: '500', border: tab === 'chats' ? '1px solid rgba(59, 130, 246, 0.5)' : 'none', background: tab === 'chats' ? 'rgba(37, 99, 235, 0.4)' : 'rgba(51, 65, 85, 0.3)', color: tab === 'chats' ? '#93c5fd' : '#94a3b8', cursor: 'pointer' }}
        >
          💬 Chats
        </button>
        <button
          onClick={() => setTab('users')}
          style={{ flex: 1, padding: '8px 16px', borderRadius: '8px', fontWeight: '500', border: tab === 'users' ? '1px solid rgba(59, 130, 246, 0.5)' : 'none', background: tab === 'users' ? 'rgba(37, 99, 235, 0.4)' : 'rgba(51, 65, 85, 0.3)', color: tab === 'users' ? '#93c5fd' : '#94a3b8', cursor: 'pointer' }}
        >
          👥 Friends
        </button>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflow: 'hidden' }}>
        {tab === 'chats' ? <ChatRooms /> : <UsersList />}
      </div>
    </aside>
  )
}

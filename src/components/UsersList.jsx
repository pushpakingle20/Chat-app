import React, { useEffect, useState } from 'react'
import { useAuthStore } from '../store'
import { useChatStore } from '../store'

const getStoredUsers = () => {
  const users = localStorage.getItem('chat_users')
  return users ? JSON.parse(users) : []
}

const DEMO_USERS = [
  { uid: 'user-1', displayName: 'Alice', email: 'alice@example.com', photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alice', status: 'online' },
  { uid: 'user-2', displayName: 'Bob', email: 'bob@example.com', photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=bob', status: 'online' },
  { uid: 'user-3', displayName: 'Charlie', email: 'charlie@example.com', photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=charlie', status: 'online' },
]

export default function UsersList() {
  const user = useAuthStore((s) => s.user)
  const currentRoom = useChatStore((s) => s.currentRoom)
  const setCurrentRoom = useChatStore((s) => s.setCurrentRoom)
  const [registeredUsers, setRegisteredUsers] = useState([])

  useEffect(() => {
    const users = getStoredUsers()
    setRegisteredUsers(users)
  }, [user])

  const currentUser = {
    uid: user.uid,
    displayName: user.displayName || 'You',
    email: user.email,
    photoURL: user.photoURL,
    status: 'online',
  }

  const allUsers = [currentUser, ...registeredUsers, ...DEMO_USERS]

  useEffect(() => {
    const otherUsers = allUsers.filter(u => u.uid !== user.uid)
    if (!currentRoom && otherUsers.length > 0) {
      const roomId = [user.uid, otherUsers[0].uid].sort().join('-')
      const room = {
        id: roomId,
        name: otherUsers[0].displayName,
        type: 'dm',
        participants: [user, otherUsers[0]],
        lastMessage: null,
        avatar: otherUsers[0].photoURL
      }
      setCurrentRoom(room)
    }
  }, [currentRoom, setCurrentRoom, user, allUsers])

  const handleSelectUser = (selectedUser) => {
    if (selectedUser.uid === user.uid) return
    const roomId = [user.uid, selectedUser.uid].sort().join('-')
    const room = {
      id: roomId,
      name: selectedUser.displayName,
      type: 'dm',
      participants: [user, selectedUser],
      lastMessage: null,
      avatar: selectedUser.photoURL
    }
    setCurrentRoom(room)
  }

  return (
    <div style={{ padding: '10px' }}>
      <h3 style={{ fontSize: '12px', color: '#666', marginBottom: '10px' }}>DIRECT MESSAGES</h3>
      {allUsers.map((u) => (
        <button
          key={u.uid}
          onClick={() => handleSelectUser(u)}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px', width: '100%', background: currentRoom?.id === [user.uid, u.uid].sort().join('-') ? '#ddd' : 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left' }}
        >
          <img src={u.photoURL} alt={u.displayName} style={{ width: '28px', height: '28px', borderRadius: '50%' }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '14px' }}>{u.displayName}</div>
            <div style={{ fontSize: '11px', color: '#666' }}>{u.email}</div>
          </div>
        </button>
      ))}
    </div>
  )
}

import React, { useState, useEffect } from 'react'
import { useAuthStore } from '../store'
import { useChatStore } from '../store'

export default function ChatRooms() {
  const user = useAuthStore((s) => s.user)
  const currentRoom = useChatStore((s) => s.currentRoom)
  const setCurrentRoom = useChatStore((s) => s.setCurrentRoom)
  const [showCreateGroup, setShowCreateGroup] = useState(false)

  // Auto-select first room on mount if none selected
  useEffect(() => {
    if (!currentRoom && DEMO_ROOMS.length > 0) {
      setCurrentRoom(DEMO_ROOMS[0])
    }
  }, [currentRoom, setCurrentRoom])

  // Demo chat rooms
  const DEMO_ROOMS = [
    {
      id: 'group-1',
      name: '🚀 Project Team',
      type: 'group',
      participants: [
        { uid: 'demo-user', displayName: 'You', photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=demo' },
        { uid: 'user-1', displayName: 'Alice', photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alice' },
        { uid: 'user-2', displayName: 'Bob', photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=bob' },
      ],
      lastMessage: 'Great work on the sprint!',
      unread: 0
    },
    {
      id: 'group-2',
      name: '👨‍💻 Developers',
      type: 'group',
      participants: [
        { uid: 'demo-user', displayName: 'You', photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=demo' },
        { uid: 'user-3', displayName: 'Charlie', photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=charlie' },
        { uid: 'user-5', displayName: 'Eve', photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=eve' },
      ],
      lastMessage: 'Let\'s discuss the new API',
      unread: 2
    },
  ]

  const handleSelectRoom = (room) => {
    setCurrentRoom(room)
    setShowCreateGroup(false)
  }

  const handleCreateGroup = () => {
    const newGroup = {
      id: 'group-' + Date.now(),
      name: '💬 New Group',
      type: 'group',
      participants: [user],
      lastMessage: null,
      unread: 0
    }
    handleSelectRoom(newGroup)
  }

  return (
    <div style={{ flex: 1, overflow: 'auto' }}>
      <div style={{ padding: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Channels</h3>
          <button
            onClick={handleCreateGroup}
            style={{ fontSize: '12px', backgroundColor: 'rgba(37, 99, 235, 0.3)', color: '#60a5fa', padding: '4px 8px', borderRadius: '4px', border: 'none', cursor: 'pointer' }}
            title="Create new group"
          >
            ➕
          </button>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {DEMO_ROOMS.map((room) => (
            <button
              key={room.id}
              onClick={() => handleSelectRoom(room)}
              style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', borderRadius: '8px', border: 'none', background: currentRoom?.id === room.id ? 'rgba(37, 99, 235, 0.4)' : 'transparent', cursor: 'pointer', textAlign: 'left' }}
            >
              <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'linear-gradient(to bottom right, #3b82f6, #9333ea)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '600', fontSize: '14px', flexShrink: 0 }}>
                {room.name[0]}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '14px', fontWeight: '500', color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{room.name}</div>
                <div style={{ fontSize: '12px', color: '#9ca3af', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{room.lastMessage || 'No messages yet'}</div>
              </div>
              {room.unread > 0 && (
                <div style={{ backgroundColor: '#ef4444', color: 'white', fontSize: '12px', borderRadius: '50%', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '600' }}>
                  {room.unread}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

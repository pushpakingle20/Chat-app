import React, { useEffect, useRef, useState } from 'react'
import { useAuthStore } from '../store'
import { useChatStore } from '../store'
import Message from './Message'

export default function ChatWindow() {
  const user = useAuthStore((s) => s.user)
  const currentRoom = useChatStore((s) => s.currentRoom)
  const messages = useChatStore((s) => s.messages[currentRoom?.id] || [])
  const addMessage = useChatStore((s) => s.addMessage)
  const updateMessage = useChatStore((s) => s.updateMessage)
  const deleteMessageForMe = useChatStore((s) => s.deleteMessageForMe)
  const deleteMessageForEveryone = useChatStore((s) => s.deleteMessageForEveryone)
  const [text, setText] = useState('')
  const endRef = useRef()

  useEffect(() => {
    if (!currentRoom) return
    const storedMessages = localStorage.getItem(`room-${currentRoom.id}`)
    const roomMessages = storedMessages ? JSON.parse(storedMessages) : []
    roomMessages.forEach(m => addMessage(currentRoom.id, m))
  }, [currentRoom, addMessage])

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const onSend = (e) => {
    e.preventDefault()
    if (!text.trim() || !user || !currentRoom) return
    const newMsg = {
      id: Date.now().toString(),
      text: text.trim(),
      uid: user.uid,
      displayName: user.displayName,
      photoURL: user.photoURL,
      createdAt: { toDate: () => new Date() }
    }
    addMessage(currentRoom.id, newMsg)
    const storedMessages = JSON.parse(localStorage.getItem(`room-${currentRoom.id}`) || '[]')
    localStorage.setItem(`room-${currentRoom.id}`, JSON.stringify([...storedMessages, newMsg]))
    setText('')
  }

  if (!currentRoom) {
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%', background: 'linear-gradient(to bottom, #1e293b, #0f172a)', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>💬</div>
          <p style={{ color: '#94a3b8', fontSize: '18px' }}>Select a chat to start messaging</p>
        </div>
      </div>
    )
  }

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%', background: 'linear-gradient(to bottom, #1e293b, #0f172a)' }}>
      {/* Header */}
      <div style={{ padding: '16px', borderBottom: '1px solid #334155', backgroundColor: 'rgba(30, 41, 59, 0.5)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'linear-gradient(to bottom right, #3b82f6, #9333ea)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '600' }}>
              {currentRoom.name[0]}
            </div>
            <div style={{ flex: 1 }}>
              <h2 style={{ fontWeight: '600', color: '#f1f5f9' }}>{currentRoom.name}</h2>
              <p style={{ fontSize: '12px', color: '#94a3b8' }}>
                {currentRoom.type === 'group' 
                  ? `${currentRoom.participants?.length || 0} members`
                  : currentRoom.participants?.[1]?.email}
              </p>
            </div>
          </div>
          {/* Online Participants */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            {currentRoom.participants?.slice(0, 5).map((p, i) => (
              <div key={p.uid} style={{ position: 'relative', zIndex: 5 - i, marginLeft: i > 0 ? '-8px' : '0' }}>
                <img 
                  src={p.photoURL} 
                  alt={p.displayName} 
                  title={p.displayName}
                  style={{ width: '28px', height: '28px', borderRadius: '50%', border: '2px solid #1e293b' }} 
                />
                <div style={{ position: 'absolute', bottom: '-2px', right: '-2px', width: '10px', height: '10px', backgroundColor: '#22c55e', borderRadius: '50%', border: '2px solid #1e293b' }} />
              </div>
            ))}
            {currentRoom.participants?.length > 5 && (
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#475569', border: '2px solid #1e293b', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', color: 'white', marginLeft: '-8px' }}>
                +{currentRoom.participants.length - 5}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflow: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {messages.length === 0 ? (
          <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>{currentRoom.type === 'group' ? '👥' : '💬'}</div>
              <p style={{ color: '#94a3b8', fontSize: '14px' }}>No messages yet. Start the conversation!</p>
            </div>
          </div>
        ) : (
          messages.map((m) => (
            <Message 
              key={m.id} 
              msg={m} 
              me={user && m.uid === user.uid}
              roomId={currentRoom.id}
              onEdit={updateMessage}
              onDeleteForMe={deleteMessageForMe}
              onDeleteForEveryone={deleteMessageForEveryone}
            />
          ))
        )}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <form onSubmit={onSend} style={{ padding: '24px', borderTop: '1px solid #334155', backgroundColor: 'rgba(30, 41, 59, 0.5)' }}>
        <div style={{ display: 'flex', gap: '12px' }}>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            style={{ flex: 1, padding: '12px', borderRadius: '8px', backgroundColor: '#334155', border: '1px solid #475569', color: '#f1f5f9' }}
            placeholder="Type your message..."
          />
          <button style={{ padding: '12px 24px', background: 'linear-gradient(to right, #2563eb, #9333ea)', color: 'white', borderRadius: '8px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px' }}>
            ✈️ Send
          </button>
        </div>
      </form>
    </div>
  )
}


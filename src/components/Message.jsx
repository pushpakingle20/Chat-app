import React, { useState } from 'react'
import { useAuthStore } from '../store'

export default function Message({ msg, me, roomId, onEdit, onDeleteForMe, onDeleteForEveryone }) {
  const [showMenu, setShowMenu] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(msg.text)

  const handleSaveEdit = () => {
    if (editText.trim()) {
      onEdit(roomId, msg.id, editText.trim())
      setIsEditing(false)
    }
  }

  const handleDelete = (forEveryone = false) => {
    if (forEveryone) {
      onDeleteForEveryone(roomId, msg.id)
    } else {
      onDeleteForMe(roomId, msg.id)
    }
    setShowMenu(false)
  }

  return (
    <div style={{ display: 'flex', flexDirection: me ? 'row-reverse' : 'row', gap: '12px', alignItems: 'flex-start' }}>
      <img 
        src={msg.photoURL} 
        alt={msg.displayName} 
        style={{ width: '36px', height: '36px', borderRadius: '50%', flexShrink: 0 }} 
      />
      <div style={{ maxWidth: '70%' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <span style={{ fontWeight: '600', color: '#f1f5f9', fontSize: '14px' }}>{msg.displayName}</span>
          <span style={{ color: '#64748b', fontSize: '12px' }}>
            {msg.createdAt?.toDate ? msg.createdAt.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
          </span>
          {msg.edited && <span style={{ color: '#64748b', fontSize: '10px', fontStyle: 'italic' }}>(edited)</span>}
        </div>
        
        {isEditing ? (
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              style={{ padding: '8px 12px', borderRadius: '8px', backgroundColor: '#334155', border: '1px solid #475569', color: '#f1f5f9' }}
            />
            <button onClick={handleSaveEdit} style={{ padding: '8px 12px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>Save</button>
            <button onClick={() => setIsEditing(false)} style={{ padding: '8px 12px', backgroundColor: '#475569', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>Cancel</button>
          </div>
        ) : (
          <div style={{ position: 'relative' }}>
            <p style={{ 
              padding: '10px 14px', 
              borderRadius: me ? '16px 16px 4px 16px' : '16px 16px 16px 4px', 
              backgroundColor: me ? '#2563eb' : '#334155', 
              color: '#f1f5f9',
              fontSize: '14px',
              lineHeight: '1.5',
              wordBreak: 'break-word'
            }}>
              {msg.deletedForMe ? <em style={{ color: '#64748b' }}>This message was deleted</em> : msg.text}
            </p>
            
            {me && !msg.deletedForMe && (
              <button 
                onClick={() => setShowMenu(!showMenu)}
                style={{ 
                  position: 'absolute', 
                  top: '-8px', 
                  right: me ? 'auto' : '-8px', 
                  left: me ? '-8px' : 'auto',
                  width: '24px', 
                  height: '24px', 
                  borderRadius: '50%', 
                  backgroundColor: '#475569', 
                  border: 'none', 
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                ⋯
              </button>
            )}
            
            {showMenu && (
              <div style={{ 
                position: 'absolute', 
                top: '20px', 
                right: me ? 'auto' : '0', 
                left: me ? '0' : 'auto',
                backgroundColor: '#1e293b', 
                border: '1px solid #334155', 
                borderRadius: '8px', 
                padding: '4px',
                zIndex: 10,
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}>
                <button 
                  onClick={() => { setIsEditing(true); setShowMenu(false); }}
                  style={{ display: 'block', width: '100%', padding: '8px 16px', backgroundColor: 'transparent', border: 'none', color: '#f1f5f9', cursor: 'pointer', textAlign: 'left', fontSize: '14px' }}
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(false)}
                  style={{ display: 'block', width: '100%', padding: '8px 16px', backgroundColor: 'transparent', border: 'none', color: '#f1f5f9', cursor: 'pointer', textAlign: 'left', fontSize: '14px' }}
                >
                  Delete for me
                </button>
                <button 
                  onClick={() => handleDelete(true)}
                  style={{ display: 'block', width: '100%', padding: '8px 16px', backgroundColor: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer', textAlign: 'left', fontSize: '14px' }}
                >
                  Delete for everyone
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}


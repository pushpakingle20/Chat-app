import React, { useState } from 'react'
import { useAuthStore } from '../store'

const getStoredUsers = () => {
  const users = localStorage.getItem('chat_users')
  return users ? JSON.parse(users) : []
}

const saveUser = (user) => {
  const users = getStoredUsers()
  const existing = users.find(u => u.email === user.email)
  if (!existing) {
    users.push(user)
    localStorage.setItem('chat_users', JSON.stringify(users))
  }
  localStorage.setItem('chat_currentUser', JSON.stringify(user))
}

export default function Login() {
  const setUser = useAuthStore((s) => s.setUser)
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!email || !password) {
      setError('Please fill all fields')
      return
    }

    if (!isLogin && !name) {
      setError('Please enter your name')
      return
    }

    if (isLogin) {
      const users = getStoredUsers()
      const user = users.find(u => u.email === email && u.password === password)
      if (user) {
        saveUser(user)
        setUser({ uid: user.uid, displayName: user.displayName, email: user.email, photoURL: user.photoURL })
      } else {
        setError('Invalid email or password')
      }
    } else {
      const users = getStoredUsers()
      const existing = users.find(u => u.email === email)
      if (existing) {
        setError('Email already registered')
        return
      }
      const newUser = {
        uid: 'user-' + Date.now(),
        email, password, displayName: name,
        photoURL: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(email)}`
      }
      saveUser(newUser)
      setUser({ uid: newUser.uid, displayName: newUser.displayName, email: newUser.email, photoURL: newUser.photoURL })
    }
  }

  const handleDemoLogin = () => {
    const demoUser = { uid: 'demo-user-123', displayName: 'Demo User', email: 'demo@example.com', photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=demo' }
    saveUser(demoUser)
    setUser(demoUser)
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
      {/* Login Card */}
      <div style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: '448px', margin: '16px' }}>
        <div style={{ padding: '32px', position: 'relative', backgroundColor: 'rgba(30, 41, 59, 0.8)', borderRadius: '16px', border: '1px solid rgba(51, 65, 85, 0.5)' }}>
          {/* Logo/Title */}
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '64px', height: '64px', marginBottom: '16px', borderRadius: '16px', background: 'linear-gradient(to bottom right, #8b5cf6, #a855f7, #ec4899)' }}>
              <span style={{ fontSize: '24px' }}>💬</span>
            </div>
            <h1 style={{ fontSize: '36px', fontWeight: 'bold', background: 'linear-gradient(to right, #a78bfa, #c084fc, #f472b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              ChatWave
            </h1>
            <p style={{ marginTop: '8px', color: '#94a3b8', fontSize: '14px' }}>
              {isLogin ? 'Welcome back! Ready to chat?' : 'Join the conversation today'}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {!isLogin && (
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: '#cbd5e1', marginBottom: '8px', marginLeft: '4px' }}>Full Name</label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}>👤</span>
                  <input 
                    type="text" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                    style={{ width: '100%', paddingLeft: '48px', paddingRight: '16px', padding: '14px', backgroundColor: 'rgba(15, 23, 42, 0.5)', border: '1px solid rgba(71, 85, 105, 0.5)', borderRadius: '12px', color: '#f1f5f9', placeholderColor: '#64748b' }}
                    placeholder="Enter your name"
                  />
                </div>
              </div>
            )}
            
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: '#cbd5e1', marginBottom: '8px', marginLeft: '4px' }}>Email Address</label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}></span>
                <input 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  style={{ width: '100%', paddingLeft: '48px', paddingRight: '16px', padding: '14px', backgroundColor: 'rgba(15, 23, 42, 0.5)', border: '1px solid rgba(71, 85, 105, 0.5)', borderRadius: '12px', color: '#f1f5f9', placeholderColor: '#64748b' }}
                  placeholder="your@email.com"
                />
              </div>
            </div>
            
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: '#cbd5e1', marginBottom: '8px', marginLeft: '4px' }}>Password</label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}></span>
                <input 
                  type="password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  style={{ width: '100%', paddingLeft: '48px', paddingRight: '16px', padding: '14px', backgroundColor: 'rgba(15, 23, 42, 0.5)', border: '1px solid rgba(71, 85, 105, 0.5)', borderRadius: '12px', color: '#f1f5f9', placeholderColor: '#64748b' }}
                  placeholder="••••••••"
                />
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div style={{ padding: '12px', backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', color: '#f87171', borderRadius: '12px', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>⚠️</span>
                <span>{error}</span>
              </div>
            )}

            {/* Submit Button */}
            <button 
              type="submit" 
              style={{ width: '100%', padding: '14px', background: 'linear-gradient(to right, #7c3aed, #9333ea, #db2777)', color: 'white', borderRadius: '12px', fontWeight: '600', position: 'relative', overflow: 'hidden' }}
            >
              {isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          {/* Toggle Link */}
          <div style={{ marginTop: '24px', textAlign: 'center' }}>
            <button 
              onClick={() => { setIsLogin(!isLogin); setError('') }} 
              style={{ backgroundColor: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: '14px' }}
            >
              <span>{isLogin ? "Don't have an account?" : 'Already have an account?'}</span>
              <span style={{ marginLeft: '4px', color: '#a78bfa', fontWeight: '500' }}>{isLogin ? 'Sign up' : 'Sign in'}</span>
            </button>
          </div>

          {/* Divider */}
          <div style={{ marginTop: '24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ flex: 1, height: '1px', backgroundColor: '#334155' }} />
            <span style={{ color: '#64748b', fontSize: '12px' }}>or</span>
            <div style={{ flex: 1, height: '1px', backgroundColor: '#334155' }} />
          </div>

          {/* Demo Button */}
          <div style={{ marginTop: '16px' }}>
            <button 
              style={{ width: '100%', padding: '14px', backgroundColor: 'rgba(15, 23, 42, 0.5)', border: '1px solid rgba(71, 85, 105, 0.5)', color: '#cbd5e1', borderRadius: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
              onClick={handleDemoLogin}
            >
              <span style={{ fontSize: '18px' }}>🚀</span>
              <span>Try Demo Mode</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <p style={{ textAlign: 'center', marginTop: '24px', color: '#64748b', fontSize: '12px' }}>
          By continuing, you agree to our Terms & Privacy Policy
        </p>
      </div>
    </div>
  )
}


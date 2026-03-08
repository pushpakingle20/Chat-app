import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth'
import { getFirestore, collection, addDoc, query, orderBy, serverTimestamp, limit, onSnapshot } from 'firebase/firestore'

const REQUIRED_ENV = [
  'VITE_FIREBASE_API_KEY',
  'VITE_FIREBASE_AUTH_DOMAIN',
  'VITE_FIREBASE_PROJECT_ID',
  'VITE_FIREBASE_STORAGE_BUCKET',
  'VITE_FIREBASE_MESSAGING_SENDER_ID',
  'VITE_FIREBASE_APP_ID',
]

function checkEnv() {
  const missing = REQUIRED_ENV.filter((k) => !import.meta.env[k])
  if (missing.length) {
    return false // Return false instead of throwing error - enables demo mode
  }
  return true
}

const hasValidEnv = checkEnv()

// Demo mode when Firebase credentials are not configured
export const isDemoMode = !hasValidEnv

let app, auth, provider, db, messagesCollection

if (hasValidEnv) {
  const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
  }

  app = initializeApp(firebaseConfig)
  auth = getAuth(app)
  provider = new GoogleAuthProvider()
  db = getFirestore(app)
  messagesCollection = collection(db, 'messages')
} else {
  // Dummy exports for demo mode
  auth = { currentUser: null }
  provider = new GoogleAuthProvider()
}

export { auth, provider }

// Email/password helpers
export const createUserWithEmail = async (email, password) => {
  if (!hasValidEnv) {
    // demo mode, just pretend
    return { user: { uid: 'demo-'+email, email, displayName: email.split('@')[0] } }
  }
  const { createUserWithEmailAndPassword } = await import('firebase/auth')
  return createUserWithEmailAndPassword(auth, email, password)
}

export const signInWithEmail = async (email, password) => {
  if (!hasValidEnv) {
    // demo: accept any credentials
    return { user: { uid: 'demo-'+email, email, displayName: email.split('@')[0] } }
  }
  const { signInWithEmailAndPassword } = await import('firebase/auth')
  return signInWithEmailAndPassword(auth, email, password)
}

export const signInWithGoogle = async () => {
  if (!hasValidEnv) {
    // In demo mode, just return successfully - UI handles demo login
    return { user: null }
  }
  return signInWithPopup(auth, provider)
}

export const signOutUser = async () => {
  if (!hasValidEnv) return
  return signOut(auth)
}

export const sendMessage = async ({ text, uid, displayName, photoURL, roomId }) => {
  // In demo mode, messages are stored in local state (handled by ChatWindow component)
  if (!hasValidEnv) {
    return
  }
  await addDoc(messagesCollection, {
    text,
    uid,
    displayName,
    photoURL,
    roomId,
    createdAt: serverTimestamp(),
  })
}

export const subscribeMessages = (cb) => {
  if (!hasValidEnv) {
    // In demo mode, return demo messages
    const demoMessages = [
      {
        id: '1',
        text: 'Welcome to the demo chat! 👋',
        uid: 'demo-bot',
        displayName: 'Chat Bot',
        photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=bot',
        createdAt: { toDate: () => new Date(Date.now() - 60000) }
      },
      {
        id: '2',
        text: 'This is a real-time chat app built with React, Firebase, Zustand, and Tailwind CSS.',
        uid: 'demo-bot',
        displayName: 'Chat Bot',
        photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=bot',
        createdAt: { toDate: () => new Date(Date.now() - 30000) }
      }
    ]
    cb(demoMessages)
    return () => {}
  }
  const q = query(messagesCollection, orderBy('createdAt'), limit(500))
  return onSnapshot(q, (snap) => {
    const msgs = []
    snap.forEach((d) => msgs.push({ id: d.id, ...d.data() }))
    cb(msgs)
  })
}

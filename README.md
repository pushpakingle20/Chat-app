# 🚀 Realtime Chat App

A modern **Realtime Chat Application** built using **React, Firebase, Zustand, and Vite**.
This app allows users to authenticate, view active users, and send realtime messages in a clean chat interface similar to WhatsApp or Slack.

---

# ✨ Features

* 🔐 Firebase Authentication (Login)
* 💬 Realtime Messaging with Firebase
* 👥 Users List
* 🧑 Sidebar Navigation
* ⚡ Fast State Management using Zustand
* 📡 Live Chat Updates
* 🎨 Modern Chat UI
* 📱 Responsive Layout

---


---

# 🛠 Tech Stack

### Frontend

* React
* Vite
* Zustand
* UnoCSS

### Backend / Services

* Firebase Authentication
* Firebase Firestore
* Firebase Hosting

---

# 📁 Project Structure

```
REALTIME-CHAT
│
├── src
│   ├── components
│   │   ├── ChatRooms.jsx
│   │   ├── ChatWindow.jsx
│   │   ├── Login.jsx
│   │   ├── Message.jsx
│   │   ├── Sidebar.jsx
│   │   └── UsersList.jsx
│   │
│   ├── App.jsx
│   ├── firebase.js
│   ├── main.jsx
│   ├── store.js
│   └── index.css
│
├── Screenshot
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

# ⚙️ Installation

Clone the repository

```
git clone https://github.com/yourusername/realtime-chat.git
```

Go to project folder

```
cd realtime-chat
```

Install dependencies

```
npm install
```

Run the development server

```
npm run dev
```

---

# 🔑 Firebase Setup

Create a Firebase project and enable:

* Authentication → Email/Password
* Firestore Database

Then update:

```
src/firebase.js
```

Example:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "PROJECT.firebaseapp.com",
  projectId: "PROJECT_ID",
  storageBucket: "PROJECT.appspot.com",
  messagingSenderId: "XXXX",
  appId: "XXXX"
};
```

---

# 🌍 Deployment

Build project

```
npm run build
```

Deploy using Firebase

```
firebase deploy
```

---

# 👨‍💻 Author

Developed by Pushpak Ingle 

GitHub
https://github.com/pushpakingle20

---
Live URL 

https://realtime-chat-4d89c.web.app/


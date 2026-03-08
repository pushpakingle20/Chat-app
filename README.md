# Realtime Chat

This is a minimal realtime chat built with React, Vite, Firebase (Auth + Firestore + Hosting), Zustand, and Tailwind CSS.

Quick start:

1. Copy `.env.example` to `.env` and fill in your Firebase config values.
2. Install dependencies:

```bash
cd realtime-chat
npm install
```

3. Run locally:

```bash
npm run dev
```

4. Build & deploy to Firebase Hosting:

```bash
npm run build
# make sure you're logged in and project is selected
firebase deploy --only hosting
```

Note: You must run `firebase init` in this folder (or set the project id in `.firebaserc`) to connect to your Firebase project.

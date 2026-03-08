import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import 'virtual:uno.css'
import './index.css'

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function renderErrorToDOM(err) {
  const root = document.getElementById('root')
  if (!root) return console.error('No #root found', err)
  const msg = err && (err.stack || err.message || String(err))
  root.innerHTML = `<div style="padding:24px;font-family:system-ui,Segoe UI,Roboto,Helvetica,Arial;color:#111;background:#fff;">` +
    `<h2 style="color:#b91c1c;margin:0 0 12px">Runtime error</h2>` +
    `<pre style="white-space:pre-wrap;background:#fee2e2;border:1px solid #fecaca;padding:12px;border-radius:6px;color:#7f1d1d">${escapeHtml(msg)}</pre>` +
    `</div>`
  console.error(err)
}

window.addEventListener('error', (e) => {
  renderErrorToDOM(e.error || e.message || e)
})
window.addEventListener('unhandledrejection', (e) => {
  renderErrorToDOM(e.reason || e)
})

try {
  createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  )
} catch (err) {
  renderErrorToDOM(err)
}

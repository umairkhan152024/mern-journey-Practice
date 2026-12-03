// ═══════════════════════════════════════
//  MAIN.JSX — Entry point created by Vite
//  Mounts <App /> into the #root div of index.html.
//  StrictMode runs extra checks in development only.
// ═══════════════════════════════════════

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'
import initSmoothScroll from './utils/smoothScroll'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

// initialize smooth scrolling (no-op on servers / reduced-motion)
if (typeof window !== 'undefined') initSmoothScroll()

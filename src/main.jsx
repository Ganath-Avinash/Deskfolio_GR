import React from 'react'
import { createRoot } from 'react-dom/client'
import Lenis from 'lenis'
import App from './App.jsx'
import 'lenis/dist/lenis.css'
import './styles.css'

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
if (!reduceMotion) {
  const lenis = new Lenis({ autoRaf: true })
  window.__lenis = lenis
}

createRoot(document.getElementById('root')).render(<App />)

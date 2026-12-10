import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles/global.css'

// Selalu mulai dari paling atas saat dimuat ulang (browser biasanya mengembalikan posisi scroll lama,
// yang membuat hero terlihat setengah memudar karena parallax-nya sudah berjalan)
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
window.scrollTo(0, 0)

createRoot(document.getElementById('root')).render(<App />)

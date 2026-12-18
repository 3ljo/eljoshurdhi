import { MotionConfig } from 'motion/react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/sofia-sans'
import '@fontsource/young-serif'
import './style.css'
import App from './App'

createRoot(document.getElementById('root')).render(
  <MotionConfig reducedMotion="user" transition={{ type: 'spring', stiffness: 260, damping: 28 }}>
    <App />
  </MotionConfig>,
)

import { motion } from 'motion/react'

// The waiter is an AI, and looks like one: a robot in a bow tie.
const blink = { animate: { scaleY: [1, 1, 0.1, 1] }, transition: { duration: 3.6, times: [0, 0.93, 0.965, 1], repeat: Infinity } }

// Full figure for the welcome, carrying the dome.
export function Robot() {
  return (
    <svg className="robot" viewBox="0 0 250 190" aria-hidden="true">
      <g fill="var(--ink)">
        <path d="M30 190v-12a34 34 0 0 1 34-34h46a34 34 0 0 1 34 34v12z" />
        <path d="M128 164q46 14 62-38" fill="none" stroke="var(--ink)" strokeWidth="15" strokeLinecap="round" />
        <path d="M87 30V14" stroke="var(--ink)" strokeWidth="6" strokeLinecap="round" />
        <rect x="14" y="66" width="14" height="34" rx="7" /><rect x="146" y="66" width="14" height="34" rx="7" />
        <rect x="26" y="28" width="122" height="106" rx="36" />
      </g>
      <circle cx="87" cy="11" r="8" fill="var(--tomato)" />
      <rect x="40" y="46" width="94" height="66" rx="24" fill="#fff" />
      <motion.g fill="var(--ink)" {...blink}><circle cx="68" cy="74" r="8.500" /><circle cx="106" cy="74" r="8.500" /></motion.g>
      <path d="M74 92q13 10 26 0" fill="none" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" />
      <path d="M87 152l-23-12v24zM87 152l23-12v24z" fill="var(--tomato)" stroke="var(--tomato)" strokeWidth="4" strokeLinejoin="round" />
      <motion.g style={{ originX: 0.5, originY: 1 }} animate={{ rotate: [0, -2.5, 0, 2.5, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
        <rect x="150" y="112" width="92" height="8" rx="4" fill="var(--ink)" />
        <path d="M158 108a38 41 0 0 1 76 0z" fill="var(--ink)" /><circle cx="196" cy="62" r="5.500" fill="var(--ink)" />
        <path d="M169 99a28 28 0 0 1 15-21" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
      </motion.g>
    </svg>
  )
}

// Head only, for the button and the panel's title. The face is cut out, so it
// works on any colour.
export const RobotIcon = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 26 26" fill="currentColor" aria-hidden="true">
    <circle cx="13" cy="2.600" r="2.100" /><rect x="12" y="3" width="2" height="4" />
    <rect x="0.500" y="12" width="2.600" height="7" rx="1.300" /><rect x="22.900" y="12" width="2.600" height="7" rx="1.300" />
    <path fillRule="evenodd" d="M10 6h6a6.500 6.500 0 0 1 6.500 6.500v5A6.500 6.500 0 0 1 16 24h-6a6.500 6.500 0 0 1-6.500-6.500v-5A6.500 6.500 0 0 1 10 6zM9.300 11.200a1.900 1.900 0 1 0 0 3.800 1.900 1.900 0 0 0 0-3.800zM16.700 11.200a1.900 1.900 0 1 0 0 3.800 1.900 1.900 0 0 0 0-3.800zM9.500 17.600a.9.900 0 0 0 0 1.800h7a.9.900 0 0 0 0-1.800z" />
  </svg>
)

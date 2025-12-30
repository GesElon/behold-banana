import { useState } from 'react'
import './App.css'

import { motion, AnimatePresence } from 'motion/react'

import CircleWaves from './CircleWaves.tsx'

const list = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.5, delayChildren: 2 } }
}

const item = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0 }
}

const button = {
  hidden: { opacity: 0, y: -50 },
  visible: { opacity: 1, y: 0 },
  hover: { scale: 1.05, y: -5 },
  tap: { scale: 0.9, y: 2 },
  exit: { opacity: 0, y: 50 }
}

type BouncyButtonProps = {
  children?: any;
  onClick?: () => any;
}

const BouncyButton: React.FC<BouncyButtonProps> = ({ children, onClick }) => {
  return (
    <motion.button
      variants={button}
      initial='hidden'
      animate='visible'
      whileHover='hover'
      whileTap='tap'
      exit='exit'
      onClick={onClick}
      transition={{ type: 'spring', stiffness: 210, damping: 8, duration: 1 }}
    >
      {children}
    </motion.button>
  )
}

function App() {
  const stuffs = ['Dog', 'Cat', 'Leet']

  const [gone, setGone] = useState(false)

  return (
    <>
      <BouncyButton>Click me</BouncyButton>
      <motion.ul variants={list} initial='hidden' animate='visible'>
        {stuffs.map(val => {
          return <motion.li variants={item}>{val}</motion.li>
        })}
      </motion.ul>
      <motion.div
        drag
        dragConstraints={{ top: -50, bottom: 50, left: -120, right: 120 }}
        dragElastic={0.2}
        className='draggable-block'
      >
        Drag me!
      </motion.div>
      <AnimatePresence>
        {!gone && (
          <BouncyButton
            onClick={() => setGone(true)}
          >
            Pop.
          </BouncyButton>
        )}
      </AnimatePresence>
      <CircleWaves maxRadius={500} nOfRings={10} ringThickness={10}></CircleWaves>
    </>
  )
}

export default App

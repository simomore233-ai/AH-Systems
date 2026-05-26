'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CursorEffect() {
  const [isPointerFine, setIsPointerFine] = useState(false)
  const [visible, setVisible] = useState(false)
  const [isHovering, setIsHovering] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const springConfig = { stiffness: 600, damping: 45, mass: 0.5 }
  const x = useSpring(cursorX, springConfig)
  const y = useSpring(cursorY, springConfig)

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)')
    setIsPointerFine(mq.matches)
    if (!mq.matches) return

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      setVisible(true)
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      setIsHovering(
        !!(target.closest('a') || target.closest('button'))
      )
    }

    window.addEventListener('mousemove', moveCursor)
    window.addEventListener('mouseover', handleMouseOver)
    return () => {
      window.removeEventListener('mousemove', moveCursor)
      window.removeEventListener('mouseover', handleMouseOver)
    }
  }, [cursorX, cursorY])

  if (!isPointerFine) return null

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-gold"
      style={{ x, y, translateX: '-50%', translateY: '-50%' }}
      animate={{
        width: isHovering ? 36 : 10,
        height: isHovering ? 36 : 10,
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    />
  )
}

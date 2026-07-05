'use client'

import { useEffect, useState } from 'react'
import { motion, useSpring } from 'framer-motion'
import { useMousePosition } from '@/hooks/useMousePosition'

export default function Cursor() {
  const { pos } = useMousePosition()
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)
  const [isTouch] = useState(
    () => typeof window !== 'undefined' && matchMedia('(hover: none) and (pointer: coarse)').matches
  )

  const springX = useSpring(pos.x, { stiffness: 200, damping: 20 })
  const springY = useSpring(pos.y, { stiffness: 200, damping: 20 })

  useEffect(() => {
    if (isTouch) return
    const onHover = () => setHovered(true)
    const onLeave = () => setHovered(false)
    const onDown = () => setClicked(true)
    const onUp = () => setClicked(false)

    const els = document.querySelectorAll('a, button, [role="button"], input, textarea')
    els.forEach((el) => {
      el.addEventListener('mouseenter', onHover)
      el.addEventListener('mouseleave', onLeave)
    })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)

    return () => {
      els.forEach((el) => {
        el.removeEventListener('mouseenter', onHover)
        el.removeEventListener('mouseleave', onLeave)
      })
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
    }
  }, [isTouch])

  if (isTouch) return null

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 pointer-events-none"
        style={{ x: springX, y: springY, zIndex: 9999 }}
      >
        <motion.div
          animate={{
            width: hovered ? 40 : clicked ? 16 : 24,
            height: hovered ? 40 : clicked ? 16 : 24,
            borderColor: hovered ? 'var(--color-primary)' : 'rgba(212,168,67,0.4)',
            backgroundColor: clicked ? 'var(--color-primary)' : 'transparent',
          }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="-translate-x-1/2 -translate-y-1/2 rounded-full border border-solid"
        />
      </motion.div>

      <motion.div
        className="fixed top-0 left-0 pointer-events-none"
        style={{ x: springX, y: springY, zIndex: 9998 }}
      >
        <motion.div
          animate={{
            width: hovered ? 8 : 4,
            height: hovered ? 8 : 4,
            opacity: hovered ? 0.4 : 0.6,
          }}
          className="-translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ backgroundColor: 'var(--color-primary)' }}
        />
      </motion.div>
    </>
  )
}

'use client'

import { useState, useEffect } from 'react'

export function useMousePosition() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [smoothPos, setSmoothPos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  useEffect(() => {
    let frame: number
    const lerp = () => {
      setSmoothPos((prev) => ({
        x: prev.x + (pos.x - prev.x) * 0.1,
        y: prev.y + (pos.y - prev.y) * 0.1,
      }))
      frame = requestAnimationFrame(lerp)
    }
    frame = requestAnimationFrame(lerp)
    return () => cancelAnimationFrame(frame)
  }, [pos])

  return { pos, smoothPos }
}

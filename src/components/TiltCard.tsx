'use client'

import { useRef, type ReactNode, type MouseEvent } from 'react'

interface TiltCardProps {
  children: ReactNode
  className?: string
  as?: 'div' | 'a'
  href?: string
}

export default function TiltCard({ children, className = '', as = 'div', href }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const aRef = useRef<HTMLAnchorElement>(null)

  const onMove = (e: MouseEvent) => {
    const el = ref.current || aRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `
      perspective(1000px)
      rotateY(${x * 10}deg)
      rotateX(${-y * 10}deg)
      scale3d(1.02, 1.02, 1.02)
    `
  }

  const onLeave = () => {
    const el = ref.current || aRef.current
    if (!el) return
    el.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)'
  }

  if (as === 'a' && href) {
    return (
      <a
        ref={aRef}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className={`block transition-transform duration-200 ${className}`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {children}
      </a>
    )
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`transition-transform duration-200 ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {children}
    </div>
  )
}

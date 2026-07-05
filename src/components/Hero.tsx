'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import GradientBackground from './ThreeCanvas'
import MagneticButton from './MagneticButton'
import { useLanguage } from '@/providers/LanguageProvider'
import type { Dictionary } from './types'

interface HeroProps {
  dict: Dictionary['hero']
}

export default function Hero({ dict }: HeroProps) {
  const { locale } = useLanguage()
  const [titleIdx, setTitleIdx] = useState(0)
  const [showCursor, setShowCursor] = useState(true)
  const isArabic = locale === 'ar'

  const titleChars = dict.title.split('')

  useEffect(() => {
    if (titleIdx < titleChars.length) {
      const t = setTimeout(() => setTitleIdx(titleIdx + 1), 40)
      return () => clearTimeout(t)
    }
  }, [titleIdx, titleChars.length])

  useEffect(() => {
    const blink = setInterval(() => setShowCursor((c) => !c), 500)
    return () => clearInterval(blink)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <GradientBackground />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--bg-primary)]/20 to-[var(--bg-primary)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="text-sm sm:text-base text-[var(--color-primary)] mb-3 tracking-[0.2em] uppercase"
          >
            {dict.greeting}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold mb-4 tracking-tight"
          >
            {isArabic ? (
              <motion.span
                initial={{ opacity: 0, y: 60, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 0.4, duration: 0.7, ease: [0.215, 0.61, 0.355, 1] }}
                className="inline-block hover:text-[var(--color-primary)] transition-colors duration-300"
                style={{ textShadow: '0 0 40px rgba(212,168,67,0.15)' }}
              >
                {dict.name}
              </motion.span>
            ) : (
              dict.name.split('').map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 80, rotateX: -90 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{
                    delay: 0.4 + i * 0.06,
                    duration: 0.5,
                    ease: [0.215, 0.61, 0.355, 1],
                  }}
                  className="inline-block hover:text-[var(--color-primary)] transition-colors duration-300"
                  style={{ textShadow: '0 0 40px rgba(212,168,67,0.15)' }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))
            )}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            className="h-8 sm:h-10 flex items-center justify-center mb-6"
          >
            <span className="text-base sm:text-lg text-[var(--text-secondary)] font-mono">
              {titleChars.slice(0, titleIdx).join('')}
              <span
                className={`inline-block w-[3px] h-5 bg-[var(--color-primary)] ml-0.5 ${
                  showCursor ? 'opacity-100' : 'opacity-0'
                } transition-opacity`}
              />
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 0.5 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <MagneticButton
              href="#portfolio"
              className="px-8 py-3.5 bg-gradient-to-r from-gold to-gold-dark text-black rounded-full font-medium text-sm hover:shadow-lg hover:shadow-gold/20 transition-shadow"
            >
              {dict.cta}
            </MagneticButton>

            <MagneticButton
              href="#contact"
              className="px-8 py-3.5 border border-[var(--border)] rounded-full font-medium text-sm text-[var(--text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors"
            >
              {dict.contact}
            </MagneticButton>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs text-[var(--text-secondary)]/50 tracking-widest uppercase">
            {isArabic ? 'المزيد' : 'Scroll'}
          </span>
          <div className="w-5 h-8 border border-[var(--text-secondary)]/20 rounded-full flex justify-center pt-1.5">
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-1.5 rounded-full bg-gold"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

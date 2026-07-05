'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '@/providers/LanguageProvider'

const messages = {
  ar: { loading: 'جاري التحميل...' },
  en: { loading: 'Loading the future...' },
}

export default function LoadingScreen() {
  const { locale } = useLanguage()
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval)
          setTimeout(() => setLoading(false), 300)
          return 100
        }
        return p + Math.random() * 15 + 2
      })
    }, 150)

    return () => clearInterval(interval)
  }, [])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: '-100%',
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center"
          style={{ background: '#030303' }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <Image
              src="/images/revo.png"
              alt="Revo"
              width={140}
              height={50}
              className="mx-auto mb-6"
            />

            <div className="mt-6 w-40 h-[1px] mx-auto relative overflow-hidden bg-white/5">
              <motion.div
                className="h-full"
                style={{ background: 'linear-gradient(90deg, #D4A843, #7C3AED, #D4A843)', backgroundSize: '200% 100%' }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-4 text-sm tracking-[0.2em] text-white/50"
            >
              {messages[locale].loading}
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

'use client'

import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import MagneticButton from './MagneticButton'
import { useLanguage } from '@/providers/LanguageProvider'
import type { Dictionary } from './types'

interface ContactProps {
  dict: Dictionary['contact']
}

export default function Contact({ dict }: ContactProps) {
  const { locale } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!message.trim() || !name.trim()) return
    const text = encodeURIComponent(
      locale === 'ar'
        ? `الاسم: ${name}\nالرسالة: ${message}`
        : `Name: ${name}\nMessage: ${message}`
    )
    window.open(`https://wa.me/966533170903?text=${text}`, '_blank')
  }

  return (
    <section id="contact" className="py-24 sm:py-32 relative" ref={ref}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--color-primary)]/20 to-transparent" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.1 }}
            className="text-xs tracking-[0.3em] uppercase text-[var(--color-primary)]"
          >
            {dict.title}
          </motion.span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-4">{dict.title}</h2>
          <p className="text-[var(--text-secondary)] text-sm">{dict.subtitle}</p>
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: 40 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-[2px] bg-gold mx-auto mt-4"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-5 gap-8 items-start"
        >
          <form onSubmit={handleSubmit} className="md:col-span-3 space-y-5">
            <FloatingInput label={dict.name} value={name} onChange={setName} />
            <FloatingTextarea label={dict.message} value={message} onChange={setMessage} />

            <MagneticButton type="submit" className="w-full">
              <div className="w-full py-3.5 rounded-xl bg-gradient-to-r from-gold to-gold-dark text-black font-medium text-sm">
                {dict.send}
              </div>
            </MagneticButton>
          </form>

          <div className="md:col-span-2 space-y-6">
            <div className="p-5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border)]">
              <h4 className="text-sm font-medium mb-1">Email</h4>
              <p className="text-sm text-[var(--text-secondary)]">mhmed666q@gmail.com</p>
            </div>
            <div className="p-5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border)]">
              <h4 className="text-sm font-medium mb-1">Social</h4>
              <div className="flex gap-2 mt-2">
                <a
                  href="https://wa.me/966533170903"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs px-3 py-1.5 rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:border-green-500 hover:text-green-500 transition-all"
                >
                  WhatsApp
                </a>
                <a
                  href="https://www.instagram.com/ra1_vo/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs px-3 py-1.5 rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:border-pink-500 hover:text-pink-500 transition-all"
                >
                  Instagram
                </a>
                <a
                  href="https://www.tiktok.com/@ktkj"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs px-3 py-1.5 rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:border-purple-500 hover:text-purple-500 transition-all"
                >
                  TikTok
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function FloatingInput({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const [focused, setFocused] = useState(false)

  return (
    <div className="relative">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        required
        className="w-full px-4 pt-6 pb-2 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border)] focus:border-gold focus:ring-1 focus:ring-gold/50 outline-none transition-all text-sm"
      />
      <label
        className={`absolute left-4 transition-all duration-200 pointer-events-none ${
          focused || value ? 'top-2 text-[10px] text-gold' : 'top-3.5 text-sm text-[var(--text-secondary)]'
        }`}
      >
        {label}
      </label>
    </div>
  )
}

function FloatingTextarea({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const [focused, setFocused] = useState(false)

  return (
    <div className="relative">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        required
        rows={4}
        className="w-full px-4 pt-6 pb-2 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border)] focus:border-gold focus:ring-1 focus:ring-gold/50 outline-none transition-all text-sm resize-none"
      />
      <label
        className={`absolute left-4 transition-all duration-200 pointer-events-none ${
          focused || value ? 'top-2 text-[10px] text-gold' : 'top-3.5 text-sm text-[var(--text-secondary)]'
        }`}
      >
        {label}
      </label>
    </div>
  )
}

'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useLanguage } from '@/providers/LanguageProvider'
import type { Dictionary } from './types'

interface TestimonialItem {
  name: string
  service: string
  text: string
  rating: number
}

interface TestimonialsProps {
  dict: Dictionary['testimonials']
}

function Stars({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <div className="inline-flex gap-0.5" dir="ltr">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          width={size}
          height={size}
          viewBox="0 0 20 20"
          fill={star <= rating ? 'var(--color-primary)' : 'none'}
          stroke={star <= rating ? 'var(--color-primary)' : 'var(--border)'}
          strokeWidth="1.5"
        >
          <path d="M10 1l2.39 4.84 5.34.78-3.87 3.77.91 5.32L10 13.27l-4.77 2.44.91-5.32L2.27 6.62l5.34-.78L10 1z" />
        </svg>
      ))}
    </div>
  )
}

function StarPicker({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const [hover, setHover] = useState(0)
  return (
    <div className="inline-flex gap-0.5" dir="ltr">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
          className="transition-transform hover:scale-110"
        >
          <svg
            width={24}
            height={24}
            viewBox="0 0 20 20"
            fill={(hover || value) >= star ? 'var(--color-primary)' : 'none'}
            stroke={(hover || value) >= star ? 'var(--color-primary)' : 'var(--border)'}
            strokeWidth="1.5"
          >
            <path d="M10 1l2.39 4.84 5.34.78-3.87 3.77.91 5.32L10 13.27l-4.77 2.44.91-5.32L2.27 6.62l5.34-.78L10 1z" />
          </svg>
        </button>
      ))}
    </div>
  )
}

export default function Testimonials({ dict }: TestimonialsProps) {
  const { locale } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [items, setItems] = useState<TestimonialItem[]>([])
  const [current, setCurrent] = useState(0)
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', service: '', text: '', rating: 5 })
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval>>(undefined)

  useEffect(() => {
    fetch(`/api/testimonials?locale=${locale}`)
      .then((res) => res.json())
      .then((data) => {
        setItems(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [locale])

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % items.length)
  }, [items.length])

  const goTo = useCallback((i: number) => setCurrent(i), [])

  useEffect(() => {
    if (items.length === 0) return
    intervalRef.current = setInterval(next, 4000)
    return () => clearInterval(intervalRef.current)
  }, [next, items.length])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.text.trim() || !form.name.trim()) return
    setSubmitting(true)

    try {
      const body = locale === 'ar'
        ? { nameAr: form.name, serviceAr: form.service, textAr: form.text, nameEn: '', serviceEn: '', textEn: '', rating: form.rating }
        : { nameEn: form.name, serviceEn: form.service, textEn: form.text, nameAr: '', serviceAr: '', textAr: '', rating: form.rating }

      const res = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      if (res.ok) {
        const data = await res.json()
        const newItem: TestimonialItem = {
          name: data.item.nameAr || data.item.nameEn,
          service: data.item.serviceAr || data.item.serviceEn,
          text: data.item.textAr || data.item.textEn,
          rating: data.item.rating,
        }
        setItems((prev) => [newItem, ...prev])
        setForm({ name: '', service: '', text: '', rating: 5 })
        setShowForm(false)
        setSuccess(true)
        setTimeout(() => setSuccess(false), 3000)
      }
    } catch {
      /* ignore */
    }
    setSubmitting(false)
  }

  const item = items[current]

  return (
    <section id="testimonials" className="py-24 sm:py-32 relative" ref={ref}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--color-primary)]/20 to-transparent" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-[var(--color-primary)]">
            {dict.title}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-4">{dict.title}</h2>
          <p className="text-[var(--text-secondary)] text-sm">{dict.subtitle}</p>
        </motion.div>

        {items.length === 0 && !loading ? (
          <p className="text-center text-[var(--text-secondary)] py-16">
            {locale === 'ar' ? 'لا توجد تقييمات بعد' : 'No testimonials yet'}
          </p>
        ) : item ? (
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.4 }}
                className="text-center"
              >
                <Stars rating={item.rating} size={20} />

                <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] max-w-2xl mx-auto mt-6 mb-8">
                  {item.text}
                </p>

                <div className="flex items-center justify-center gap-3">
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center text-white text-sm font-bold"
                    style={{ background: 'var(--color-primary)' }}
                  >
                    {item.name.charAt(0)}
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-semibold">{item.name}</div>
                    <div className="text-xs text-[var(--text-secondary)]">{item.service}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center gap-2 mt-10">
              {items.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === current ? 'w-8 bg-gold' : 'w-1.5 bg-[var(--border)]'
                  }`}
                />
              ))}
            </div>
          </div>
        ) : null}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-6 py-2.5 text-sm border border-[var(--border)] rounded-full text-[var(--text-secondary)] hover:border-gold hover:text-gold transition-all"
          >
            {showForm
              ? (locale === 'ar' ? 'إلغاء' : 'Cancel')
              : dict.submitTitle}
          </button>
        </motion.div>

        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <form onSubmit={handleSubmit} className="max-w-lg mx-auto mt-8 p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)]/50">
                {success && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-gold text-sm mb-4"
                  >
                    {dict.successMsg}
                  </motion.p>
                )}

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs text-[var(--text-secondary)] mb-1.5">
                      {dict.nameLabel} <span className="text-gold">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      required
                      className="w-full px-4 py-2.5 bg-[var(--bg-primary)] border border-[var(--border)] rounded-xl text-sm text-[var(--text-primary)] focus:outline-none focus:border-gold/50 transition-colors"
                      placeholder={locale === 'ar' ? 'اسمك' : 'Your name'}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[var(--text-secondary)] mb-1.5">
                      {dict.serviceLabel}
                    </label>
                    <input
                      type="text"
                      value={form.service}
                       onChange={(e) => setForm((f) => ({ ...f, service: e.target.value }))}
                      className="w-full px-4 py-2.5 bg-[var(--bg-primary)] border border-[var(--border)] rounded-xl text-sm text-[var(--text-primary)] focus:outline-none focus:border-gold/50 transition-colors"
                      placeholder={locale === 'ar' ? 'مثلاً: برمجة مواقع' : 'e.g. Web Development'}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[var(--text-secondary)] mb-1.5">
                      {dict.ratingLabel} <span className="text-gold">*</span>
                    </label>
                    <StarPicker value={form.rating} onChange={(v) => setForm((f) => ({ ...f, rating: v }))} />
                  </div>
                  <div>
                    <label className="block text-xs text-[var(--text-secondary)] mb-1.5">
                      {dict.reviewLabel} <span className="text-gold">*</span>
                    </label>
                    <textarea
                      value={form.text}
                      onChange={(e) => setForm((f) => ({ ...f, text: e.target.value }))}
                      required
                      rows={4}
                      className="w-full px-4 py-2.5 bg-[var(--bg-primary)] border border-[var(--border)] rounded-xl text-sm text-[var(--text-primary)] focus:outline-none focus:border-gold/50 transition-colors resize-none"
                      placeholder={locale === 'ar' ? 'اكتب تقييمك...' : 'Write your review...'}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-2.5 bg-gradient-to-r from-gold to-gold-dark text-black rounded-xl text-sm font-medium hover:shadow-lg hover:shadow-gold/20 transition-all disabled:opacity-50"
                  >
                    {submitting
                      ? (locale === 'ar' ? 'جاري الإرسال...' : 'Submitting...')
                      : dict.submitBtn}
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

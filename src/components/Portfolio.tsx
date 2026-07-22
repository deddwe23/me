'use client'

import { useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useLanguage } from '@/providers/LanguageProvider'
import TiltCard from './TiltCard'
import type { Dictionary } from './types'

interface PortfolioProps {
  dict: Dictionary['portfolio']
}

const projects = [
  {
    title: 'موقع جمعية بداية',
    titleEn: 'Bedaih Association',
    url: 'https://www.bedaih.org.sa/',
    tags: ['Next.js', 'Tailwind', 'TypeScript'],
    category: 'website',
    color: '#D4A843',
    image: '/images/bedaih.png',
  },
  {
    title: 'منصة ريفو منيو',
    titleEn: 'Revo Menu',
    url: 'https://www.revomenu.store/landing/',
    tags: ['Next.js', 'Supabase', 'WhatsApp API'],
    category: 'webapp',
    color: '#E0B94A',
    image: '/images/revo-menu.png',
  },
  {
    title: 'متجر غصون',
    titleEn: 'Ghusson Store',
    url: 'https://ghusson.com/',
    tags: ['Salla', 'E-commerce'],
    category: 'ecommerce',
    color: '#8B5CF6',
    image: '/images/ghusson.png',
  },
  {
    title: 'إنجاز نوت',
    titleEn: 'Injaz Note',
    url: 'https://enjaznote.com/',
    tags: ['Next.js', 'Tailwind'],
    category: 'website',
    color: '#3B82F6',
    image: '/images/enjaznote.png',
  },
]

const categories = ['all', 'ecommerce', 'website', 'webapp'] as const
const categoryLabels = {
  ar: { all: 'الكل', ecommerce: 'متاجر', website: 'مواقع', webapp: 'تطبيقات' },
  en: { all: 'All', ecommerce: 'E-commerce', website: 'Websites', webapp: 'Web Apps' },
}

export default function Portfolio({ dict }: PortfolioProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="portfolio" className="py-24 sm:py-32 relative" ref={ref}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--color-primary)]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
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

        <PortfolioGrid dict={dict} />
      </div>
    </section>
  )
}

function PortfolioGrid({ dict }: { dict: Dictionary['portfolio'] }) {
  const { locale } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const [filter, setFilter] = useState<string>('all')
  const labels = categoryLabels[locale]

  const filtered = filter === 'all' ? projects : projects.filter((p) => p.category === filter)

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2 mb-10" ref={ref}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`relative px-5 py-2 text-sm rounded-full transition-all duration-300 ${
              filter === cat
                ? 'text-black font-medium'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {filter === cat && (
              <motion.div
                layoutId="filter-bg"
                className="absolute inset-0 rounded-full bg-gold"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
            <span className="relative z-10">{labels[cat as keyof typeof labels]}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((project, i) => (
          <motion.div
            key={project.title}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
          >
            <TiltCard as="a" href={project.url} className="h-full">
              <div className="group relative rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] overflow-hidden h-full">
                <div className="aspect-[4/3] relative overflow-hidden bg-[var(--bg-secondary)]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-contain p-6 transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-secondary)] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                    <span className="px-4 py-2 bg-gold text-black text-sm rounded-full font-medium flex items-center gap-2">
                      {dict.visit}
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </span>
                  </div>
                </div>

                <div className="p-4 text-center">
                  <h3 className="font-semibold text-sm group-hover:text-gold transition-colors">
                    {project.title}
                  </h3>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </motion.div>
    </>
  )
}

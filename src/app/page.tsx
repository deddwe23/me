'use client'

import { useState, useEffect } from 'react'
import { useLanguage } from '@/providers/LanguageProvider'
import LoadingScreen from '@/components/LoadingScreen'
import Cursor from '@/components/Cursor'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Services from '@/components/Services'
import Portfolio from '@/components/Portfolio'
import Testimonials from '@/components/Testimonials'
import Contact from '@/components/Contact'

export default function Home() {
  const [showLoader, setShowLoader] = useState(true)
  const [contentReady, setContentReady] = useState(false)
  const { dict, locale } = useLanguage()

  useEffect(() => {
    const t = setTimeout(() => {
      setShowLoader(false)
      setTimeout(() => setContentReady(true), 100)
    }, 2000)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      {showLoader && <LoadingScreen />}
      {contentReady && <Cursor />}
      <div
        dir={locale === 'ar' ? 'rtl' : 'ltr'}
        className={contentReady ? 'opacity-100 transition-opacity duration-500' : 'opacity-0'}
      >
        <Navbar dict={dict.nav} locale={locale} />
        <main>
          <Hero dict={dict.hero} />
          <About dict={dict.about} />
          <Services dict={dict.services} />
          <Portfolio dict={dict.portfolio} />
          <Testimonials dict={dict.testimonials} />
          <Contact dict={dict.contact} />
        </main>
        <footer className="py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-[var(--text-secondary)]">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Image src="/images/revo.png" alt="Revo" width={120} height={45} className="h-14 w-auto" />
            </div>
            &copy; {new Date().getFullYear()} Mohammed. {dict.footer.rights}
          </div>
        </footer>
      </div>
    </>
  )
}

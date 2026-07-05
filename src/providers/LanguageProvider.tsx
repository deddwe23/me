'use client'

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import { dictionaries, defaultLocale, type Locale } from '@/lib/dictionaries'
import type { Dictionary } from '@/components/types'

interface LanguageContextType {
  locale: Locale
  dict: Dictionary
  toggleLocale: () => void
  setLocale: (locale: Locale) => void
}

const LanguageContext = createContext<LanguageContextType>({
  locale: defaultLocale,
  dict: dictionaries[defaultLocale],
  toggleLocale: () => {},
  setLocale: () => {},
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale)

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => (prev === 'ar' ? 'en' : 'ar'))
  }, [])

  const setLocale = useCallback((l: Locale) => setLocaleState(l), [])

  return (
    <LanguageContext.Provider value={{ locale, dict: dictionaries[locale], toggleLocale, setLocale }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}

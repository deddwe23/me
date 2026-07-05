import ar from '../../messages/ar.json'
import en from '../../messages/en.json'

export type Locale = 'ar' | 'en'

export const dictionaries = { ar, en } as const

export const defaultLocale: Locale = 'ar'

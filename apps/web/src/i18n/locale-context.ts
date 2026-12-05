import { createContext, useContext } from 'react'
import { defaultLocale, type Locale } from './locales'

export const LocaleContext = createContext<Locale>(defaultLocale)

export function useLocale() {
  return useContext(LocaleContext)
}

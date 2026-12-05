import { pagePaths } from '../routes/paths'
import { defaultLocale, isLocale, type Locale } from './locales'

const storageKey = 'preferred-locale'

export function saveLocalePreference(locale: Locale) {
  try {
    localStorage.setItem(storageKey, locale)
  } catch {
    return
  }
}

export function readLocalePreference(): Locale | undefined {
  try {
    const value = localStorage.getItem(storageKey)

    return value !== null && isLocale(value) ? value : undefined
  } catch {
    return undefined
  }
}

export function applyStoredLocale() {
  const preferred = readLocalePreference()

  if (window.location.pathname === '/' && preferred && preferred !== defaultLocale) {
    window.history.replaceState(null, '', pagePaths[preferred].home)
  }
}

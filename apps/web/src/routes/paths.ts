import { locales, type Locale } from '../i18n/locales'

export const pageKeys = ['home', 'about', 'projects', 'knowledge', 'resume'] as const

export type PageKey = (typeof pageKeys)[number]

export const pagePaths: Record<Locale, Record<PageKey, string>> = {
  pt: {
    home: '/',
    about: '/sobre',
    projects: '/projetos',
    knowledge: '/conhecimento',
    resume: '/curriculo',
  },
  en: {
    home: '/en',
    about: '/en/about',
    projects: '/en/projects',
    knowledge: '/en/knowledge',
    resume: '/en/resume',
  },
}

export const notFoundPaths: Record<Locale, string> = {
  pt: '*',
  en: '/en/*',
}

function normalizePath(pathname: string) {
  return pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
}

export function getPageKey(pathname: string): PageKey | undefined {
  const normalized = normalizePath(pathname)

  for (const locale of locales) {
    const match = pageKeys.find((page) => pagePaths[locale][page] === normalized)

    if (match) {
      return match
    }
  }

  return undefined
}

export function getAlternatePath(pathname: string, target: Locale) {
  return pagePaths[target][getPageKey(pathname) ?? 'home']
}

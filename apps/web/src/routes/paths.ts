import type { Locale } from '../i18n/locales'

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

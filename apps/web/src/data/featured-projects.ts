import type { Locale } from '../i18n/locales'

export type FeaturedProject = {
  slug: string
  name: string
  description: Record<Locale, string>
  tags: string[]
  repositoryUrl: string
  category: 'development' | 'offensive'
}

export const featuredProjects: FeaturedProject[] = [
  {
    slug: 'emberdesk',
    name: 'EmberDesk',
    description: {
      pt: 'Plataforma SaaS de helpdesk multi-tenant para equipes de suporte de TI.',
      en: 'Multi-tenant SaaS helpdesk platform for IT support teams.',
    },
    tags: ['React', 'Node.js', 'MongoDB'],
    repositoryUrl: 'https://github.com/dev-nobre/EmberDesk',
    category: 'development',
  },
  {
    slug: 'signature-studio',
    name: 'Signature Studio',
    description: {
      pt: 'Gerador multi-tenant de assinaturas de e-mail com pré-visualização ao vivo.',
      en: 'Multi-tenant email signature generator with live preview.',
    },
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    repositoryUrl: 'https://github.com/dev-nobre/Signature-Studio',
    category: 'development',
  },
]

import { Maximize2 } from 'lucide-react'
import * as m from 'motion/react-m'
import { featuredProjects } from '../../data/featured-projects'
import { useLocale } from '../../i18n/locale-context'
import { useMessages } from '../../i18n/use-messages'
import { fadeUp, listStagger } from '../motion/variants'
import SectionTitle from './SectionTitle'

const categoryBorder = {
  development: 'border-l-violet',
  offensive: 'border-l-accent',
}

function FeaturedProjects() {
  const locale = useLocale()
  const t = useMessages()

  return (
    <m.section variants={listStagger} className="lg:border-r lg:border-border lg:px-11">
      <m.div variants={fadeUp}>
        <SectionTitle>{t.home.featuredTitle}</SectionTitle>
      </m.div>
      <m.ul variants={listStagger} className="mt-5 flex flex-col gap-4">
        {featuredProjects.map((project) => (
          <m.li key={project.slug} variants={fadeUp}>
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`group block rounded-sm border border-border border-l-[3px] bg-surface py-4 pr-5 pl-6 transition-[background-color,translate] duration-300 hover:-translate-y-0.5 hover:bg-surface-raised ${categoryBorder[project.category]}`}
            >
              <span className="flex items-start justify-between gap-3">
                <span className="text-lg font-semibold">{project.name}</span>
                <Maximize2
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-foreground-secondary transition-colors group-hover:text-foreground"
                />
              </span>
              <span className="mt-1.5 block text-sm leading-relaxed text-foreground-secondary">
                {project.description[locale]}
              </span>
              <span className="mt-3.5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-sm bg-surface-raised px-2.5 py-1 text-sm">
                    {tag}
                  </span>
                ))}
              </span>
              <span className="sr-only">{t.home.newTab}</span>
            </a>
          </m.li>
        ))}
      </m.ul>
    </m.section>
  )
}

export default FeaturedProjects

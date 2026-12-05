import { ArrowRight, ArrowUpRight } from 'lucide-react'
import * as m from 'motion/react-m'
import { Link } from 'react-router'
import { useLocale } from '../../i18n/locale-context'
import { useMessages } from '../../i18n/use-messages'
import { pagePaths } from '../../routes/paths'
import { fadeUp, heroStagger } from '../motion/variants'
import HeroGraphic from './HeroGraphic'

function HeroSection() {
  const locale = useLocale()
  const t = useMessages()

  return (
    <section className="grid gap-10 border-b border-border pb-9 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <m.div variants={heroStagger} initial="hidden" animate="show" className="flex flex-col">
        <m.p variants={fadeUp} className="mb-3 tracking-[0.04em] text-foreground-secondary">
          {t.home.eyebrow} <span className="text-muted">—</span>
        </m.p>
        <m.h1
          variants={fadeUp}
          className="text-[clamp(2.75rem,5vw,4.125rem)] leading-[1.05] font-bold tracking-[-0.045em]"
        >
          Gustavo Nobre
        </m.h1>
        <m.p
          variants={fadeUp}
          className="mt-5 max-w-[37rem] text-lg leading-relaxed text-foreground-secondary"
        >
          {t.home.intro}
        </m.p>
        <m.p variants={fadeUp} className="mt-5 text-[1.375rem] font-semibold">
          <span aria-hidden="true" className="mr-3.5 text-accent-strong">
            /
          </span>
          Build. Break. Understand.
        </m.p>
        <m.div variants={fadeUp} className="mt-7 flex flex-wrap gap-5">
          <Link
            to={pagePaths[locale].resume}
            className="group inline-flex h-13 items-center gap-2.5 rounded-sm bg-accent px-5 font-medium text-white transition-colors hover:bg-accent-strong"
          >
            {t.home.resumeCta}
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
          <Link
            to={pagePaths[locale].projects}
            className="group inline-flex h-13 items-center gap-2.5 rounded-sm border border-border-control px-5 font-medium text-foreground transition-colors hover:border-foreground"
          >
            {t.home.projectsCta}
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </m.div>
      </m.div>
      <div className="relative hidden min-h-80 md:block">
        <div className="absolute inset-0">
          <HeroGraphic />
        </div>
      </div>
    </section>
  )
}

export default HeroSection

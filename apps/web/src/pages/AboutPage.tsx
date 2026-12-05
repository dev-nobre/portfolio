import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react'
import * as m from 'motion/react-m'
import { Link } from 'react-router'
import SectionTitle from '../components/home/SectionTitle'
import { fadeUp, gridStagger, heroStagger, listStagger } from '../components/motion/variants'
import { focusAreas } from '../data/focus-areas'
import { useLocale } from '../i18n/locale-context'
import { useMessages } from '../i18n/use-messages'
import { pagePaths } from '../routes/paths'

function AboutPage() {
  const locale = useLocale()
  const t = useMessages()

  return (
    <div className="flex flex-1 flex-col justify-center py-10 lg:py-16">
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-0">
        <m.section
          variants={heroStagger}
          initial="hidden"
          animate="show"
          className="flex flex-col lg:border-r lg:border-border lg:pr-12 lg:pb-10 xl:pr-16"
        >
          <m.p variants={fadeUp} className="mb-5 tracking-[0.04em] text-foreground-secondary">
            {t.about.eyebrow} <span className="ml-2 text-violet">—</span>
          </m.p>
          <m.h1
            variants={fadeUp}
            className="text-[clamp(2.875rem,5.4vw,4.75rem)] leading-[1.05] font-bold tracking-[-0.045em]"
          >
            Gustavo Nobre
          </m.h1>
          <m.p variants={fadeUp} className="mt-6 text-2xl font-semibold">
            <span aria-hidden="true" className="mr-4 text-accent-strong">
              /
            </span>
            Build. Break. Understand.
          </m.p>
          <m.div
            variants={fadeUp}
            className="mt-10 flex max-w-[40rem] flex-col gap-4 text-lg leading-[1.75] text-foreground-secondary"
          >
            {t.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </m.div>
          <m.div variants={fadeUp} className="mt-10 flex flex-wrap gap-6">
            <Link
              to={pagePaths[locale].resume}
              className="group inline-flex h-14 items-center gap-3 rounded-sm bg-primary px-6 font-semibold text-white transition-colors hover:bg-primary-hover"
            >
              <FileText aria-hidden="true" className="size-5" />
              {t.about.resumeCta}
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
            <Link
              to={pagePaths[locale].projects}
              className="group inline-flex h-14 items-center gap-7 rounded-sm border border-border-control px-7 font-semibold text-foreground transition-colors hover:border-foreground"
            >
              {t.about.projectsCta}
              <ArrowRight
                aria-hidden="true"
                className="size-5 transition-transform group-hover:translate-x-1"
              />
            </Link>
          </m.div>
        </m.section>

        <m.section
          variants={gridStagger}
          initial="hidden"
          animate="show"
          className="lg:pt-3 lg:pl-12 xl:pl-16"
        >
          <m.div variants={fadeUp}>
            <SectionTitle size="lg">{t.about.areasTitle}</SectionTitle>
          </m.div>
          <m.ul variants={listStagger} className="mt-7 grid gap-5 sm:grid-cols-2">
            {focusAreas.map(({ name, Icon, className }) => (
              <m.li
                key={name}
                variants={fadeUp}
                className="group @container rounded-md border border-border bg-background transition-colors duration-300 hover:border-border-strong hover:bg-surface"
              >
                <div className="flex min-h-32 flex-col justify-center gap-4 px-6 py-6 @[17rem]:flex-row @[17rem]:items-center @[17rem]:justify-start @[17rem]:gap-7 @[17rem]:px-7">
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.4}
                    className={`size-11 shrink-0 transition-transform duration-300 group-hover:scale-110 ${className}`}
                  />
                  <span className="max-w-[9.5rem] min-w-0 leading-relaxed font-semibold [overflow-wrap:anywhere]">
                    {name}
                  </span>
                </div>
              </m.li>
            ))}
          </m.ul>
        </m.section>
      </div>
    </div>
  )
}

export default AboutPage

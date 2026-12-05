import { ExternalLink, FileText } from 'lucide-react'
import * as m from 'motion/react-m'
import { useMessages } from '../../i18n/use-messages'
import { fadeUp, listStagger } from '../motion/variants'
import SectionTitle from './SectionTitle'

const notesRepositoryUrl = 'https://github.com/dev-nobre/Offensive-Security-Notes'

function KnowledgePreview() {
  const t = useMessages()

  return (
    <m.section variants={listStagger} className="lg:pl-11">
      <m.div variants={fadeUp}>
        <SectionTitle>{t.home.knowledgeTitle}</SectionTitle>
      </m.div>
      <m.div
        variants={fadeUp}
        className="mt-5 flex items-start gap-5 border-b border-border px-1 py-4"
      >
        <FileText aria-hidden="true" strokeWidth={1.3} className="size-7 shrink-0 text-secondary" />
        <div className="flex flex-col gap-3">
          <p className="text-sm leading-relaxed">{t.home.knowledgeEmpty}</p>
          <a
            href={notesRepositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-sm text-secondary transition-colors hover:text-foreground"
          >
            {t.home.knowledgeFollow}
            <ExternalLink
              aria-hidden="true"
              className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
            <span className="sr-only">{t.home.newTab}</span>
          </a>
        </div>
      </m.div>
    </m.section>
  )
}

export default KnowledgePreview

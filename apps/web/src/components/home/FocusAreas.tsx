import { Cloud, CodeXml, Crosshair, Fingerprint, Layers, Shield } from 'lucide-react'
import * as m from 'motion/react-m'
import { useMessages } from '../../i18n/use-messages'
import { fadeUp, listStagger } from '../motion/variants'
import SectionTitle from './SectionTitle'

const areas = [
  { name: 'Offensive Security', Icon: Crosshair, className: 'text-accent' },
  { name: 'Software Development', Icon: CodeXml, className: 'text-violet' },
  { name: 'AppSec', Icon: Shield, className: 'text-secondary' },
  { name: 'Digital Forensics', Icon: Fingerprint, className: 'text-accent-strong' },
  { name: 'Academic Research', Icon: Layers, className: 'text-secondary' },
  { name: 'Infrastructure & Cloud', Icon: Cloud, className: 'text-secondary' },
]

function FocusAreas() {
  const t = useMessages()

  return (
    <m.section variants={listStagger} className="lg:border-r lg:border-border lg:pr-11">
      <m.div variants={fadeUp}>
        <SectionTitle>{t.home.areasTitle}</SectionTitle>
      </m.div>
      <m.ul variants={listStagger} className="mt-6 flex flex-col gap-5 pl-5">
        {areas.map(({ name, Icon, className }) => (
          <m.li key={name} variants={fadeUp} className="group flex items-center gap-8">
            <Icon
              aria-hidden="true"
              strokeWidth={1.6}
              className={`size-6 shrink-0 transition-transform duration-300 group-hover:scale-110 ${className}`}
            />
            {name}
          </m.li>
        ))}
      </m.ul>
    </m.section>
  )
}

export default FocusAreas

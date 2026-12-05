import {
  Cloud,
  CodeXml,
  Crosshair,
  Fingerprint,
  Layers,
  Shield,
  type LucideIcon,
} from 'lucide-react'

export type FocusArea = {
  name: string
  Icon: LucideIcon
  className: string
}

export const focusAreas: FocusArea[] = [
  { name: 'Offensive Security', Icon: Crosshair, className: 'text-accent' },
  { name: 'Software Development', Icon: CodeXml, className: 'text-violet' },
  { name: 'AppSec', Icon: Shield, className: 'text-secondary' },
  { name: 'Digital Forensics', Icon: Fingerprint, className: 'text-accent-strong' },
  { name: 'Academic Research', Icon: Layers, className: 'text-secondary' },
  { name: 'Infrastructure & Cloud', Icon: Cloud, className: 'text-secondary' },
]

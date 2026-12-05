import { ExternalLink } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../icons/BrandIcons'
import { useMessages } from '../../i18n/use-messages'
import Container from './Container'

const socialLinks = [
  { key: 'github', href: 'https://github.com/dev-nobre', Icon: GitHubIcon },
  { key: 'linkedin', href: 'https://www.linkedin.com/in/gustavo-nobre-dev', Icon: LinkedInIcon },
  { key: 'source', href: 'https://github.com/dev-nobre/portfolio', Icon: ExternalLink },
] as const

function SiteFooter() {
  const t = useMessages()

  return (
    <footer>
      <Container>
        <div className="flex flex-col gap-5 border-t border-border py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-foreground-secondary">{t.footer.slogan}</p>
          <ul aria-label={t.footer.socialLabel} className="flex items-center gap-5">
            {socialLinks.map(({ key, href, Icon }) => (
              <li key={key}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid size-11 place-items-center rounded-sm text-foreground-secondary transition-colors hover:text-foreground"
                >
                  <Icon aria-hidden="true" className="size-6" />
                  <span className="sr-only">
                    {t.footer[key]} {t.footer.newTab}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  )
}

export default SiteFooter

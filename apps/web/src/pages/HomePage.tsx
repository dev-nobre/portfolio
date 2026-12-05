import { useLocale } from '../i18n/locale-context'

const intro = {
  pt: 'Estudante de Sistemas de Informação, desenvolvedor de software e em transição de carreira para segurança ofensiva.',
  en: 'Information Systems student, software developer transitioning into offensive security.',
}

function HomePage() {
  const locale = useLocale()

  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-5xl font-bold tracking-tighter md:text-7xl">Gustavo Nobre</h1>
      <p className="text-xl font-semibold">
        <span className="mr-3 text-accent">/</span>Build. Break. Understand.
      </p>
      <p className="max-w-xl leading-relaxed text-foreground-secondary">{intro[locale]}</p>
    </section>
  )
}

export default HomePage

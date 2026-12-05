const swatches = [
  { name: 'background', className: 'bg-background' },
  { name: 'surface', className: 'bg-surface' },
  { name: 'surface-raised', className: 'bg-surface-raised' },
  { name: 'primary', className: 'bg-primary' },
  { name: 'secondary', className: 'bg-secondary' },
  { name: 'accent', className: 'bg-accent' },
  { name: 'accent-strong', className: 'bg-accent-strong' },
  { name: 'foreground', className: 'bg-foreground' },
]

function App() {
  return (
    <main className="mx-auto flex min-h-svh max-w-6xl flex-col justify-center gap-6 px-6 py-16">
      <p className="tracking-widest text-foreground-secondary">
        DESIGN TOKENS <span className="text-secondary">—</span>
      </p>
      <h1 className="text-5xl font-bold tracking-tighter md:text-7xl">Gustavo Nobre</h1>
      <p className="text-xl font-semibold">
        <span className="mr-3 text-accent">/</span>Build. Break. Understand.
      </p>
      <p className="max-w-xl leading-relaxed text-foreground-secondary">
        Estudante de Sistemas de Informação, desenvolvedor de software e em transição de carreira
        para segurança ofensiva.
      </p>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {swatches.map((swatch) => (
          <li key={swatch.name} className="rounded-md border border-border bg-surface p-3">
            <div className={`h-12 rounded-sm border border-border-strong ${swatch.className}`} />
            <p className="mt-2 text-sm text-muted">{swatch.name}</p>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App

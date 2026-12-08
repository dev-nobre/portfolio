type AdminPageHeaderProps = {
  title: string
  description: string
}

function AdminPageHeader({ title, description }: AdminPageHeaderProps) {
  return (
    <header className="border-b border-border pb-6">
      <h1 className="text-[clamp(2rem,3.5vw,2.75rem)] leading-tight font-bold tracking-[-0.04em]">
        {title}
      </h1>
      <p className="mt-3 max-w-[44rem] leading-relaxed text-foreground-secondary">{description}</p>
    </header>
  )
}

export default AdminPageHeader

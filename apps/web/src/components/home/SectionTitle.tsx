type SectionTitleProps = {
  children: string
}

function SectionTitle({ children }: SectionTitleProps) {
  return (
    <h2 className="flex items-center gap-3 text-[1.375rem] font-semibold tracking-tight">
      <span aria-hidden="true" className="h-[3px] w-3.5 bg-accent" />
      {children}
    </h2>
  )
}

export default SectionTitle

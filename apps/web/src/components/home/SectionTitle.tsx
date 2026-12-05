type SectionTitleProps = {
  children: string
  size?: 'md' | 'lg'
}

const sizes = {
  md: { title: 'gap-3 text-[1.375rem]', bar: 'w-3.5' },
  lg: { title: 'gap-4 text-[1.75rem]', bar: 'w-6' },
}

function SectionTitle({ children, size = 'md' }: SectionTitleProps) {
  return (
    <h2 className={`flex items-center font-semibold tracking-tight ${sizes[size].title}`}>
      <span aria-hidden="true" className={`h-[3px] bg-accent ${sizes[size].bar}`} />
      {children}
    </h2>
  )
}

export default SectionTitle

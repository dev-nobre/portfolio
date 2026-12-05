import type { ReactNode } from 'react'

type ContainerProps = {
  children: ReactNode
  className?: string
}

function Container({ children, className = '' }: ContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-[90rem] px-5 md:px-10 xl:px-24 ${className}`}>
      {children}
    </div>
  )
}

export default Container

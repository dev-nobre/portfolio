import { LoaderCircle } from 'lucide-react'

function LoadingScreen() {
  return (
    <div role="status" className="grid min-h-svh place-items-center text-foreground-secondary">
      <span className="flex items-center gap-3">
        <LoaderCircle aria-hidden="true" className="size-5 animate-spin text-secondary" />
        Carregando…
      </span>
    </div>
  )
}

export default LoadingScreen

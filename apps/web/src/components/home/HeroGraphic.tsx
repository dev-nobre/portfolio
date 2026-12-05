import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'

function HeroGraphic() {
  const reduceMotion = useReducedMotion()

  return (
    <svg
      viewBox="0 0 520 330"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className="h-full w-full overflow-visible"
    >
      <defs>
        <linearGradient id="hero-line-base" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="var(--color-offensive-red)" stopOpacity="0" />
          <stop offset="1" stopColor="var(--color-offensive-red)" />
        </linearGradient>
        <linearGradient
          id="hero-line-rise"
          gradientUnits="userSpaceOnUse"
          x1="175"
          y1="312"
          x2="460"
          y2="14"
        >
          <stop offset="0" stopColor="var(--color-offensive-red)" />
          <stop offset="0.62" stopColor="var(--color-offensive-red)" />
          <stop offset="0.82" stopColor="var(--color-violet)" />
          <stop offset="1" stopColor="var(--color-violet)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <m.path
        d="M30 312 H175"
        stroke="url(#hero-line-base)"
        strokeWidth="2"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.35, ease: 'easeOut' }}
      />
      <m.path
        d="M175 312 L460 14"
        stroke="url(#hero-line-rise)"
        strokeWidth="2"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.9, ease: [0.65, 0, 0.35, 1] }}
      />
      <m.circle
        cx="175"
        cy="312"
        r="3"
        fill="var(--color-offensive-red)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.9 }}
      />
      {!reduceMotion && (
        <m.circle
          cx="175"
          cy="312"
          r="4"
          fill="none"
          stroke="var(--color-offensive-red)"
          strokeWidth="1"
          initial={{ scale: 1, opacity: 0 }}
          animate={{ scale: [1, 3.5], opacity: [0.7, 0] }}
          transition={{
            duration: 2.2,
            delay: 2.2,
            repeat: Infinity,
            repeatDelay: 1.4,
            ease: 'easeOut',
          }}
        />
      )}
    </svg>
  )
}

export default HeroGraphic

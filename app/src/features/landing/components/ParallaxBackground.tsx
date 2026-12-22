// Fondo decorativo del hero: rejilla, brillos de marca y puntos, con desplazamiento parallax ligado al scroll.
import type { RefObject } from 'react'
import { useReducedMotion, useScroll, useTransform } from 'motion/react'
import * as m from 'motion/react-m'

interface ParallaxBackgroundProps {
  targetRef: RefObject<HTMLElement | null>
}

/** Desplaza el fondo un 10 % mientras el objetivo sale de pantalla; respeta movimiento reducido. */
export function ParallaxBackground({ targetRef }: ParallaxBackgroundProps) {
  const shouldReduceMotion = useReducedMotion()
  // Progreso 0→1 entre el inicio y el fin de la salida del elemento objetivo.
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])

  return (
    <m.div
      aria-hidden
      className="pointer-events-none absolute -inset-y-[18%] inset-x-0 overflow-hidden"
      style={{ y: shouldReduceMotion ? 0 : y }}
    >
      {/* Rejilla que se desvanece hacia abajo */}
      <div className="landing-grid landing-fade-mask absolute inset-0" />

      {/* Brillos de marca y acento */}
      <div className="landing-aurora landing-glow-brand absolute top-[2%] left-[6%] h-[28rem] w-[28rem] rounded-full" />
      <div
        className="landing-aurora landing-glow-accent absolute top-[16%] right-[6%] h-[24rem] w-[24rem] rounded-full"
        style={{ animationDelay: '-9s' }}
      />

      {/* Puntos */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(circle, #9ac8f4 1.2px, transparent 1.2px)',
          backgroundSize: '26px 26px',
          maskImage: 'radial-gradient(ellipse 60% 45% at 50% 22%, black 10%, transparent 75%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 60% 45% at 50% 22%, black 10%, transparent 75%)',
        }}
      />
    </m.div>
  )
}

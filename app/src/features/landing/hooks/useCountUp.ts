// Conteo animado de una cifra cuando el elemento que la contiene entra en viewport.
import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'motion/react'

const DURATION_MS = 1400

/**
 * Cuenta de 0 a `target` la primera vez que el `<span>` referenciado entra en viewport.
 * Con movimiento reducido muestra directamente el valor final.
 * El conteo respeta la preferencia `prefers-reduced-motion` del usuario.
 */
export function useCountUp(target: number) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const shouldReduceMotion = useReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView || shouldReduceMotion) return
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / DURATION_MS)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(target * eased)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, shouldReduceMotion, target])

  const display = !inView ? 0 : shouldReduceMotion ? target : value
  return { ref, display }
}

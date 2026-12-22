// `<details>` del landing con flecha rotatoria, en reemplazo del marcador nativo del navegador.
import type { ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'

interface DisclosureProps {
  /** Texto del resumen (siempre visible). */
  summary: string
  children: ReactNode
  /** Clases del `<details>`. */
  className?: string
  /** Clases del texto del resumen. */
  summaryClassName?: string
}

/** Bloque plegable sin el triángulo nativo; la flecha gira cuando está abierto. */
export function Disclosure({
  summary,
  children,
  className,
  summaryClassName = 'text-brand-primary',
}: DisclosureProps) {
  return (
    <details className={className}>
      <summary
        className={`flex cursor-pointer list-none items-center gap-1.5 text-sm font-medium ${summaryClassName}`}
      >
        {summary}
        <ChevronDown size={16} className="landing-chevron shrink-0" aria-hidden />
      </summary>
      {children}
    </details>
  )
}

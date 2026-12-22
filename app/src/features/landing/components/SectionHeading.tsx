// Encabezado común de las secciones del landing: etiqueta, título y descripción.
import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  /** Texto corto de la etiqueta sobre el título. */
  eyebrow: string
  icon?: LucideIcon
  title: ReactNode
  description?: string
  align?: 'start' | 'center'
  /** `dark` para secciones con fondo oscuro. */
  tone?: 'light' | 'dark'
}

/** Renderiza etiqueta, título y descripción con la entrada animada del landing. */
export function SectionHeading({
  eyebrow,
  icon: Icon,
  title,
  description,
  align = 'start',
  tone = 'light',
}: SectionHeadingProps) {
  const centered = align === 'center'
  const dark = tone === 'dark'

  return (
    <Reveal className={cn('max-w-2xl', centered && 'mx-auto text-center')}>
      <span
        className={cn(
          'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium',
          dark
            ? 'border-white/15 bg-white/10 text-accent-on-dark'
            : 'border-brand-border bg-brand-subtle text-brand-primary',
        )}
      >
        {Icon && <Icon size={14} aria-hidden />}
        {eyebrow}
      </span>
      <h2
        className={cn(
          'mt-4 font-brand text-3xl font-bold leading-[1.15] tracking-tight md:text-4xl',
          dark ? 'text-text-on-dark' : 'text-text-primary',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-4 text-base leading-relaxed md:text-lg',
            dark ? 'text-text-on-dark-secondary' : 'text-text-secondary',
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  )
}

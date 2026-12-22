// Sección de recorrido de producto en tres pasos unidos por una línea (ancla #tour).
import { Upload, MessagesSquare, LayoutDashboard, Route } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SectionHeading } from './SectionHeading'
import { RevealGroup, RevealItem } from './Reveal'

interface Step {
  number: string
  icon: LucideIcon
  title: string
  description: string
}

const STEPS: Step[] = [
  {
    number: '01',
    icon: Upload,
    title: 'Cargás la documentación',
    description: 'Subís los PDFs y el sistema los indexa por categorías.',
  },
  {
    number: '02',
    icon: MessagesSquare,
    title: 'El asistente responde con fuentes',
    description: 'El estudiante consulta y recibe una respuesta con sus fuentes.',
  },
  {
    number: '03',
    icon: LayoutDashboard,
    title: 'El equipo supervisa y audita',
    description: 'Revisás conversaciones, resolvés derivaciones y seguís métricas.',
  },
]

/** Lista ordenada de los pasos de uso del sistema. */
export function ProductTourSection() {
  return (
    <section id="tour" className="border-b border-line-subtle bg-surface-canvas">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <SectionHeading
          eyebrow="Cómo funciona"
          icon={Route}
          title="Cómo funciona, en tres pasos"
          description="De la carga de documentos a la supervisión del equipo, sin salir del navegador."
        />

        <RevealGroup as="ol" className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <RevealItem as="li" key={step.number} className="flex flex-col">
              <div className="flex items-center">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-900 font-brand text-sm font-semibold text-white shadow-brand-sm">
                  {step.number}
                </span>
                {/* Línea que une este paso con el siguiente; se extiende sobre el espacio entre columnas */}
                {index < STEPS.length - 1 && (
                  <span
                    aria-hidden
                    className={cn('landing-gradient-line -mr-6 ml-4 hidden h-0.5 flex-1 md:block')}
                  />
                )}
              </div>
              <div className="landing-card mt-5 flex-1 p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-subtle text-brand-primary">
                  <step.icon size={20} aria-hidden />
                </span>
                <h3 className="mt-4 text-base font-semibold tracking-tight text-text-primary">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {step.description}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}

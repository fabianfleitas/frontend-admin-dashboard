// Sección de preguntas frecuentes con acordeón de un solo elemento abierto y animación de apertura.
import { useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { ChevronDown, CircleHelp } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SectionHeading } from './SectionHeading'
import { Reveal } from './Reveal'
import * as m from 'motion/react-m'

interface QA {
  q: string
  a: string
}

const FAQS: QA[] = [
  {
    q: '¿Qué tipo de consultas puede responder?',
    a: 'Las respaldadas por la documentación institucional: calendario, exámenes, matrícula, aranceles, becas y reglamentos.',
  },
  {
    q: '¿El asistente reemplaza al personal de secretaría?',
    a: 'No. Se ocupa de las consultas documentadas y deriva a Secretaría cuando hace falta criterio humano.',
  },
  {
    q: '¿Qué pasa si no encuentra la información?',
    a: 'No inventa respuestas: deriva la consulta a Secretaría y queda registrada para su seguimiento.',
  },
  {
    q: '¿Cómo se tratan los datos personales?',
    a: 'Cédula y nombres se anonimizan antes de usar los servicios de IA, y cada institución mantiene su información separada.',
  },
  {
    q: '¿Cuánto cuesta y cómo se contrata?',
    a: 'La suscripción mensual depende del límite de usuarios. La propuesta final se acuerda con la institución.',
  },
]

/** Acordeón de preguntas frecuentes; la primera pregunta inicia abierta. */
export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="border-b border-line-subtle bg-surface-canvas">
      <div className="mx-auto max-w-3xl px-6 py-20 md:py-24">
        <SectionHeading
          align="center"
          eyebrow="FAQ"
          icon={CircleHelp}
          title="Preguntas frecuentes"
          description="Lo principal que conviene saber antes de solicitar acceso."
        />

        <Reveal className="mt-10">
          <dl className="landing-card landing-card--static divide-y divide-line-subtle overflow-hidden">
            {FAQS.map((item, i) => {
              const isOpen = open === i
              const panelId = `faq-panel-${i}`
              return (
                <div key={item.q}>
                  <dt>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className={cn(
                        'group flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-200 hover:bg-surface-canvas',
                        isOpen && 'bg-surface-canvas',
                      )}
                    >
                      <span
                        className={cn(
                          'text-sm leading-relaxed font-medium sm:text-base',
                          isOpen ? 'text-brand-primary' : 'text-text-primary',
                        )}
                      >
                        {item.q}
                      </span>
                      <span
                        className={cn(
                          'flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-[rotate,background-color,color] duration-300',
                          isOpen
                            ? 'rotate-180 bg-brand-primary text-white'
                            : 'bg-surface-sunken text-text-secondary group-hover:bg-brand-subtle group-hover:text-brand-primary',
                        )}
                        aria-hidden
                      >
                        <ChevronDown size={16} />
                      </span>
                    </button>
                  </dt>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <m.dd
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm leading-relaxed text-text-secondary sm:text-base">
                          {item.a}
                        </p>
                      </m.dd>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}

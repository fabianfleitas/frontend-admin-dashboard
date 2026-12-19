// Sección de preguntas frecuentes con acordeón de un solo elemento abierto.
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Reveal } from './Reveal'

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
    a: 'La suscripción anual depende del límite de usuarios. La propuesta final se acuerda con la institución.',
  },
]

/** Acordeón de preguntas frecuentes; la primera pregunta inicia abierta. */
export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="border-b border-line-subtle bg-surface-raised">
      <div className="mx-auto max-w-3xl px-6 py-20">
        <Reveal className="text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-text-primary">
            Preguntas frecuentes
          </h2>
          <p className="mt-3 text-center text-text-secondary">
            Lo principal que conviene saber antes de solicitar acceso.
          </p>
        </Reveal>

        <dl className="mt-10 divide-y divide-line-subtle rounded-xl border border-line-subtle bg-surface-canvas">
          {FAQS.map((item, i) => {
            const isOpen = open === i
            return (
              <div key={item.q}>
                <dt>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm font-medium text-text-primary">{item.q}</span>
                    <ChevronDown
                      size={18}
                      className={
                        'shrink-0 text-text-tertiary transition-transform ' +
                        (isOpen ? 'rotate-180' : '')
                      }
                      aria-hidden
                    />
                  </button>
                </dt>
                {isOpen && <dd className="px-6 pb-4 text-sm text-text-secondary">{item.a}</dd>}
              </div>
            )
          })}
        </dl>
      </div>
    </section>
  )
}

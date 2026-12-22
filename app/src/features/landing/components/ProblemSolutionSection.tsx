// Sección problema/solución en dos columnas con íconos y detalle desplegable.
import { Check, MessagesSquare, X } from 'lucide-react'
import { Disclosure } from './Disclosure'
import { SectionHeading } from './SectionHeading'
import { RevealGroup, RevealItem } from './Reveal'

const PROBLEMS: string[] = [
  'Consultas repetidas todos los días sobre los mismos trámites.',
  'Información dispersa entre WhatsApp, correo, teléfono y atención presencial.',
  'Demoras y respuestas inconsistentes en los períodos de alta demanda.',
]

const SOLUTIONS: string[] = [
  'Una base documental única, indexada y versionada.',
  'Respuestas con las fuentes que las respaldan.',
  'Derivación a Secretaría cuando la consulta no está cubierta.',
]

const PROBLEM_DETAIL: string[] = [
  'Las consultas más frecuentes se repiten todos los días: calendario académico, fechas de exámenes, matrícula, aranceles y becas.',
  'La atención se reparte entre varios canales —WhatsApp, correo, teléfono y presencial— y la información queda dispersa.',
  'En los períodos de alta demanda se acumulan demoras, tiempos de espera prolongados y respuestas que no siempre son uniformes.',
  'El personal de secretaría termina dedicando su jornada a preguntas que ya están respondidas en un documento.',
]

const SOLUTION_DETAIL: string[] = [
  'Una base de conocimiento única con los reglamentos y documentos de tu institución, indexados y versionados.',
  'Respuestas generadas a partir de esa documentación, con el detalle de las fuentes que las respaldan.',
  'Derivación a Secretaría cuando la consulta no está cubierta, en lugar de inventar una respuesta.',
  'Auditoría y métricas para ver qué preguntan los estudiantes y cuándo.',
]

/** Contrapone la problemática de secretaría con la propuesta de valor. */
export function ProblemSolutionSection() {
  return (
    <section className="border-b border-line-subtle bg-surface-canvas">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <SectionHeading
          align="center"
          eyebrow="El problema y la respuesta"
          icon={MessagesSquare}
          title="Menos consultas repetidas, más tiempo para lo que sí requiere una persona"
          description="Voxia se ocupa de lo que ya está documentado y deja el resto en manos del equipo."
        />

        <RevealGroup className="mt-12 grid gap-6 md:grid-cols-2" stagger={0.12}>
          <RevealItem>
            <div className="landing-card h-full p-6 sm:p-8">
              <h3 className="flex items-center gap-2 text-sm font-semibold tracking-wide text-state-danger uppercase">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-state-danger-subtle">
                  <X size={14} aria-hidden />
                </span>
                El problema
              </h3>
              <ul className="mt-5 space-y-3">
                {PROBLEMS.map((p) => (
                  <li key={p} className="flex gap-3 text-sm leading-relaxed text-text-secondary">
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-state-danger-subtle text-state-danger"
                      aria-hidden
                    >
                      <X size={12} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <Disclosure
                className="mt-6 border-t border-line-subtle pt-4"
                summary="Ver el detalle"
              >
                <ul className="mt-3 space-y-3 text-sm leading-relaxed text-text-secondary">
                  {PROBLEM_DETAIL.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </Disclosure>
            </div>
          </RevealItem>

          <RevealItem>
            <div className="landing-card landing-card--accent h-full p-6 sm:p-8">
              <h3 className="flex items-center gap-2 text-sm font-semibold tracking-wide text-accent uppercase">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-subtle">
                  <Check size={14} aria-hidden />
                </span>
                La respuesta
              </h3>
              <ul className="mt-5 space-y-3">
                {SOLUTIONS.map((s) => (
                  <li key={s} className="flex gap-3 text-sm leading-relaxed text-text-primary">
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-white"
                      aria-hidden
                    >
                      <Check size={12} />
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
              <Disclosure
                className="mt-6 border-t border-accent-border pt-4"
                summary="Ver el detalle"
                summaryClassName="text-accent"
              >
                <ul className="mt-3 space-y-3 text-sm leading-relaxed text-text-secondary">
                  {SOLUTION_DETAIL.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </Disclosure>
            </div>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  )
}

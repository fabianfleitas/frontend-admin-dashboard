// Mockup del producto para el hero: una consulta por voz, su respuesta y las fuentes que la respaldan.
// Es ilustrativo: el contenido es un ejemplo y no depende de ninguna institución.
import type { RefObject } from 'react'
import {
  AudioLines,
  BadgeCheck,
  FileText,
  Lock,
  Mic,
  Send,
  ShieldCheck,
  TriangleAlert,
} from 'lucide-react'
import { useReducedMotion, useScroll, useTransform } from 'motion/react'
import * as m from 'motion/react-m'

interface HeroMockupProps {
  targetRef: RefObject<HTMLElement | null>
}

interface Source {
  document: string
  page: number
  category: string
  match: number
}

// Alturas base de la onda de voz; cada barra se anima con un desfase propio.
const WAVE = [0.45, 0.8, 1, 0.6, 0.9, 0.4, 0.75, 1, 0.55, 0.85, 0.35, 0.65]

const SOURCES: Source[] = [
  { document: 'Calendario académico 2026', page: 4, category: 'Calendario', match: 96 },
  { document: 'Reglamento de evaluación', page: 12, category: 'Reglamentos', match: 88 },
  { document: 'Circular de secretaría N.º 14', page: 2, category: 'Comunicados', match: 71 },
]

/** Ventana de ejemplo con chat, panel de fuentes y dos tarjetas flotantes; se desplaza levemente con el scroll. */
export function HeroMockup({ targetRef }: HeroMockupProps) {
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [24, -48])

  return (
    <div
      role="img"
      aria-label="Ejemplo ilustrativo: una consulta por voz, la respuesta del asistente y las fuentes que la respaldan."
      className="relative mx-auto mt-16 max-w-4xl"
    >
      {/* Brillo de marca y acento detrás de la ventana */}
      <div aria-hidden className="pointer-events-none absolute inset-x-[8%] -top-8 bottom-8 -z-10">
        <div className="landing-aurora landing-glow-brand absolute top-0 left-[14%] h-72 w-72 rounded-full" />
        <div
          className="landing-aurora landing-glow-accent absolute top-10 right-[14%] h-64 w-64 rounded-full"
          style={{ animationDelay: '-9s' }}
        />
      </div>

      <m.div
        style={{ y: shouldReduceMotion ? 0 : y }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        <m.div
          initial={{ y: 32 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl bg-linear-to-b from-brand-border-strong/80 via-brand-border to-brand-border p-px"
        >
          <div
            aria-hidden
            className="overflow-hidden rounded-2xl bg-surface-raised shadow-brand-lg"
          >
            {/* Barra de la ventana */}
            <div className="flex items-center gap-3 border-b border-line-subtle bg-surface-sunken/60 px-4 py-3">
              <span className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-line-default" />
                <span className="h-2.5 w-2.5 rounded-full bg-line-default" />
                <span className="h-2.5 w-2.5 rounded-full bg-line-default" />
              </span>
              <span className="mx-auto flex items-center gap-2 rounded-full border border-line-subtle bg-surface-raised px-3 py-1 text-xs whitespace-nowrap text-text-secondary">
                <img src="/brand/voxia-icon-bicolor.svg" alt="" className="h-4 w-auto" />
                Voxia · asistente académico
              </span>
              <span className="hidden items-center gap-1 text-xs whitespace-nowrap text-text-secondary sm:flex">
                <Lock size={12} aria-hidden />
                Sesión segura
              </span>
            </div>

            {/* `pb` extra en pantallas anchas: ahí las tarjetas flotantes montan sobre el borde inferior sin tapar contenido */}
            <div className="grid grid-cols-1 md:grid-cols-[1.45fr_1fr] xl:pb-16">
              {/* Conversación */}
              <div className="p-4 sm:p-6">
                <div className="ml-auto flex max-w-[88%] justify-end">
                  <div className="rounded-2xl rounded-br-md bg-brand-primary px-4 py-3 text-white shadow-brand-sm">
                    <div className="landing-waveform text-white">
                      {WAVE.map((height, i) => (
                        <span
                          key={i}
                          style={{ height: `${height * 100}%`, animationDelay: `${i * 0.09}s` }}
                        />
                      ))}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed">
                      ¿Cuándo es el segundo turno de exámenes finales?
                    </p>
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-white/80">
                      <AudioLines size={12} aria-hidden />
                      Consulta por voz, transcrita
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex max-w-[92%] items-start gap-3">
                  <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-subtle">
                    <img src="/brand/voxia-icon.svg" alt="" className="h-6 w-auto" />
                  </span>
                  <div className="rounded-2xl rounded-tl-md border border-line-subtle bg-surface-canvas px-4 py-3">
                    <p className="text-sm leading-relaxed text-text-primary">
                      El segundo turno de exámenes finales se desarrolla del{' '}
                      <strong className="font-semibold">6 al 17 de julio</strong>. La inscripción
                      cierra el <strong className="font-semibold">3 de julio</strong> por el portal
                      del estudiante.
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-state-success-subtle px-2.5 py-1 text-xs font-medium text-state-success">
                        <BadgeCheck size={12} aria-hidden />
                        Respondida con fuentes
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-line-subtle bg-surface-raised px-2.5 py-1 text-xs text-text-secondary">
                        <FileText size={12} aria-hidden />
                        {SOURCES.length} fuentes
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3 rounded-xl border border-line-default bg-surface-raised px-4 py-2.5">
                  <span className="min-w-0 flex-1 truncate text-sm text-text-secondary">
                    Escribí tu consulta o presioná el micrófono…
                  </span>
                  <span className="landing-mic-pulse relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                    <Mic size={16} aria-hidden />
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white">
                    <Send size={15} aria-hidden />
                  </span>
                </div>
              </div>

              {/* Fuentes */}
              <aside className="border-t border-line-subtle bg-surface-sunken/50 p-4 sm:p-6 md:border-t-0 md:border-l">
                <div className="flex items-center justify-between">
                  <p className="flex items-center gap-2 text-sm font-semibold text-text-primary">
                    <FileText size={16} className="text-brand-primary" aria-hidden />
                    Fuentes de la respuesta
                  </p>
                  <span className="rounded-full bg-brand-subtle px-2 py-0.5 text-xs font-medium text-brand-primary">
                    {SOURCES.length}
                  </span>
                </div>
                <ul className="mt-4 space-y-3">
                  {SOURCES.map((source) => (
                    <li
                      key={source.document}
                      className="rounded-xl border border-line-subtle bg-surface-raised p-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm font-medium text-text-primary">{source.document}</p>
                        <span className="shrink-0 text-xs text-text-secondary">
                          pág. {source.page}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center gap-2 text-xs text-text-secondary">
                        <span className="rounded-full bg-surface-sunken px-2 py-0.5">
                          {source.category}
                        </span>
                        <span className="tabular-nums">{source.match} % de coincidencia</span>
                      </div>
                      <div className="mt-2 h-1 overflow-hidden rounded-full bg-surface-sunken">
                        <div
                          className="h-full rounded-full bg-brand-primary"
                          style={{ width: `${source.match}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs leading-relaxed text-text-secondary">
                  Cada dato citado se puede rastrear hasta su documento y su página.
                </p>
              </aside>
            </div>
          </div>
        </m.div>
      </m.div>

      {/* Tarjetas flotantes: montan sobre las esquinas inferiores de la ventana */}
      <div
        aria-hidden
        className="landing-card absolute -right-10 -bottom-10 z-10 hidden w-56 p-4 xl:block"
      >
        <p className="flex items-center gap-2 text-sm font-semibold text-text-primary">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-state-warning-subtle text-state-warning">
            <TriangleAlert size={14} aria-hidden />
          </span>
          Derivado a Secretaría
        </p>
        <p className="mt-2 text-xs leading-relaxed text-text-secondary">
          La consulta no está en la base. Queda registrada para que el equipo la responda.
        </p>
      </div>
      <div
        aria-hidden
        className="landing-card absolute -bottom-10 -left-10 z-10 hidden w-56 p-4 xl:block"
      >
        <p className="flex items-center gap-2 text-sm font-semibold text-text-primary">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-subtle text-accent">
            <ShieldCheck size={14} aria-hidden />
          </span>
          Datos anonimizados
        </p>
        <p className="mt-2 text-xs leading-relaxed text-text-secondary">
          Cédula y nombres se enmascaran antes de consultar a los servicios de IA.
        </p>
      </div>
    </div>
  )
}

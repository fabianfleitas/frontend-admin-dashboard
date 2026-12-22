// Sección de evidencia: resultados del diagnóstico previo al desarrollo, sobre fondo oscuro y con conteo animado.
import { ChartNoAxesColumn } from 'lucide-react'
import { Disclosure } from './Disclosure'
import { SectionHeading } from './SectionHeading'
import { RevealGroup, RevealItem } from './Reveal'
import { useCountUp } from '../hooks/useCountUp'

interface Stat {
  /** Cifra a animar. */
  value: number
  decimals: number
  suffix: string
  label: string
  source: string
}

// Estadísticas declaradas por 40 participantes; cada una indica su base de respuestas.
const STATS: Stat[] = [
  {
    value: 87.5,
    decimals: 1,
    suffix: ' %',
    label: 'atiende al menos 20 consultas en un día laboral promedio',
    source: '35 de 40 respuestas',
  },
  {
    value: 74.4,
    decimals: 1,
    suffix: ' %',
    label: 'estima que al menos el 41 % de las consultas son repetitivas o documentables',
    source: '29 de 39 respuestas estimables',
  },
  {
    value: 4.17,
    decimals: 2,
    suffix: ' / 5',
    label: 'confianza en una herramienta que use solo documentación oficial',
    source: '33 de 40 respuestas',
  },
  {
    value: 4.53,
    decimals: 2,
    suffix: ' / 5',
    label: 'protección de datos personales considerada importante',
    source: '36 de 40 respuestas',
  },
]

function formatStat(value: number, decimals: number) {
  return value.toLocaleString('es', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

/** Una tarjeta de estadística: el conteo arranca cuando la tarjeta entra en viewport. */
function StatCard({ stat }: { stat: Stat }) {
  const { ref, display } = useCountUp(stat.value)

  return (
    <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors duration-300 hover:bg-white/[0.07]">
      <dt className="sr-only">{stat.label}</dt>
      <dd
        ref={ref}
        className="font-brand text-4xl font-semibold tracking-tight text-accent-on-dark tabular-nums"
      >
        {formatStat(display, stat.decimals)}
        <span className="text-2xl">{stat.suffix}</span>
      </dd>
      <p className="mt-3 text-sm leading-relaxed text-text-on-dark">{stat.label}</p>
      <p className="mt-4 text-xs text-text-on-dark-secondary">{stat.source}</p>
    </div>
  )
}

/** Muestra las métricas del diagnóstico y una aclaración sobre su alcance. */
export function EvidenciaSection() {
  return (
    <section
      id="evidencia"
      className="relative overflow-hidden bg-surface-inverse text-text-on-dark"
    >
      {/* Fondo: degradado de marca y rejilla tenue */}
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-br from-brand-900 via-surface-inverse to-surface-inverse"
      />
      <div
        aria-hidden
        className="landing-grid landing-grid--dark landing-fade-mask absolute inset-0"
      />
      <div
        aria-hidden
        className="landing-aurora landing-glow-accent absolute top-1/3 right-[4%] h-80 w-80 rounded-full"
        style={{ animationDelay: '-6s' }}
      />

      <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="flex items-start justify-between gap-8">
          <SectionHeading
            tone="dark"
            eyebrow="Diagnóstico con 40 personas de secretarías"
            icon={ChartNoAxesColumn}
            title="El problema, medido antes de construir la solución"
            description="Cuestionario aplicado a 40 personas de secretarías de instituciones privadas de Asunción."
          />
          <img
            src="/brand/voxia-icon-inverse.svg"
            alt=""
            aria-hidden
            className="mt-1 hidden w-20 shrink-0 sm:block lg:w-24"
          />
        </div>

        <RevealGroup as="dl" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat) => (
            <RevealItem as="div" key={stat.label} className="h-full">
              <StatCard stat={stat} />
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4">
          <Disclosure
            summary="Cómo leer estos datos"
            summaryClassName="font-semibold text-text-on-dark"
          >
            <p className="mt-2 text-sm leading-relaxed text-text-on-dark-secondary">
              Son percepciones y condiciones declaradas por los participantes del diagnóstico. No
              son mediciones del desempeño del sistema: la verificación técnica de la precisión de
              las respuestas se realiza aparte, sobre un conjunto de consultas de prueba.
            </p>
          </Disclosure>
        </div>
      </div>
    </section>
  )
}

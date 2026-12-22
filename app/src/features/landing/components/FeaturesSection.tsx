// Sección de funcionalidades verificables del producto, en grilla tipo bento (dos tarjetas grandes + cuatro chicas).
import {
  Mic,
  Files,
  ShieldCheck,
  UserRoundCheck,
  BarChart3,
  FileSearch,
  Sparkles,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Disclosure } from './Disclosure'
import { SectionHeading } from './SectionHeading'
import { RevealGroup, RevealItem } from './Reveal'

interface Feature {
  icon: LucideIcon
  title: string
  benefit: string
  detail: string
  /** `wide` ocupa dos columnas en pantallas anchas. */
  wide?: boolean
}

const FEATURES: Feature[] = [
  {
    icon: Mic,
    title: 'Consulta por voz o texto',
    benefit: 'Escribís o hablás tu consulta y recibís la respuesta en el navegador.',
    detail:
      'La consulta de voz se transcribe a texto y la respuesta puede escucharse sintetizada. Funciona sobre navegadores modernos, sin centrales telefónicas externas.',
    wide: true,
  },
  {
    icon: FileSearch,
    title: 'Respuestas con fuentes verificables',
    benefit: 'Ves de qué documento y de qué página sale cada respuesta.',
    detail:
      'Cada respuesta se genera con fragmentos de tu documentación institucional y podés abrir el panel de fuentes para comprobar el origen.',
    wide: true,
  },
  {
    icon: Files,
    title: 'Base de conocimiento versionada',
    benefit: 'PDFs indexados, categorizados y con historial de versiones.',
    detail:
      'Subís los PDFs, el sistema los procesa, los indexa y los categoriza. Podés cargar nuevas versiones, reindexar y desactivar los que ya no apliquen.',
  },
  {
    icon: ShieldCheck,
    title: 'Privacidad y aislamiento institucional',
    benefit: 'Los datos personales se anonimizan antes de procesarse.',
    detail:
      'Cédula y nombres se enmascaran antes de enviar la consulta a los servicios de IA, y la información de cada institución se mantiene separada de las demás.',
  },
  {
    icon: UserRoundCheck,
    title: 'Supervisión, derivación y auditoría',
    benefit: 'Cada consulta queda registrada, con responsable y estado.',
    detail:
      'El equipo consulta las conversaciones, resuelve las derivaciones pendientes y revisa el registro de acciones sobre documentos, categorías y facturación.',
  },
  {
    icon: BarChart3,
    title: 'Analítica y control de calidad',
    benefit: 'Métricas por período, categoría y modelo.',
    detail:
      'Consultas totales, tiempos de respuesta, uso de cada documento y puntuaciones de fidelidad y relevancia por respuesta, con exportación a CSV.',
  },
]

/** Grilla de funcionalidades con detalle desplegable por tarjeta. */
export function FeaturesSection() {
  return (
    <section id="features" className="border-b border-line-subtle bg-surface-raised">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <SectionHeading
          eyebrow="Funciones"
          icon={Sparkles}
          title="Lo que el sistema hace, en concreto"
          description="Cada punto corresponde a una funcionalidad implementada y verificable, no a una promesa de roadmap."
        />

        <RevealGroup className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <RevealItem key={f.title} className={cn(f.wide && 'lg:col-span-2')}>
              <article
                className={cn(
                  'landing-card h-full p-6',
                  f.wide && 'flex gap-5 bg-linear-to-br from-brand-subtle to-surface-raised',
                )}
              >
                <span
                  className={cn(
                    'flex shrink-0 items-center justify-center rounded-xl bg-brand-subtle text-brand-primary',
                    f.wide ? 'h-12 w-12' : 'h-10 w-10',
                  )}
                >
                  <f.icon size={f.wide ? 22 : 20} aria-hidden />
                </span>
                <div className="flex flex-1 flex-col">
                  <h3
                    className={cn(
                      'mt-4 font-semibold tracking-tight text-text-primary',
                      f.wide && 'mt-0 text-lg',
                    )}
                  >
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed font-medium text-accent">
                    {f.benefit}
                  </p>
                  <Disclosure className="mt-auto pt-4" summary="Ver más">
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">{f.detail}</p>
                  </Disclosure>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}

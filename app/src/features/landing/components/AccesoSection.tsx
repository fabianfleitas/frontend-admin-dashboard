// Sección pública de acceso: perfiles de la plataforma y CTA de solicitud.
import { Link } from 'react-router-dom'
import { ArrowRight, Check, GraduationCap, Building2, ShieldCheck, KeyRound } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Disclosure } from './Disclosure'
import { SectionHeading } from './SectionHeading'
import { Reveal, RevealGroup, RevealItem } from './Reveal'

interface Interface {
  icon: LucideIcon
  audience: string
  description: string
  capabilities: string[]
}

const INTERFACES: Interface[] = [
  {
    icon: GraduationCap,
    audience: 'Estudiantes',
    description: 'Consultan por voz o texto y ven las fuentes de cada respuesta.',
    capabilities: [
      'Consulta por voz o texto',
      'Panel de fuentes por respuesta',
      'Retroalimentación de cada respuesta',
    ],
  },
  {
    icon: Building2,
    audience: 'Administración institucional',
    description: 'El equipo gestiona la documentación y supervisa al asistente.',
    capabilities: [
      'Documentos, categorías y versiones',
      'Conversaciones y derivaciones',
      'Analítica, auditoría y facturación',
    ],
  },
  {
    icon: ShieldCheck,
    audience: 'Administración de plataforma',
    description: 'Gestiona instituciones, accesos, planes y suscripciones desde una consola.',
    capabilities: [
      'Instituciones, miembros y usuarios',
      'Planes y suscripciones',
      'Métricas y auditoría globales',
    ],
  },
]

/** Presenta las tres interfaces (estudiante, administración institucional y plataforma). */
export function AccesoSection() {
  return (
    <section id="acceso" className="border-b border-line-subtle bg-surface-raised">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <SectionHeading
          eyebrow="Acceso"
          icon={KeyRound}
          title="Una plataforma, tres interfaces"
          description="Cada perfil entra a la parte del sistema que le corresponde, con sus permisos y sin acceso a la información de otras instituciones."
        />

        <RevealGroup className="mt-12 grid gap-5 md:grid-cols-3">
          {INTERFACES.map((item) => (
            <RevealItem key={item.audience} className="h-full">
              <div className="landing-card flex h-full flex-col p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-subtle text-brand-primary">
                  <item.icon size={22} aria-hidden />
                </span>
                <h3 className="mt-4 text-base font-semibold tracking-tight text-text-primary">
                  {item.audience}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {item.description}
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-line-subtle pt-5">
                  {item.capabilities.map((c) => (
                    <li key={c} className="flex gap-2.5 text-sm leading-relaxed text-text-primary">
                      <span
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-subtle text-accent"
                        aria-hidden
                      >
                        <Check size={12} />
                      </span>
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-14">
          <div className="landing-card landing-card--dark relative overflow-hidden rounded-2xl p-6 text-center sm:p-10">
            {/* Resplandor decorativo */}
            <div
              aria-hidden
              className="landing-aurora landing-glow-accent landing-glow--soft absolute -top-20 -right-10 h-64 w-64 rounded-full"
            />
            <div className="relative">
              <h3 className="font-brand text-2xl font-bold tracking-tight md:text-3xl">
                El acceso se habilita por institución
              </h3>
              <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-text-on-dark-secondary">
                No hay registro público: el administrador solicita la habilitación y se crea la
                cuenta de cada persona con su perfil.
              </p>
              <Disclosure
                className="mx-auto mt-4 max-w-2xl"
                summary="Ver condiciones"
                summaryClassName="justify-center text-accent-on-dark"
              >
                <p className="mt-2 text-sm leading-relaxed text-text-on-dark-secondary">
                  Las condiciones comerciales —planes, alcance y facturación— se acuerdan con la
                  institución antes de habilitar el servicio.
                </p>
              </Disclosure>
              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  to="/solicitar-acceso"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-white px-7 text-sm font-semibold text-brand-900 shadow-brand-md transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-brand-lg sm:w-auto"
                >
                  Solicitar acceso
                  <ArrowRight size={16} aria-hidden />
                </Link>
                <button
                  type="button"
                  onClick={() => (window.location.href = '/login')}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-white/25 px-7 text-sm font-semibold text-white transition-colors duration-300 hover:bg-white/10 sm:w-auto"
                >
                  Iniciar sesión
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

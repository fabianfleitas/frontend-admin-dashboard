// Sección de planes y condiciones comerciales de referencia.
// Si el contacto institucional no está configurado, el CTA de propuesta se reemplaza por un texto.
import { Building2, Gauge, HandCoins, Info, Mail, Plug, Users } from 'lucide-react'
import { mailtoPropuesta } from '@/lib/contacto'
import { cn } from '@/lib/utils'
import { AVISO_REFERENCIA, CONDICIONES, PLANES, formatearGuaranies } from '../data/planes'
import { Disclosure } from './Disclosure'
import { SectionHeading } from './SectionHeading'
import { Reveal, RevealGroup, RevealItem } from './Reveal'

// Ícono por id de condición; las condiciones sin ícono se muestran sin él.
const ICONOS: Record<string, typeof Users> = {
  implementacion: Building2,
  integracion: Plug,
  'consumo-ia': Gauge,
}

/** Barra de capacidad de cada plan, proporcional al plan más grande. */
function capacidadRelativa(maxUsuarios: number) {
  const mayor = Math.max(...PLANES.map((plan) => plan.maxUsuarios))
  return Math.round((maxUsuarios / mayor) * 100)
}

/** Lista planes mensuales, servicios cotizados aparte y el enlace de propuesta si está configurado. */
export function PlanesSection() {
  const mailto = mailtoPropuesta()

  return (
    <section id="planes" className="border-b border-line-subtle bg-surface-canvas">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <SectionHeading
          eyebrow="Planes mensuales"
          icon={HandCoins}
          title="Planes y condiciones de contratación"
          description="La suscripción mensual depende del límite de usuarios. Implementación e integraciones se cotizan aparte."
        />

        <div className="landing-card landing-card--static mt-8 flex items-start gap-3 px-5 py-4">
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-subtle text-brand-primary">
            <Info size={15} aria-hidden />
          </span>
          <Disclosure
            summary="Importes de referencia; la propuesta final se acuerda con la institución."
            summaryClassName="text-text-secondary"
          >
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">{AVISO_REFERENCIA}</p>
          </Disclosure>
        </div>

        <RevealGroup as="ul" className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-5">
          {PLANES.map((plan) => {
            const destacado = Boolean(plan.etiqueta)
            return (
              <RevealItem
                as="li"
                key={plan.id}
                className={cn(destacado && 'col-span-2 lg:col-span-1')}
              >
                <div
                  className={cn(
                    'landing-card flex h-full flex-col p-5',
                    destacado && 'landing-card--featured',
                  )}
                >
                  <div className="flex min-h-6 items-center justify-between gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-subtle text-brand-primary">
                      <Users size={16} aria-hidden />
                    </span>
                    {plan.etiqueta && (
                      <span className="rounded-full bg-brand-primary px-2.5 py-0.5 text-xs font-medium text-white">
                        {plan.etiqueta}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 font-brand text-base leading-snug font-semibold text-text-primary">
                    {plan.nombre}
                  </h3>
                  <p className="mt-1 text-xs text-text-secondary">
                    Hasta {plan.maxUsuarios.toLocaleString('es-PY')} usuarios
                  </p>
                  <div
                    className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface-sunken"
                    role="presentation"
                  >
                    <div
                      className={cn(
                        'h-full rounded-full',
                        destacado ? 'bg-accent' : 'bg-brand-primary/60',
                      )}
                      style={{ width: `${capacidadRelativa(plan.maxUsuarios)}%` }}
                    />
                  </div>
                  <p className="mt-auto pt-4 text-xs text-text-secondary">Por mes</p>
                  <p className="font-brand text-base font-semibold text-text-primary tabular-nums">
                    {formatearGuaranies(plan.precioMensual)}
                  </p>
                </div>
              </RevealItem>
            )
          })}
        </RevealGroup>

        <Reveal className="mt-14">
          <h3 className="font-brand text-2xl font-bold tracking-tight text-text-primary">
            Servicios que se cotizan por separado
          </h3>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-text-secondary">
            Estos cargos son independientes del precio mensual del plan y se incorporan según lo que
            la institución requiera.
          </p>
        </Reveal>
        <RevealGroup className="mt-6 grid gap-5 md:grid-cols-3">
          {CONDICIONES.map((c) => {
            const Icono = ICONOS[c.id]
            return (
              <RevealItem key={c.id} className="h-full">
                <div className="landing-card flex h-full flex-col p-6">
                  {Icono && (
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-subtle text-brand-primary"
                      aria-hidden
                    >
                      <Icono size={20} />
                    </span>
                  )}
                  <h4 className="mt-4 text-base font-semibold text-text-primary">{c.concepto}</h4>
                  <p className="mt-3 font-brand text-xl font-semibold text-text-primary tabular-nums">
                    {formatearGuaranies(c.monto)}
                  </p>
                  {c.periodicidad && (
                    <p className="mt-1 text-sm text-text-secondary">{c.periodicidad}</p>
                  )}
                  <Disclosure className="mt-auto pt-4" summary="Ver más">
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">{c.alcance}</p>
                    {c.nota && (
                      <p className="mt-2 text-xs leading-relaxed text-text-secondary">{c.nota}</p>
                    )}
                  </Disclosure>
                </div>
              </RevealItem>
            )
          })}
        </RevealGroup>

        <Reveal className="mt-14">
          <div className="landing-card flex flex-col items-start gap-6 p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent text-white">
                <Mail size={20} aria-hidden />
              </span>
              <div>
                <h3 className="text-lg font-semibold tracking-tight text-text-primary">
                  ¿Necesitás una propuesta para tu institución?
                </h3>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-text-secondary">
                  Contanos tu cantidad de usuarios y te enviamos una propuesta a medida.
                </p>
              </div>
            </div>
            {mailto ? (
              <a
                href={mailto}
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-brand-primary px-6 text-sm font-semibold text-white shadow-brand-sm transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-0.5 hover:bg-brand-primary-hover hover:shadow-brand-md"
              >
                <Mail size={16} aria-hidden />
                Solicitar propuesta
              </a>
            ) : (
              <p className="max-w-xs text-sm leading-relaxed text-text-secondary">
                Las condiciones comerciales se coordinan con la institución que solicita la
                habilitación del acceso.
              </p>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

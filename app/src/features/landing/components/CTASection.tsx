// CTA final de la landing con acceso directo al login.
import { ArrowRight } from 'lucide-react'
import { BrandLogo } from '@/components/common/BrandLogo'
import { Reveal } from './Reveal'

/** Bloque de cierre con marca y botón para acceder al panel. */
export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-surface-inverse text-white">
      {/* Fondo: degradado de marca, rejilla y resplandor */}
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-br from-brand-900 via-surface-inverse to-surface-inverse"
      />
      <div
        aria-hidden
        className="landing-grid landing-grid--dark landing-fade-mask--center absolute inset-0"
      />
      <div
        aria-hidden
        className="landing-aurora landing-glow-accent landing-glow--soft absolute bottom-0 left-1/2 h-80 w-[42rem] max-w-full rounded-full"
      />

      <Reveal className="relative mx-auto max-w-4xl px-6 py-20 text-center md:py-28">
        <BrandLogo
          className="h-9"
          sloganClassName="vx-slogan--on-dark text-center text-xs"
          align="center"
          inverted
        />
        <h2 className="mt-10 font-brand text-3xl leading-[1.1] font-bold tracking-tight md:text-5xl">
          ¿Empezamos con la documentación de tu institución?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-text-on-dark-secondary md:text-lg">
          Coordinamos la habilitación con el administrador de tu institución.
        </p>
        <div className="mt-9 flex justify-center">
          <button
            type="button"
            onClick={() => (window.location.href = '/login')}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-white px-7 text-sm font-semibold text-brand-900 shadow-brand-md transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-brand-lg hover:brightness-95 sm:w-auto"
          >
            Acceder al panel
            <ArrowRight size={16} aria-hidden />
          </button>
        </div>
      </Reveal>
    </section>
  )
}

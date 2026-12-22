// Hero principal de la landing con fondo parallax, mockup del producto y CTAs de solicitud/tour.
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { ParallaxBackground } from './ParallaxBackground'
import { HeroMockup } from './HeroMockup'
import { Reveal } from './Reveal'

/** Cabecera de la landing; referencia el contenedor para el efecto parallax. */
export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null)

  return (
    <section id="hero" ref={heroRef} className="relative overflow-hidden">
      <ParallaxBackground targetRef={heroRef} />
      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-surface-raised/80 px-3 py-1 text-xs font-medium text-brand-primary shadow-brand-xs">
              <img src="/brand/voxia-icon.svg" alt="" aria-hidden className="h-4 w-auto" />
              Asistente académico por voz y texto
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 font-brand text-4xl leading-[1.05] font-bold tracking-tight text-text-primary sm:text-5xl md:text-6xl lg:text-7xl">
              Atención académica por voz, basada en{' '}
              <span className="landing-gradient-text">tu documentación</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-text-secondary md:text-xl">
              Responde consultas de calendario, exámenes, matrícula, aranceles y becas usando los
              documentos de tu institución.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/solicitar-acceso"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-primary px-7 text-sm font-semibold text-white shadow-brand-md transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-0.5 hover:bg-brand-primary-hover hover:shadow-brand-lg sm:w-auto"
              >
                Solicitar acceso
                <ArrowRight size={16} aria-hidden />
              </Link>
              <a
                href="#tour"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-brand-border-strong bg-surface-raised/70 px-7 text-sm font-semibold text-text-primary backdrop-blur transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-0.5 hover:bg-surface-raised hover:shadow-brand-md sm:w-auto"
              >
                Ver cómo funciona
              </a>
            </div>
            <p className="mt-5 text-xs text-text-secondary">
              El acceso se habilita por institución. Funciona en el navegador, sin instalación.
            </p>
          </Reveal>
        </div>

        <HeroMockup targetRef={heroRef} />
      </div>
    </section>
  )
}

// Hero principal de la landing con fondo parallax y CTAs de solicitud/tour.
import { useRef } from 'react'
import { ArrowRight, Mic } from 'lucide-react'
import { Button } from '@/components/common/Button'
import { ParallaxBackground } from './ParallaxBackground'
import { Reveal } from './Reveal'

/** Cabecera de la landing; referencia el contenedor para el efecto parallax. */
export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null)

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative overflow-hidden border-b border-line-subtle bg-surface-canvas"
    >
      <ParallaxBackground targetRef={heroRef} />
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-subtle px-3 py-1 text-xs font-medium text-brand-primary">
              <Mic size={14} aria-hidden />
              Asistente académico por voz y texto
            </span>
          </Reveal>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-text-primary md:text-5xl">
            Atención académica por voz, basada en tu documentación
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-text-secondary">
            Responde consultas de calendario, exámenes, matrícula, aranceles y becas usando los
            documentos de tu institución.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              size="md"
              className="h-11 w-full bg-brand-primary px-6 text-sm text-white hover:bg-brand-primary-hover sm:w-auto"
              onClick={() => (window.location.href = '/solicitar-acceso')}
            >
              Solicitar acceso
              <ArrowRight size={16} aria-hidden />
            </Button>
            <Button
              variant="secondary"
              size="md"
              className="h-11 w-full border-line-default bg-surface-raised px-6 text-sm text-text-primary hover:bg-surface-sunken sm:w-auto"
              onClick={() =>
                document.getElementById('tour')?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Ver cómo funciona
            </Button>
          </div>
          <p className="mt-4 text-xs text-text-secondary">
            El acceso se habilita por institución. Funciona en el navegador, sin instalación.
          </p>
        </div>
      </div>
    </section>
  )
}

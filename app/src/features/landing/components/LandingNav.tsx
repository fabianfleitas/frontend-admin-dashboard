// Barra de navegación fija de la landing con anclas, progreso de scroll y accesos a login/solicitud.
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LogIn } from 'lucide-react'
import { useScroll, useSpring } from 'motion/react'
import * as m from 'motion/react-m'
import { Button } from '@/components/common/Button'
import { BrandLogo } from '@/components/common/BrandLogo'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { href: '#features', label: 'Funciones' },
  { href: '#tour', label: 'Cómo funciona' },
  { href: '#evidencia', label: 'Evidencia' },
  { href: '#planes', label: 'Planes' },
  { href: '#faq', label: 'FAQ' },
]

/** Navegación superior; transparente al inicio y con fondo al hacer scroll. Las anclas apuntan a ids de secciones. */
export function LandingNav() {
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full border-b transition-[background-color,border-color,box-shadow] duration-300',
        scrolled
          ? 'border-line-subtle bg-surface-raised/90 shadow-brand-xs backdrop-blur-md'
          : 'border-transparent bg-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link to="/" className="rounded-sm">
          <BrandLogo className="h-8" sloganClassName="text-[10px] leading-none" />
        </Link>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Secciones">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              className="text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="hidden sm:inline-flex"
            onClick={() => (window.location.href = '/login')}
          >
            <LogIn size={16} aria-hidden />
            Iniciar sesión
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="sm:hidden"
            aria-label="Iniciar sesión"
            onClick={() => (window.location.href = '/login')}
          >
            <LogIn size={16} aria-hidden />
          </Button>
          <Button
            size="sm"
            className="bg-brand-primary text-white shadow-brand-sm hover:bg-brand-primary-hover"
            onClick={() => navigate('/solicitar-acceso')}
          >
            Solicitar acceso
          </Button>
        </div>
      </div>
      <m.div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-linear-to-r from-brand-primary to-accent"
        style={{ scaleX: progress }}
      />
    </header>
  )
}

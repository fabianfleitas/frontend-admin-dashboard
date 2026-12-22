import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import { BrandLogo } from '@/components/common/BrandLogo'
import { useMe } from '@/features/auth/hooks/useMe'

// Estructura principal del dashboard: barra lateral fija, cabecera y contenido enrutado.

/** Rutas accesibles cuando la suscripción institucional está vencida (solo ADMIN). */
const BILLING_PATH = '/billing'

/**
 * Layout con `Sidebar`, `Header` y un `<main>` que aloja el `Outlet`.
 *
 * Bloqueo por suscripción vencida: si el usuario es miembro institucional (no
 * platform admin) y `GET /me` informa `suscripcion_vigente=false`, se redirige a
 * `/suscripcion-vencida`. El único módulo que sigue accesible es Facturación
 * (modo renovación, sin menú lateral) para que el ADMIN pueda pagar.
 */
export function DashboardLayout() {
  const location = useLocation()
  const { hasMembership, isPlatformAdmin, suscripcionVigente } = useMe()

  const suscripcionBloqueada = hasMembership && !isPlatformAdmin && !suscripcionVigente

  if (suscripcionBloqueada) {
    if (location.pathname !== BILLING_PATH) {
      return <Navigate to="/suscripcion-vencida" replace />
    }
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <header className="flex items-center justify-between border-b bg-surface px-6 py-3">
          <BrandLogo className="h-7" sloganClassName="hidden" />
          <span className="rounded-full bg-warning-subtle px-3 py-1 text-xs font-medium text-warning">
            Suscripción vencida · modo renovación
          </span>
        </header>
        <main className="flex-1 overflow-y-auto px-6 py-6">
          <Outlet />
        </main>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex min-h-screen flex-1 flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto px-6 py-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

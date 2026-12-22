import { type ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useSession } from '@/features/auth/hooks/useSession'
import { useMe } from '@/features/auth/hooks/useMe'
import { toast } from '@/stores/toast.store'
import { BrandLogo } from '@/components/common/BrandLogo'

// Guard de rutas basado en la sesión Supabase y las capacidades de `GET /me`.

export type RouteGuard = 'authenticated' | 'member' | 'staff' | 'admin' | 'platform'

interface ProtectedRouteProps {
  children: ReactNode
  guard?: RouteGuard
}

// El admin de plataforma pasa solo los guards de su vista (Panel y Plataforma).
function evaluateGuard(
  guard: RouteGuard,
  caps: { hasMembership: boolean; isStaff: boolean; isAdmin: boolean; isPlatformAdmin: boolean },
): boolean {
  if (guard === 'authenticated') return true
  if (guard === 'platform') return caps.isPlatformAdmin
  if (caps.isPlatformAdmin) return guard === 'member'
  if (guard === 'member') return caps.hasMembership
  if (guard === 'staff') return caps.isStaff
  if (guard === 'admin') return caps.isAdmin
  return true
}

/**
 * Protege el árbol de rutas según el nivel `guard`.
 * Muestra estados de verificación de sesión/permisos, redirige a `/login` sin
 * sesión, a `/sin-membresia` sin membresía institucional y a `/dashboard` si
 * el perfil no cumple el guard solicitado.
 */
export function ProtectedRoute({ children, guard = 'authenticated' }: ProtectedRouteProps) {
  const { isAuthenticated, sessionLoaded } = useSession()
  const { isLoading, hasMembership, isAdmin, isStaff, isPlatformAdmin } = useMe()
  const location = useLocation()

  const capabilities = { hasMembership, isAdmin, isStaff, isPlatformAdmin }

  if (!sessionLoaded) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6">
        <BrandLogo className="h-8" sloganClassName="text-[10px] leading-none" />
        <div className="text-sm text-muted-foreground" role="status">
          Verificando sesión…
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  if (guard === 'authenticated') {
    return <>{children}</>
  }

  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6">
        <BrandLogo className="h-8" sloganClassName="text-[10px] leading-none" />
        <div className="text-sm text-muted-foreground" role="status">
          Verificando permisos…
        </div>
      </div>
    )
  }

  // Un usuario autenticado sin membresía institucional activa ni privilegios de
  // plataforma no puede acceder a módulos administrativos.
  if (!hasMembership && !isPlatformAdmin) {
    return <Navigate to="/sin-membresia" replace state={{ from: location.pathname }} />
  }

  // El admin de plataforma tiene su propia vista (Panel mínimo + Plataforma):
  // cualquier módulo institucional escrito por URL lo devuelve al Panel.
  if (isPlatformAdmin && guard !== 'member' && guard !== 'platform') {
    return <Navigate to="/dashboard" replace />
  }

  if (!evaluateGuard(guard, capabilities)) {
    toast.error('Acceso no autorizado', 'Tu perfil no tiene permiso para esta sección.')
    return <Navigate to="/dashboard" replace />
  }

  return <>{children}</>
}
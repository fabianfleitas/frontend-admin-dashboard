/**
 * Pantalla de bloqueo del admin-dashboard cuando la suscripción institucional
 * está vencida (o no existe). Solo aplica al panel: el módulo del estudiante
 * sigue funcionando con normalidad.
 *
 * - ADMIN institucional: puede ir a Facturación a renovar (botón "Renovar plan").
 * - SECRETARIA: no gestiona facturación; se le indica que contacte al administrador.
 */
import { Navigate, useNavigate } from 'react-router-dom'
import { CalendarX2, CreditCard, LogOut } from 'lucide-react'
import { Button } from '@/components/common/Button'
import { BrandLogo } from '@/components/common/BrandLogo'
import { supabase } from '@/lib/supabase'
import { useAuthStore } from '@/stores/auth.store'
import { useMe } from '@/features/auth/hooks/useMe'
import { memberTypeLabel } from '@/lib/roles'
import { subscriptionStatusLabel } from '@/lib/subscription'

export function SubscriptionExpiredPage() {
  const navigate = useNavigate()
  const setUser = useAuthStore((s) => s.setUser)
  const {
    isLoading,
    isPlatformAdmin,
    isAdmin,
    hasMembership,
    memberType,
    fullName,
    institucionNombre,
    suscripcionEstado,
    suscripcionVigente,
  } = useMe()

  async function handleLogout() {
    await supabase.auth.signOut()
    setUser(null)
    navigate('/login', { replace: true })
  }

  if (isLoading) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6">
        <BrandLogo className="h-8" sloganClassName="text-[10px] leading-none" />
        <div className="text-sm text-muted-foreground" role="status">
          Verificando suscripción…
        </div>
      </main>
    )
  }

  const bloqueada = hasMembership && !isPlatformAdmin && !suscripcionVigente

  // Si la suscripción está vigente (o se acaba de renovar) no hay nada que bloquear.
  if (!bloqueada) {
    return <Navigate to={isPlatformAdmin ? '/platform' : '/dashboard'} replace />
  }

  const estadoLabel = subscriptionStatusLabel(suscripcionEstado)

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 py-10">
      <div className="mb-8">
        <BrandLogo className="h-9" align="center" sloganClassName="text-[11px] leading-none" />
      </div>
      <div className="w-full max-w-lg rounded-lg border bg-surface p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-warning-subtle text-warning">
          <CalendarX2 size={24} aria-hidden />
        </div>
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Panel administrativo
        </p>
        <h1 className="mt-1 text-xl font-semibold tracking-tight text-foreground">
          Suscripción {estadoLabel.toLowerCase()}
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          La suscripción institucional de{' '}
          <span className="font-medium text-foreground">
            {institucionNombre ?? 'tu institución'}
          </span>{' '}
          no se encuentra vigente, por lo que el acceso al panel administrativo quedó
          suspendido. El asistente académico para estudiantes continúa funcionando con
          normalidad.
        </p>

        <dl className="mt-6 grid grid-cols-1 gap-2 rounded-md border bg-background/60 p-4 text-left text-sm sm:grid-cols-3">
          <div>
            <dt className="text-xs text-muted-foreground">Estado</dt>
            <dd className="font-medium text-foreground">{estadoLabel}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Institución</dt>
            <dd className="font-medium text-foreground">{institucionNombre ?? '—'}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Perfil</dt>
            <dd className="font-medium text-foreground">
              {memberTypeLabel(memberType)}
              {fullName ? ` · ${fullName}` : ''}
            </dd>
          </div>
        </dl>

        {isAdmin ? (
          <>
            <p className="mt-5 text-sm text-muted-foreground">
              Como administrador institucional podés renovar el plan para restablecer el
              acceso del panel.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Button onClick={() => navigate('/billing')} className="w-full gap-2">
                <CreditCard size={16} aria-hidden /> Renovar plan
              </Button>
              <Button variant="secondary" onClick={handleLogout} className="w-full gap-2">
                <LogOut size={16} aria-hidden /> Cerrar sesión
              </Button>
            </div>
          </>
        ) : (
          <>
            <p className="mt-5 text-sm text-muted-foreground">
              La renovación del plan la gestiona el administrador institucional. Contactá a
              tu administrador para restablecer el acceso.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Button variant="secondary" onClick={handleLogout} className="w-full gap-2">
                <LogOut size={16} aria-hidden /> Cerrar sesión
              </Button>
            </div>
          </>
        )}
      </div>
      <p className="mt-6 max-w-md text-center text-xs text-muted-foreground">
        ¿Necesitás ayuda? Escribí a soporte@voxia.app indicando el nombre de tu institución.
      </p>
    </main>
  )
}

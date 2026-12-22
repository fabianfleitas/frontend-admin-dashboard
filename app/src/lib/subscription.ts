import type { UserOut } from '@/features/users/types'

/**
 * Helpers del bloqueo por suscripción del admin-dashboard.
 *
 * El backend expone `suscripcion_estado` y `suscripcion_vigente` en `GET /me`.
 * Solo aplica al panel administrativo: el módulo del estudiante no consulta la
 * vigencia y sigue operativo aunque la suscripción esté vencida.
 */

type SubscriptionProfile = Pick<UserOut, 'suscripcion_estado' | 'suscripcion_vigente'>

/** La suscripción institucional está vigente según `GET /me`. */
export function isSubscriptionCurrent(user: SubscriptionProfile | null | undefined): boolean {
  return Boolean(user?.suscripcion_vigente)
}

/**
 * El dashboard debe bloquearse para este perfil: miembro institucional (no
 * platform admin) con la suscripción vencida o inexistente.
 */
export function isDashboardBlockedBySubscription(
  user:
    | (SubscriptionProfile &
        Pick<UserOut, 'institucion_id' | 'tipo_miembro' | 'is_platform_admin'>)
    | null
    | undefined,
): boolean {
  if (!user) return false
  if (user.is_platform_admin) return false
  if (user.institucion_id == null || user.tipo_miembro == null) return false
  return !isSubscriptionCurrent(user)
}

/** Texto corto del estado de suscripción para la pantalla de bloqueo. */
export function subscriptionStatusLabel(estado: string | null | undefined): string {
  switch ((estado ?? '').toUpperCase()) {
    case 'ACTIVE':
      return 'Activa'
    case 'TRIAL':
      return 'En período de prueba'
    case 'PENDING_PAYMENT':
      return 'Pago pendiente'
    case 'SUSPENDED':
      return 'Suspendida'
    case 'CANCELLED':
      return 'Cancelada'
    case 'EXPIRED':
      return 'Vencida'
    default:
      return 'Sin suscripción activa'
  }
}

import { useMemo } from 'react'
import { useAuthStore } from '@/stores/auth.store'
import type { UserOut } from '@/features/users/types'
import {
  canViewAuditAndAnalytics,
  canViewDashboardMetrics,
  hasInstitutionMembership,
  isInstitutionAdmin,
  isPlatformAdmin,
  isStaffMember,
} from '@/lib/roles'

/** Capacidades derivadas del perfil (`tipo_miembro` e `is_platform_admin`). */
export interface AuthCapabilities {
  hasMembership: boolean
  isAdmin: boolean
  isStaff: boolean
  isPlatformAdmin: boolean
  /** Ve "Métricas globales" y "Métricas IA" en el panel principal. */
  canViewDashboardMetrics: boolean
  /** Ve Analítica y Auditoría, y la actividad reciente del panel. */
  canViewAuditAndAnalytics: boolean
}

/** Expone los helpers de `lib/roles` memoizados sobre el perfil actual. */
export function useAuthCapabilities(): AuthCapabilities {
  const profile = useAuthStore((s) => s.profile)

  return useMemo<AuthCapabilities>(
    () => ({
      hasMembership: hasInstitutionMembership(profile),
      isAdmin: isInstitutionAdmin(profile),
      isStaff: isStaffMember(profile),
      isPlatformAdmin: isPlatformAdmin(profile),
      canViewDashboardMetrics: canViewDashboardMetrics(profile),
      canViewAuditAndAnalytics: canViewAuditAndAnalytics(profile),
    }),
    [profile],
  )
}

export type { UserOut }
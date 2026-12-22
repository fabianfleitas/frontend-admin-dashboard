// Tipos del módulo de usuarios: membresía institucional (`tipo_miembro`) y rol legacy.
import type { PaginatedResponse } from '@/types/pagination'

/** Rol legacy; no debe usarse como fuente primaria de permisos. */
export type UserRole = 'STUDENT' | 'STAFF' | 'ADMIN'

/** Membresía institucional activa según `tipo_miembro`. */
export type MemberType = 'ADMIN' | 'SECRETARIA' | 'ESTUDIANTE'

export interface UserOut {
  external_auth_id: string
  email: string | null
  full_name: string | null
  role: UserRole
  institucion_id: number | null
  tipo_miembro: MemberType | null
  is_platform_admin: boolean
  nombre_institucion: string | null | undefined
  /** Estado de la suscripción de la institución (`ACTIVE`, `EXPIRED`, …) o `null` si no hay. */
  suscripcion_estado?: string | null
  /** `true` si la suscripción institucional está vigente; lo usa el bloqueo del dashboard. */
  suscripcion_vigente?: boolean
  created_at: string
  updated_at: string
}

export type UsersPaginated = PaginatedResponse<UserOut>

export interface ListUsersParams {
  limit?: number
  offset?: number
}
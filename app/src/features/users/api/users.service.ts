// Servicio de usuarios: listado paginado de solo lectura.
import { http } from '@/lib/http'
import type { ListUsersParams, UsersPaginated } from '../types'

/** Lista usuarios paginados. `GET /api/admin/users` (paginación vía query opcional). */
export function listUsers(params: ListUsersParams = {}) {
  return http.get<UsersPaginated>('/api/admin/users', {
    query: { limit: params.limit, offset: params.offset },
  })
}
// Servicio de escalamientos: listado paginado y resolución de casos.
import { http } from '@/lib/http'
import type { EscalamientosPaginated, ListEscalamientosParams } from '../types'

/**
 * Lista escalamientos paginados, opcionalmente filtrados por estado.
 * `GET /api/admin/escalamientos` (defaults: limit 20, offset 0).
 */
export function listEscalamientos(params: ListEscalamientosParams = {}) {
  return http.get<EscalamientosPaginated>('/api/admin/escalamientos', {
    query: {
      estado: params.estado ?? null,
      limit: params.limit ?? 20,
      offset: params.offset ?? 0,
    },
  })
}

/**
 * Marca como resuelto un escalamiento por su ID de notificación.
 * `POST /api/admin/escalamientos/{notificationId}/resolve`.
 */
export function resolveEscalamiento(notificationId: number) {
  return http.post<never>(`/api/admin/escalamientos/${notificationId}/resolve`)
}
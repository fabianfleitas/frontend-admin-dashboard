/** Cliente HTTP de auditoría: listado paginado con filtros (GET /api/admin/audit). */
import { http } from '@/lib/http'
import type { AuditPaginated, ListAuditParams } from '../types'

/**
 * Lista registros de auditoría (GET /api/admin/audit).
 * `soloGestion` se traduce al query param `solo_gestion`.
 */
export function getAudit(params: ListAuditParams = {}) {
  return http.get<AuditPaginated>('/api/admin/audit', {
    query: {
      limit: params.limit,
      offset: params.offset,
      accion: params.accion,
      entidad: params.entidad,
      solo_gestion: params.soloGestion,
      desde: params.desde,
      hasta: params.hasta,
    },
  })
}

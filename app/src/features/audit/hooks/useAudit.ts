/**
 * Hook del listado de auditoría.
 * Query key: ['audit', limit, offset, accion, entidad, soloGestion].
 * Permite deshabilitarse para perfiles sin acceso (p. ej. ActivityTimeline).
 */
import { useQuery } from '@tanstack/react-query'
import { getAudit } from '../api/audit.service'

/** Parámetros de filtrado y habilitación del hook de auditoría. */
export interface UseAuditParams {
  limit?: number
  offset?: number
  accion?: string
  entidad?: string
  soloGestion?: boolean
  enabled?: boolean
}

/** Consulta auditoría paginada (GET /api/admin/audit); conserva datos previos al paginar. */
export function useAudit(params: UseAuditParams = {}) {
  return useQuery({
    queryKey: [
      'audit',
      params.limit ?? 20,
      params.offset ?? 0,
      params.accion ?? '',
      params.entidad ?? '',
      params.soloGestion ?? null,
    ],
    queryFn: () =>
      getAudit({
        limit: params.limit,
        offset: params.offset,
        accion: params.accion || undefined,
        entidad: params.entidad || undefined,
        soloGestion: params.soloGestion,
      }),
    // Evita parpadeo mientras se pagina o cambian filtros.
    placeholderData: (prev) => prev,
    enabled: params.enabled ?? true,
  })
}

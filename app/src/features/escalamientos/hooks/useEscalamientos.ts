// Hook de consulta del listado de escalamientos.
import { useQuery } from '@tanstack/react-query'
import { listEscalamientos } from '../api/escalamientos.service'
import type { ListEscalamientosParams } from '../types'

/**
 * Obtiene escalamientos paginados.
 * Query key: `['escalamientos', estado, limit, offset]`.
 * Mantiene los datos previos como placeholder durante cambios de página/filtro.
 */
export function useEscalamientos(params: ListEscalamientosParams = {}) {
  return useQuery({
    queryKey: ['escalamientos', params.estado ?? 'all', params.limit ?? 20, params.offset ?? 0],
    queryFn: () => listEscalamientos(params),
    placeholderData: (prev) => prev,
  })
}
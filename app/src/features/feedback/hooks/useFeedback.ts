// Hook de consulta del listado de feedback.
import { useQuery } from '@tanstack/react-query'
import { listFeedback } from '../api/feedback.service'
import type { ListFeedbackParams } from '../types'

/**
 * Obtiene feedback paginado.
 * Query key: `['feedback', rating, limit, offset]`.
 * Conserva los datos previos como placeholder durante la paginación.
 */
export function useFeedback(params: ListFeedbackParams = {}) {
  return useQuery({
    queryKey: ['feedback', params.rating ?? 0, params.limit ?? 20, params.offset ?? 0],
    queryFn: () => listFeedback(params),
    placeholderData: (prev) => prev,
  })
}
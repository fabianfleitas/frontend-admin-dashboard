/** Hook del listado paginado de documentos. Query key: ['documents', limit, offset]. */
import { useQuery } from '@tanstack/react-query'
import { listDocuments } from '../api/documents.service'

/** Parámetros de paginación del listado de documentos. */
export interface UseDocumentsParams {
  limit?: number
  offset?: number
}

/**
 * Lista documentos paginados (GET /api/admin/documents).
 * Conserva los datos previos mientras cambia la página para evitar parpadeos.
 */
export function useDocuments(params: UseDocumentsParams = {}) {
  return useQuery({
    queryKey: ['documents', params.limit ?? 20, params.offset ?? 0],
    queryFn: () => listDocuments({ limit: params.limit, offset: params.offset }),
    // Mantiene la página anterior visible durante el cambio de offset.
    placeholderData: (prev) => prev,
  })
}
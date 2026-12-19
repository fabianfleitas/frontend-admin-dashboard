/** Hook de detalle de documento. Query key: ['document', documentoId]; solo consulta si hay id. */
import { useQuery } from '@tanstack/react-query'
import { getDocument } from '../api/documents.service'

/** Obtiene el detalle con versiones (GET /api/admin/documents/{documento_id}). */
export function useDocument(documentoId: number | null) {
  return useQuery({
    queryKey: ['document', documentoId],
    queryFn: () => getDocument(documentoId as number),
    enabled: documentoId !== null,
  })
}
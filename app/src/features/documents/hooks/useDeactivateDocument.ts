/**
 * Mutación para desactivar un documento.
 * Invalida ['documents'], ['document'] y ['metrics'] porque afecta listado,
 * detalle y agregados del dashboard.
 */
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deactivateDocument } from '../api/documents.service'

/** Desactiva un documento (DELETE /api/admin/documents/{documento_id}). */
export function useDeactivateDocument() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (documentoId: number) => deactivateDocument(documentoId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['documents'] })
      void queryClient.invalidateQueries({ queryKey: ['document'] })
      void queryClient.invalidateQueries({ queryKey: ['metrics'] })
    },
  })
}
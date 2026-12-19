/**
 * Mutación de reindexación (documento concreto o corpus completo).
 * Invalida ['documents'], ['document'] y ['metrics'] al finalizar.
 */
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { reindex } from '../api/documents.service'

/** Reindexa un documento o todo el corpus (POST /api/admin/reindex). */
export function useReindex() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (documentoId?: number) => reindex(documentoId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['documents'] })
      void queryClient.invalidateQueries({ queryKey: ['document'] })
      void queryClient.invalidateQueries({ queryKey: ['metrics'] })
    },
  })
}
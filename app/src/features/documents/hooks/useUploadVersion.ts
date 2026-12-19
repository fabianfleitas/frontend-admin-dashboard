/**
 * Mutación para añadir una versión a un documento.
 * Invalida ['documents'] y el detalle ['document', documentoId].
 */
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { uploadNewVersion } from '../api/documents.service'

/** Sube una nueva versión (POST /api/admin/documents/{documento_id}/versions). */
export function useUploadVersion() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ documentoId, file }: { documentoId: number; file: File }) =>
      uploadNewVersion(documentoId, file),
    onSuccess: (_data, { documentoId }) => {
      void queryClient.invalidateQueries({ queryKey: ['documents'] })
      void queryClient.invalidateQueries({ queryKey: ['document', documentoId] })
    },
  })
}
/** Mutación de subida de documentos. Invalida ['documents'] al completar. */
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { uploadDocument } from '../api/documents.service'
import type { UploadDocumentInput } from '../api/documents.service'

/** Sube un documento nuevo (POST /api/admin/documents, multipart). */
export function useUploadDocument() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: UploadDocumentInput) => uploadDocument(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['documents'] })
    },
  })
}
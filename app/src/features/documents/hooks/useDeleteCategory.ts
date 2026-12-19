/**
 * Mutación para desactivar una categoría (el backend conserva los documentos).
 * Invalida ['categories'] y ['documents'] para refrescar nombres y filtros.
 */
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteCategory } from '../api/documents.service'

/** Desactiva una categoría (DELETE /api/admin/categories/{categoria_id}). */
export function useDeleteCategory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (categoriaId: number) => deleteCategory(categoriaId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['categories'] })
      void queryClient.invalidateQueries({ queryKey: ['documents'] })
    },
  })
}
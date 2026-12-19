/** Mutación para crear una categoría. Invalida ['categories'] al completar. */
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createCategory } from '../api/documents.service'
import type { CategoryIn } from '../types'

/** Crea una categoría (POST /api/admin/categories) e invalida el catálogo. */
export function useCreateCategory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: CategoryIn) => createCategory(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['categories'] })
    },
  })
}
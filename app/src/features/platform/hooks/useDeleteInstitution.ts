import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deactivateInstitution } from '../api/platform.service'

/** Desactivación (soft-delete) de institución; invalida `['platform', 'institutions']`. */
export function useDeleteInstitution() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => deactivateInstitution(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['platform', 'institutions'] }),
  })
}
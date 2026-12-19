import { useMutation, useQueryClient } from '@tanstack/react-query'
import { removeMember } from '../api/platform.service'

/** Elimina un miembro de la institución; invalida las queries de `['platform', 'institution']`. */
export function useRemoveMember() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ institutionId, memberId }: { institutionId: number; memberId: number }) => removeMember(institutionId, memberId),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['platform', 'institution'] }),
  })
}

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateMe } from '../api/auth.service'
import { toast } from '@/stores/toast.store'

/** Actualiza el perfil (`PUT /me`) e invalida la caché de `['me']`. */
export function useUpdateMe() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: { full_name?: string | null }) => updateMe(body),
    onSuccess: (user) => {
      // Escribe también la clave plana `['me']` y fuerza el refetch de `['me', user.id]`.
      qc.setQueryData(['me'], user)
      qc.invalidateQueries({ queryKey: ['me'] })
      toast.success('Perfil actualizado.')
    },
    onError: () => {
      toast.error('No fue posible actualizar el perfil.')
    },
  })
}
/** Mutación de parámetros institucionales. Invalida ['config'] al completar. */
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateConfig } from '../api/settings.service'
import type { ConfigParamIn } from '../types'

/** Actualiza un parámetro (PUT /api/admin/config/{clave}) e invalida ['config']. */
export function useUpdateConfig() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ clave, body }: { clave: string; body: ConfigParamIn }) => updateConfig(clave, body),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['config'] }),
  })
}

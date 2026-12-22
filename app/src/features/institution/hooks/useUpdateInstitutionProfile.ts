/** Mutación de la institución propia. Invalida ['institution'] y ['me'] al guardar. */
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateInstitutionProfile } from '../api/institution.service'
import type { InstitutionProfileIn } from '../types'

/** Actualiza la configuración institucional (`PUT /api/admin/institution`). */
export function useUpdateInstitutionProfile() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: InstitutionProfileIn) => updateInstitutionProfile(body),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['institution'] })
      // El nombre de la institución viene en /me (`nombre_institucion`).
      void qc.invalidateQueries({ queryKey: ['me'] })
    },
  })
}

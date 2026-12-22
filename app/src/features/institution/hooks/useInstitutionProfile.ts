/** Hook de lectura de la institución propia. Query key: ['institution']. */
import { useQuery } from '@tanstack/react-query'
import { getInstitutionProfile } from '../api/institution.service'

/** Carga la configuración institucional (`GET /api/admin/institution`). */
export function useInstitutionProfile() {
  return useQuery({ queryKey: ['institution'], queryFn: getInstitutionProfile })
}

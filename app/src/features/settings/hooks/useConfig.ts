/** Hook de parámetros institucionales. Query key: ['config']. */
import { useQuery } from '@tanstack/react-query'
import { getConfig } from '../api/settings.service'

/** Carga la configuración institucional (GET /api/admin/config). */
export function useConfig() {
  return useQuery({ queryKey: ['config'], queryFn: getConfig })
}

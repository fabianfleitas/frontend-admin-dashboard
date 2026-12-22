/** Hook de métricas. Query key: ['metrics', filters]; compartido por dashboard y analítica. */
import { useQuery } from '@tanstack/react-query'
import { getMetrics } from '../api/dashboard.service'
import type { MetricsFilters } from '../types'

/** Consulta métricas con filtros opcionales (GET /api/admin/metrics). */
export function useMetrics(filters?: MetricsFilters, options: { enabled?: boolean } = {}) {
  return useQuery({
    queryKey: ['metrics', filters],
    queryFn: () => getMetrics(filters),
    enabled: options.enabled ?? true,
  })
}

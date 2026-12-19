import { useQuery } from '@tanstack/react-query'
import { getPlatformMetrics } from '../api/platform.service'
import type { MetricsFilters } from '@/features/dashboard/types'

/** Query key `['platform', 'metrics', filters]` — `GET /api/platform/metrics`. */
export function usePlatformMetrics(filters?: MetricsFilters) {
  return useQuery({
    queryKey: ['platform', 'metrics', filters],
    queryFn: () => getPlatformMetrics(filters),
  })
}

import { useQuery } from '@tanstack/react-query'
import { listPlatformPagos } from '../api/platform.service'

/** Query key `['platform', 'pagos', params]` — `GET /api/platform/pagos`. */
export function usePlatformPagos(params?: { limit?: number; offset?: number }) {
  return useQuery({
    queryKey: ['platform', 'pagos', params],
    queryFn: () => listPlatformPagos(params),
  })
}

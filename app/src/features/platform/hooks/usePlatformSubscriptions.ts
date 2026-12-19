import { useQuery } from '@tanstack/react-query'
import { listPlatformSubscriptions } from '../api/platform.service'

/** Query key `['platform', 'subscriptions', params]` — `GET /api/platform/subscriptions`. */
export function usePlatformSubscriptions(params?: { limit?: number; offset?: number }) {
  return useQuery({
    queryKey: ['platform', 'subscriptions', params],
    queryFn: () => listPlatformSubscriptions(params),
  })
}

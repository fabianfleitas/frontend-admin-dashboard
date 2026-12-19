import { useQuery } from '@tanstack/react-query'
import { listPlatformPlans } from '../api/platform.service'

/** Query key `['platform', 'plans']` — `GET /api/platform/plans`. */
export function usePlatformPlans() {
  return useQuery({ queryKey: ['platform', 'plans'], queryFn: listPlatformPlans })
}

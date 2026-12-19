import { useQuery } from '@tanstack/react-query'
import { listPlans } from '../api/billing.service'

/** Query key `['plans']` — `GET /api/admin/plans` (catálogo para cambiar de plan). */
export function usePlans() {
  return useQuery({ queryKey: ['plans'], queryFn: listPlans })
}
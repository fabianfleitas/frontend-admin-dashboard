import { useQuery } from '@tanstack/react-query'
import { getPlan, getSubscription } from '../api/billing.service'

/** Query key `['plan']` — `GET /api/admin/plan`. */
export function usePlan() {
  return useQuery({ queryKey: ['plan'], queryFn: getPlan })
}

/** Query key `['subscription']` — `GET /api/admin/subscription`. */
export function useSubscription() {
  return useQuery({ queryKey: ['subscription'], queryFn: getSubscription })
}

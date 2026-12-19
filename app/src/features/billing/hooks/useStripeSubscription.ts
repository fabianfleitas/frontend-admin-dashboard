import { useQuery } from '@tanstack/react-query'
import { getStripeSubscription } from '../api/billing.service'

/** Query key `['billing', 'stripe-subscription']` — `GET /api/admin/stripe/subscription`. */
export function useStripeSubscription() {
  return useQuery({ queryKey: ['billing', 'stripe-subscription'], queryFn: getStripeSubscription })
}

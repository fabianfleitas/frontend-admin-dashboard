import { useMutation } from '@tanstack/react-query'
import { changePlan } from '../api/billing.service'
import type { SubscriptionChangePlanIn } from '../types'

/** Mutación de cambio de plan; el llamador refresca plan/suscripción al completar. */
export function useChangePlan() {
  return useMutation({ mutationFn: (body: SubscriptionChangePlanIn) => changePlan(body) })
}

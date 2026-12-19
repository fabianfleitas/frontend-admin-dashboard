import { useMutation } from '@tanstack/react-query'
import { createCheckoutSession } from '../api/billing.service'
import type { CheckoutSessionIn } from '../types'

/** Mutación que crea la sesión de checkout Stripe y devuelve la URL de redirección. */
export function useCheckoutSession() {
  return useMutation({ mutationFn: (body: CheckoutSessionIn) => createCheckoutSession(body) })
}

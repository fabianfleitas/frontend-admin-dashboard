import { useMutation } from '@tanstack/react-query'
import { createPortalSession } from '../api/billing.service'
import type { StripePortalSessionIn } from '../types'

/** Mutación que crea la sesión del portal de cliente Stripe. */
export function usePortalSession() {
  return useMutation({ mutationFn: (body: StripePortalSessionIn) => createPortalSession(body) })
}

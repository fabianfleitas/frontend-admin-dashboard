/**
 * Cliente HTTP del módulo de facturación institucional.
 * Cubre plan, suscripción, pagos/comprobantes y acciones Stripe bajo /api/admin.
 */
import { http } from '@/lib/http'
import type {
  PlanOut,
  SubscriptionOut,
  PagoOut,
  ComprobanteOut,
  StripeSubscriptionOut,
  CheckoutSessionIn,
  CheckoutSessionOut,
  StripePortalSessionIn,
  StripePortalSessionOut,
  SubscriptionActionOut,
  SubscriptionCancelIn,
  SubscriptionChangePlanIn,
  SubscriptionChangePlanOut,
  StripePlanSyncIn,
  StripePlanSyncOut,
  SubscriptionHistoryOut,
} from '../types'
import type { PaginatedResponse } from '@/types/pagination'

/** `GET /api/admin/plan` — plan vigente de la institución. */
export function getPlan(): Promise<PlanOut> {
  return http.get<PlanOut>('/api/admin/plan')
}

/** `GET /api/admin/plans` — planes disponibles para cambio de plan. */
export function listPlans(): Promise<PlanOut[]> {
  return http.get<PlanOut[]>('/api/admin/plans')
}

/** `GET /api/admin/subscription` — suscripción institucional. */
export function getSubscription(): Promise<SubscriptionOut> {
  return http.get<SubscriptionOut>('/api/admin/subscription')
}

/** `GET /api/admin/pagos` — pagos paginados de la institución. */
export function listPagos(params?: { limit?: number; offset?: number }) {
  return http.get<{ items: PagoOut[]; pagination: { total: number; limit: number; offset: number } }>('/api/admin/pagos', { query: { limit: params?.limit, offset: params?.offset } })
}

/** `GET /api/admin/comprobantes` — comprobantes paginados de la institución. */
export function listComprobantes(params?: { limit?: number; offset?: number }) {
  return http.get<{ items: ComprobanteOut[]; pagination: { total: number; limit: number; offset: number } }>('/api/admin/comprobantes', { query: { limit: params?.limit, offset: params?.offset } })
}

/** `GET /api/admin/stripe/subscription` — estado de la suscripción en Stripe. */
export function getStripeSubscription(): Promise<StripeSubscriptionOut> {
  return http.get<StripeSubscriptionOut>('/api/admin/stripe/subscription')
}

/** `GET /api/admin/subscription/history` — historial de eventos de suscripción. */
export function listSubscriptionHistory(params?: { limit?: number; offset?: number }) {
  return http.get<PaginatedResponse<SubscriptionHistoryOut>>('/api/admin/subscription/history', { query: { limit: params?.limit, offset: params?.offset } })
}

/** `POST /api/admin/stripe/checkout` — crea una sesión de checkout Stripe. */
export function createCheckoutSession(body: CheckoutSessionIn): Promise<CheckoutSessionOut> {
  return http.post<CheckoutSessionOut>('/api/admin/stripe/checkout', { body })
}

/** `POST /api/admin/stripe/portal-session` — crea una sesión del portal de cliente Stripe. */
export function createPortalSession(body: StripePortalSessionIn): Promise<StripePortalSessionOut> {
  return http.post<StripePortalSessionOut>('/api/admin/stripe/portal-session', { body })
}

/** `POST /api/admin/stripe/cancel-subscription` — programa la cancelación (por defecto al final del período). */
export function cancelSubscription(body: SubscriptionCancelIn = {}): Promise<SubscriptionActionOut> {
  return http.post<SubscriptionActionOut>('/api/admin/stripe/cancel-subscription', { body })
}

/** `POST /api/admin/stripe/reactivate-subscription` — revierte una cancelación programada. */
export function reactivateSubscription(): Promise<SubscriptionActionOut> {
  return http.post<SubscriptionActionOut>('/api/admin/stripe/reactivate-subscription')
}

/** `POST /api/admin/stripe/change-plan` — cambia la suscripción al plan indicado. */
export function changePlan(body: SubscriptionChangePlanIn): Promise<SubscriptionChangePlanOut> {
  return http.post<SubscriptionChangePlanOut>('/api/admin/stripe/change-plan', { body })
}

/** `POST /api/admin/stripe/sync-plan` — crea/actualiza producto y precio del plan en Stripe. */
export function syncPlanWithStripe(body: StripePlanSyncIn): Promise<StripePlanSyncOut> {
  return http.post<StripePlanSyncOut>('/api/admin/stripe/sync-plan', { body })
}

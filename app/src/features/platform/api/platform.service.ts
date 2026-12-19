/**
 * Cliente HTTP de la consola superadmin (guard `isPlatformAdmin`).
 * Expone instituciones, miembros, métricas, auditoría, usuarios, planes, suscripciones y pagos
 * bajo /api/platform.
 */
import { http } from '@/lib/http'
import type { InstitutionOut, InstitutionIn, MemberOut, MemberIn, PlanIn } from '../types'
import type { AuditLogOut } from '@/features/audit/types'
import type { PlanOut, SubscriptionOut, PagoOut, ComprobanteOut } from '@/features/billing/types'
import type { MetricsOut } from '@/features/dashboard/types'
import type { UserOut } from '@/features/users/types'
import type { PaginatedResponse } from '@/types/pagination'

/** `GET /api/platform/institutions` — listado de instituciones (filtro opcional por `activo`). */
export function listInstitutions(query?: { activo?: boolean }) {
  return http.get<InstitutionOut[]>('/api/platform/institutions', { query: query as any })
}

/** `GET /api/platform/institutions/{id}` — detalle de una institución. */
export function getInstitution(id: number) {
  return http.get<InstitutionOut>(`/api/platform/institutions/${id}`)
}

/** `POST /api/platform/institutions` — crea una institución. */
export function createInstitution(payload: InstitutionIn) {
  return http.post<InstitutionOut>('/api/platform/institutions', { body: payload })
}

/** `PUT /api/platform/institutions/{id}` — actualiza una institución. */
export function updateInstitution(id: number, payload: InstitutionIn) {
  return http.put<InstitutionOut>(`/api/platform/institutions/${id}`, { body: payload })
}

/** `DELETE /api/platform/institutions/{id}` — desactiva (soft-delete) la institución. */
export function deactivateInstitution(id: number) {
  return http.delete(`/api/platform/institutions/${id}`)
}

/** `GET /api/platform/institutions/{id}/members` — miembros de la institución. */
export function listMembers(id: number) {
  return http.get<MemberOut[]>(`/api/platform/institutions/${id}/members`)
}

/** `POST /api/platform/institutions/{id}/members` — recibe `MemberIn` directo (`{ external_auth_id, tipo_miembro }`), sin envoltorio payload/auth. */
export function addMember(id: number, payload: MemberIn) {
  return http.post<MemberOut>(`/api/platform/institutions/${id}/members`, { body: payload })
}

/** `DELETE /api/platform/institutions/{institutionId}/members/{memberId}` — elimina la membresía. */
export function removeMember(institutionId: number, memberId: number) {
  return http.delete(`/api/platform/institutions/${institutionId}/members/${memberId}`)
}

/** `GET /api/platform/metrics` — métricas globales de la plataforma. */
export function getPlatformMetrics(query?: any) {
  return http.get<MetricsOut>('/api/platform/metrics', { query })
}

/** `GET /api/platform/audit` — registros de auditoría globales paginados. */
export function getPlatformAudit(params?: { limit?: number; offset?: number; desde?: string; hasta?: string; modelo?: string }) {
  return http.get<PaginatedResponse<AuditLogOut>>('/api/platform/audit', { query: params as any })
}

/** `GET /api/platform/plans` — catálogo de planes. */
export function listPlatformPlans() {
  return http.get<PlanOut[]>('/api/platform/plans')
}

/** `POST /api/platform/plans` — crea un plan (aún sin producto/precio en Stripe). */
export function createPlan(payload: PlanIn) {
  return http.post<PlanOut>('/api/platform/plans', { body: payload })
}

/** `PUT /api/platform/plans/{id}` — actualiza un plan. */
export function updatePlan(id: number, payload: PlanIn) {
  return http.put<PlanOut>(`/api/platform/plans/${id}`, { body: payload })
}

/** `DELETE /api/platform/plans/{id}` — desactiva (soft-delete) el plan. */
export function deactivatePlan(id: number) {
  return http.delete(`/api/platform/plans/${id}`)
}

/** `GET /api/platform/subscriptions` — suscripciones de todas las instituciones. */
export function listPlatformSubscriptions(params?: { limit?: number; offset?: number }) {
  return http.get<PaginatedResponse<SubscriptionOut>>('/api/platform/subscriptions', { query: params })
}

/** `GET /api/platform/pagos` — pagos globales paginados. */
export function listPlatformPagos(params?: { limit?: number; offset?: number }) {
  return http.get<PaginatedResponse<PagoOut>>('/api/platform/pagos', { query: params })
}

/** `GET /api/platform/comprobantes` — comprobantes globales paginados. */
export function listPlatformComprobantes(params?: { limit?: number; offset?: number }) {
  return http.get<PaginatedResponse<ComprobanteOut>>('/api/platform/comprobantes', { query: params })
}

/** `GET /api/platform/users` — usuarios de la plataforma paginados. */
export function getPlatformUsers(params?: { limit?: number; offset?: number }) {
  return http.get<PaginatedResponse<UserOut>>('/api/platform/users', { query: params })
}

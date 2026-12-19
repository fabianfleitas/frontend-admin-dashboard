/**
 * Tipos de auditoría.
 * AuditLogOut no incluye prompt, respuesta, usuario ni latencia;
 * el contexto de una respuesta de IA se enlaza por `mensaje_id`.
 */
import type { PaginatedResponse } from '@/types/pagination'

/** Registro de auditoría (evaluación de IA o acción de gestión). */
export interface AuditLogOut {
  id: string
  mensaje_id: number | null
  score_fidelidad: number | null
  score_relevancia: number | null
  score_contexto: number | null
  observaciones: string | null
  fecha_evaluacion: string
  accion: string | null
  entidad: string | null
  entidad_id: string | null
  external_auth_id: string | null
  actor_email: string | null
  actor_nombre: string | null
  datos_antes: Record<string, unknown> | null
  datos_despues: Record<string, unknown> | null
  ip: string | null
  user_agent: string | null
}

export type AuditPaginated = PaginatedResponse<AuditLogOut>

/** Filtros y paginación del listado de auditoría. */
export interface ListAuditParams {
  limit?: number
  offset?: number
  accion?: string
  entidad?: string
  soloGestion?: boolean
  desde?: string
  hasta?: string
}

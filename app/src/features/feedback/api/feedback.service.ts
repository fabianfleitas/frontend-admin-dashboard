// Servicio de feedback: listado con filtros y eliminación (ocultamiento) de registros.
import { http } from '@/lib/http'
import type { ListFeedbackParams, FeedbackPaginated } from '../types'

/**
 * Lista feedback paginado con filtros opcionales por rating, conversación y mensaje.
 * `GET /api/admin/feedback` (defaults: limit 20, offset 0).
 */
export function listFeedback(params: ListFeedbackParams = {}) {
  return http.get<FeedbackPaginated>('/api/admin/feedback', {
    query: {
      rating: params.rating ?? null,
      conversacion_id: params.conversacion_id ?? null,
      message_id: params.message_id ?? null,
      limit: params.limit ?? 20,
      offset: params.offset ?? 0,
    },
  })
}

/**
 * Oculta un feedback del listado administrativo.
 * `DELETE /api/admin/feedback/{feedbackId}`.
 */
export function deleteFeedback(feedbackId: number) {
  return http.delete<void>(`/api/admin/feedback/${feedbackId}`)
}
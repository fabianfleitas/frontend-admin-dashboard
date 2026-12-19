/**
 * Endpoints de conversaciones.
 * Escritura/consulta institucional: `/api/admin/conversations` (guard staff,
 * aislamiento por institución). Ojo con los slashes: `/api/conversations/` lo
 * lleva y `/api/conversations/{id}` no.
 */
import { http } from '@/lib/http'
import type {
  AdminConversationDetailOut,
  AdminConversationSummaryOut,
  ConversationDetailOut,
} from '../types'
import type { PaginatedResponse } from '@/types/pagination'

/** Filtros del listado institucional; `includeHidden` mapea a `include_hidden`. */
export interface ListAdminConversationsParams {
  includeHidden?: boolean
  limit?: number
  offset?: number
}

/** `GET /api/admin/conversations`: listado paginado de la institución (ADMIN|SECRETARIA). */
export function listAdminConversations(params: ListAdminConversationsParams = {}) {
  return http.get<PaginatedResponse<AdminConversationSummaryOut>>('/api/admin/conversations', {
    query: {
      include_hidden: params.includeHidden,
      limit: params.limit,
      offset: params.offset,
    },
  })
}

/** `GET /api/admin/conversations/{id}`: detalle con mensajes y fuentes (404 si es de otra institución). */
export function getAdminConversation(conversationId: number) {
  return http.get<AdminConversationDetailOut>(
    `/api/admin/conversations/${conversationId}`,
  )
}

/** `POST /api/conversations/` (con slash final): crea una conversación para el usuario actual. */
export function createConversation() {
  return http.post<ConversationDetailOut>('/api/conversations/')
}

/** `DELETE /api/conversations/{id}`: oculta la conversación para el listado por defecto. */
export function hideConversation(conversationId: number) {
  return http.delete(`/api/conversations/${conversationId}`)
}

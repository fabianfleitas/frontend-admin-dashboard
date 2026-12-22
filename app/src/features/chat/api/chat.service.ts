/** Endpoints del chat/playground RAG (texto). */
import { http } from '@/lib/http'
import type {
  ChatFeedbackIn,
  ChatFeedbackOut,
  ChatQueryIn,
  ChatQueryOut,
  ChatRegenerateOut,
} from '../types'

/** `POST /api/chat/query`: envía una pregunta de texto y devuelve ambos mensajes. */
export function sendMessage(input: ChatQueryIn): Promise<ChatQueryOut> {
  return http.post<ChatQueryOut>('/api/chat/query', { body: input })
}

/** `POST /api/chat/regenerate`: regenera la última respuesta del asistente. */
export function regenerateMessage(conversationId: number): Promise<ChatRegenerateOut> {
  return http.post<ChatRegenerateOut>('/api/chat/regenerate', {
    body: { conversation_id: conversationId },
  })
}

/** `POST /api/chat/feedback`: registra rating (1–5) y auditoría asociada al mensaje. */
export function sendFeedback(input: ChatFeedbackIn): Promise<ChatFeedbackOut> {
  return http.post<ChatFeedbackOut>('/api/chat/feedback', { body: input })
}

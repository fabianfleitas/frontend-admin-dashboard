/**
 * Endpoints del chat/playground RAG.
 * Voz es opcional: `POST /api/chat/voice` (multipart) devuelve `audio_interaction`
 * y la respuesta se reproduce con `GET /api/chat/audio/{id}`.
 */
import { http } from '@/lib/http'
import type {
  ChatFeedbackIn,
  ChatFeedbackOut,
  ChatQueryIn,
  ChatQueryOut,
  ChatRegenerateOut,
  ChatVoiceOut,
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

/** `POST /api/chat/voice?conversation_id=`: envía audio multipart y recibe transcripción + respuesta. */
export function sendVoice(conversationId: number, audio: File): Promise<ChatVoiceOut> {
  const form = new FormData()
  form.append('audio', audio)
  return http.post<ChatVoiceOut>('/api/chat/voice', {
    body: form,
    multipart: true,
    query: { conversation_id: conversationId },
  })
}

/** `GET /api/chat/audio/{audio_interaction_id}`: descarga la respuesta TTS como blob (404 si no hay audio). */
export function getAudio(audioInteractionId: number): Promise<Blob> {
  return http.get<Blob>(`/api/chat/audio/${audioInteractionId}`, { responseType: 'blob' })
}
/**
 * Extrae un mensaje legible de cualquier error devuelto por la API.
 *
 * FastAPI puede responder `{ detail: "texto" }`, `{ detail: { message } }` o
 * `{ detail: [{ loc, msg }, ...] }` (422). `ApiError.detail` guarda el cuerpo
 * completo, por eso aquí se desenvuelve antes de pasarlo a la UI (nunca debe
 * llegarse a renderizar un objeto como hijo de React).
 */
import { ApiError } from './http'

/** Convierte un `detail` crudo (string, array de validación u objeto) en texto. */
function detailToText(value: unknown): string | null {
  if (typeof value === 'string') return value.trim() || null
  if (Array.isArray(value)) {
    const parts = value
      .map((item) => {
        if (typeof item === 'string') return item.trim()
        if (item && typeof item === 'object') {
          const { loc, msg } = item as { loc?: unknown; msg?: unknown }
          const field = Array.isArray(loc)
            ? loc.filter((part) => part !== 'body' && typeof part !== 'number').join('.')
            : ''
          if (typeof msg === 'string' && msg.trim()) return field ? `${field}: ${msg}` : msg
        }
        return ''
      })
      .filter(Boolean)
    return parts.length ? parts.join(' · ') : null
  }
  if (value && typeof value === 'object') {
    const obj = value as Record<string, unknown>
    if ('detail' in obj) return detailToText(obj.detail)
    if (typeof obj.message === 'string') return obj.message.trim() || null
  }
  return null
}

/** Mensaje legible para un error de API (o cualquier `unknown` capturado en un catch). */
export function getApiErrorMessage(error: unknown, fallback = 'Intenta de nuevo.'): string {
  if (error instanceof ApiError) {
    return detailToText(error.detail) ?? (error.message || fallback)
  }
  const fromObject = detailToText(error)
  if (fromObject) return fromObject
  if (error instanceof Error) return error.message || fallback
  return fallback
}

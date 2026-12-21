// Servicio público de solicitudes de acceso (endpoint sin sesión autenticada).
import { postPublico } from '@/lib/http-publico'
import type { SolicitudAccesoPayload } from '../schemas/solicitud.schema'

/** Respuesta del backend al registrar una solicitud de acceso. */
export interface SolicitudAccesoOut {
  id: number
  estado: string
  created_at: string | null
}

/** Envía una solicitud de acceso al endpoint público. */
export function crearSolicitudAcceso(
  payload: SolicitudAccesoPayload,
): Promise<SolicitudAccesoOut> {
  return postPublico<SolicitudAccesoOut>('/api/public/solicitudes-acceso', { body: payload })
}

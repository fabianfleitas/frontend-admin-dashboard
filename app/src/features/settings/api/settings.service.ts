/**
 * Cliente HTTP del módulo de configuración.
 * Parámetros vía /api/admin/config y /api/admin/config/{clave};
 * correo vía /api/admin/smtp y /api/admin/notifications.
 */
import { http } from '@/lib/http'
import type { ConfigParamIn, ConfigParamOut, NotificationOut, SendTestIn, SmtpConfigIn, SmtpConfigOut } from '../types'
import type { PaginatedResponse } from '@/types/pagination'

/** Obtiene todos los parámetros de configuración (GET /api/admin/config). */
export function getConfig(): Promise<ConfigParamOut[]> {
  return http.get<ConfigParamOut[]>('/api/admin/config')
}

/** Actualiza un parámetro por clave (PUT /api/admin/config/{clave}); la clave va codificada en la URL. */
export function updateConfig(clave: string, body: ConfigParamIn): Promise<ConfigParamOut> {
  return http.put<ConfigParamOut>(`/api/admin/config/${encodeURIComponent(clave)}`, { body })
}

/** Obtiene la configuración SMTP de la institución (GET /api/admin/smtp). */
export function getSmtpConfig(): Promise<SmtpConfigOut> {
  return http.get<SmtpConfigOut>('/api/admin/smtp')
}

/** Guarda la configuración SMTP (PUT /api/admin/smtp). */
export function updateSmtpConfig(body: SmtpConfigIn): Promise<SmtpConfigOut> {
  return http.put<SmtpConfigOut>('/api/admin/smtp', { body })
}

/** Lista notificaciones enviadas (GET /api/admin/notifications, paginado). */
export function listNotifications(params?: { limit?: number; offset?: number }) {
  return http.get<PaginatedResponse<NotificationOut>>('/api/admin/notifications', { query: params })
}

/** Envía un correo de prueba (POST /api/admin/notifications/send-test). */
export function sendTestNotification(body: SendTestIn): Promise<NotificationOut> {
  return http.post<NotificationOut>('/api/admin/notifications/send-test', { body })
}

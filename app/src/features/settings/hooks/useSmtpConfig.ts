/**
 * Hooks de configuración SMTP y notificaciones.
 * Query keys: ['smtp'] y ['notifications', params].
 */
import { useQuery } from '@tanstack/react-query'
import { getSmtpConfig, listNotifications } from '../api/settings.service'

/** Carga la configuración SMTP (GET /api/admin/smtp). */
export function useSmtpConfig() {
  return useQuery({ queryKey: ['smtp'], queryFn: getSmtpConfig })
}

/** Lista las notificaciones paginadas (GET /api/admin/notifications). */
export function useNotifications(params?: { limit?: number; offset?: number }) {
  return useQuery({
    queryKey: ['notifications', params],
    queryFn: () => listNotifications(params),
  })
}
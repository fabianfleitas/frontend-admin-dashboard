/**
 * Mutaciones de correo: guardar SMTP y enviar notificación de prueba.
 * Invalida ['smtp'] y ['notifications'] respectivamente.
 */
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { sendTestNotification, updateSmtpConfig } from '../api/settings.service'
import type { SendTestIn, SmtpConfigIn } from '../types'

/** Guarda la configuración SMTP (PUT /api/admin/smtp) e invalida ['smtp']. */
export function useUpdateSmtpConfig() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: SmtpConfigIn) => updateSmtpConfig(body),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['smtp'] }),
  })
}

/** Envía un correo de prueba (POST /api/admin/notifications/send-test) e invalida el historial. */
export function useSendTestNotification() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: SendTestIn) => sendTestNotification(body),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['notifications'] }),
  })
}
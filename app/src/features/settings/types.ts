/**
 * Tipos del módulo de configuración: parámetros institucionales,
 * SMTP y notificaciones por correo.
 */
/** Parámetro de configuración institucional; `editable_desde_dashboard` define si se puede modificar. */
export interface ConfigParamOut {
  id: number
  institucion_id: number
  clave: string
  valor: string
  tipo: string
  descripcion: string | null
  editable_desde_dashboard: boolean
  activo: boolean
  created_at: string
  updated_at: string
}

export interface ConfigParamIn {
  clave: string
  valor: string
  tipo?: string
  descripcion?: string | null
}

/** Configuración SMTP de la institución (sin contraseña en la respuesta). */
export interface SmtpConfigOut {
  institucion_id: number | null
  servidor: string
  puerto: number
  cifrado: string
  usuario: string | null
  correo_remitente: string
  nombre_remitente: string | null
  timeout_segundos: number
  activo: boolean
}

export interface SmtpConfigIn {
  servidor: string
  puerto: number
  cifrado: string
  usuario?: string | null
  password?: string | null
  correo_remitente: string
  nombre_remitente?: string | null
  timeout_segundos: number
  activo: boolean
}

/** Registro de notificación enviada o programada. */
export interface NotificationOut {
  id: number
  institucion_id: number | null
  tipo: string
  canal: string
  destinatario: string
  asunto: string | null
  contenido: string | null
  estado: string
  fecha_programada: string | null
  fecha_envio: string | null
  error: string | null
  created_at: string | null
}

export interface SendTestIn {
  email: string
  asunto?: string | null
  mensaje?: string | null
}
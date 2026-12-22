// Datos de planes y condiciones comerciales usados por la sección pública de planes.
/** Plan de suscripción mensual según cantidad máxima de usuarios. */
export interface Plan {
  id: string
  nombre: string
  maxUsuarios: number
  precioMensual: number
  etiqueta?: string
}

/** Servicio adicional cotizado aparte del plan mensual. */
export interface Condicion {
  id: string
  concepto: string
  alcance: string
  monto: number
  periodicidad?: string
  nota?: string
}

/** Prefijo monetario guaraní. */
export const MONEDA = 'Gs.'

/** Planes por cantidad de usuarios y precio mensual de referencia (en guaraníes). */
export const PLANES: Plan[] = [
  {
    id: 'p-500',
    nombre: 'Básico',
    maxUsuarios: 500,
    precioMensual: 1542000,
    etiqueta: 'Plan de entrada',
  },
  { id: 'p-1000', nombre: 'Estándar', maxUsuarios: 1000, precioMensual: 1667000 },
  { id: 'p-2500', nombre: 'Profesional', maxUsuarios: 2500, precioMensual: 2000000 },
  { id: 'p-5000', nombre: 'Institucional', maxUsuarios: 5000, precioMensual: 2500000 },
  { id: 'p-10000', nombre: 'Enterprise', maxUsuarios: 10000, precioMensual: 3250000 },
]

/** Condiciones comerciales adicionales: implementación, integración y consumo de IA. */
export const CONDICIONES: Condicion[] = [
  {
    id: 'implementacion',
    concepto: 'Implementación inicial',
    alcance:
      'Configuración del entorno institucional, parametrización, carga inicial de la documentación, verificación, capacitación básica y puesta en operación.',
    monto: 16000000,
    periodicidad: 'por institución',
  },
  {
    id: 'integracion',
    concepto: 'Integración institucional',
    alcance:
      'Conexión con sistemas existentes de identidad, Active Directory/LDAP, SSO o correo institucional.',
    monto: 8000000,
    periodicidad: 'por integración',
    nota: 'Sujeto al alcance técnico requerido.',
  },
  {
    id: 'consumo-ia',
    concepto: 'Consumo adicional de IA',
    alcance:
      'Se habilita cuando la institución supera la capacidad de uso incluida en el plan que tenga contratado.',
    monto: 1000000,
    periodicidad: 'por unidad',
    nota: 'La unidad de medición (consultas, minutos de voz o uso de procesamiento) y el límite incluido se acordan por contrato.',
  },
]

/** Aclaración legal: los montos son referencias, no precios firmes de mercado. */
export const AVISO_REFERENCIA =
  'Estos importes son valores de referencia derivados de la modelización económica del proyecto y no constituyen precios de mercado firmes. El monto final depende del alcance, las integraciones requeridas y las condiciones acordadas con la institución.'

export function formatearGuaranies(monto: number): string {
  return `${MONEDA} ${new Intl.NumberFormat('es-PY').format(monto)}`
}

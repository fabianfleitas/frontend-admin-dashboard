/**
 * Cliente HTTP del dashboard.
 * Readiness en /ready (sin prefijo /api) y métricas en /api/admin/metrics.
 */
import { http } from '@/lib/http'
import type { MetricsOut, ReadyOut, MetricsFilters } from '../types'

/** Consulta el estado de readiness del backend (GET /ready). */
export function getReady(): Promise<ReadyOut> {
  return http.get<ReadyOut>('/ready')
}

/**
 * Obtiene métricas agregadas (GET /api/admin/metrics).
 * Soporta rango desde/hasta, categoría, modelo, documento y granularidad.
 */
export function getMetrics(filters?: MetricsFilters): Promise<MetricsOut> {
  return http.get<MetricsOut>('/api/admin/metrics', {
    query: {
      desde: filters?.desde,
      hasta: filters?.hasta,
      categoria_id: filters?.categoria_id,
      modelo: filters?.modelo,
      documento_id: filters?.documento_id,
      granularidad: filters?.granularidad,
    },
  })
}
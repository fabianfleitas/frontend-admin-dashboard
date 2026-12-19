/** Tipos y filtros por defecto del módulo de analítica. */
export type Period = 'day' | 'week' | 'month' | 'all'

export interface AnalyticsFilters {
  period: Period
  category: number | ''
  modelo: string
  documentoId: number | null
}

/** Filtros iniciales: todo el periodo y sin restricciones. */
export const DEFAULT_FILTERS: AnalyticsFilters = {
  period: 'all',
  category: '',
  modelo: '',
  documentoId: null,
}

export interface ChartPoint {
  label: string
  value: number
}
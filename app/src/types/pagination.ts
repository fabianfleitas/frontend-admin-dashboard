/** Metadatos de paginación por `limit`/`offset` del backend. */
export interface PaginationMeta {
  total: number
  limit: number
  offset: number
}

/** Envoltorio genérico de listados paginados. */
export interface PaginatedResponse<T> {
  items: T[]
  pagination: PaginationMeta
}
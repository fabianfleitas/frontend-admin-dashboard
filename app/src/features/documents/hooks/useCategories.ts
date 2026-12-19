/**
 * Hooks de consulta de categorías.
 * Query key: ['categories', limit]. Se comparte el catálogo en el listado,
 * los filtros, el selector de carga y el drawer de detalle.
 */
import { useQuery } from '@tanstack/react-query'
import { listCategories } from '../api/documents.service'
import type { CategoryOut } from '../types'

// El backend pagina categorías; se pide un límite alto para el lookup en cliente.
const CATEGORY_LIMIT = 100

/** Carga las categorías disponibles (GET /api/admin/categories). */
export function useCategories() {
  return useQuery({
    queryKey: ['categories', CATEGORY_LIMIT],
    queryFn: () => listCategories({ limit: CATEGORY_LIMIT, offset: 0 }),
  })
}

/** Índices derivados de las categorías para resolver ids sin nuevas peticiones. */
export interface CategoriesLookup {
  byId: Map<number, CategoryOut>
  active: CategoryOut[]
  getName: (id: number | null | undefined) => string | null
  getLabel: (id: number | null | undefined) => string | null
}

/** Construye el lookup por id, la lista de categorías activas y helpers de nombre. */
export function useCategoriesLookup(): CategoriesLookup {
  const { data } = useCategories()
  const all = data?.items ?? []
  const byId = new Map(all.map((c) => [c.id, c]))
  // Solo las categorías activas se ofrecen en selectores de filtro y carga.
  const active = all.filter((c) => c.activo)
  return {
    byId,
    active,
    getName: (id) => (id != null ? byId.get(id)?.nombre ?? null : null),
    getLabel: (id) => (id != null ? byId.get(id)?.nombre ?? null : null),
  }
}
// Hook de consulta del listado de usuarios.
import { useQuery } from '@tanstack/react-query'
import { listUsers } from '../api/users.service'

export interface UseUsersParams {
  limit?: number
  offset?: number
}

/**
 * Obtiene usuarios paginados.
 * Query key: `['users', limit, offset]`.
 * Conserva los datos previos como placeholder durante la paginación.
 */
export function useUsers(params: UseUsersParams = {}) {
  return useQuery({
    queryKey: ['users', params.limit ?? 20, params.offset ?? 0],
    queryFn: () => listUsers({ limit: params.limit, offset: params.offset }),
    placeholderData: (prev) => prev,
  })
}
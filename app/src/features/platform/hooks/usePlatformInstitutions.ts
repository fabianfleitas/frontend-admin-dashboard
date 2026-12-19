import { useQuery } from '@tanstack/react-query'
import { listInstitutions } from '../api/platform.service'

/** Query key `['platform', 'institutions', query]` — `GET /api/platform/institutions`. */
export function usePlatformInstitutions(query?: { activo?: boolean }) {
  return useQuery({ queryKey: ['platform', 'institutions', query], queryFn: () => listInstitutions(query) })
}

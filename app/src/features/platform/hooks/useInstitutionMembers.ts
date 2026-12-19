import { useQuery } from '@tanstack/react-query'
import { listMembers } from '../api/platform.service'

/** Query key `['platform', 'institution', id, 'members']` — `GET /api/platform/institutions/{id}/members`; se desactiva sin institución. */
export function useInstitutionMembers(id: number | null) {
  return useQuery({
    queryKey: ['platform', 'institution', id, 'members'],
    queryFn: () => (id ? listMembers(id) : []),
    enabled: !!id,
  })
}

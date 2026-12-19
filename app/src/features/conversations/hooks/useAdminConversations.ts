import { useQuery } from '@tanstack/react-query'
import { listAdminConversations } from '../api/conversations.service'

export interface UseAdminConversationsParams {
  includeHidden?: boolean
  limit?: number
  offset?: number
}

/**
 * Listado paginado de conversaciones institucionales. La query key incluye
 * `includeHidden`, `limit` y `offset`; conserva datos previos mientras pagina.
 */
export function useAdminConversations(params: UseAdminConversationsParams = {}) {
  return useQuery({
    queryKey: [
      'admin-conversations',
      params.includeHidden ?? false,
      params.limit ?? 20,
      params.offset ?? 0,
    ],
    queryFn: () => listAdminConversations(params),
    placeholderData: (prev) => prev,
  })
}

import { useQuery } from '@tanstack/react-query'
import { getAdminConversation } from '../api/conversations.service'

/** Detalle administrativo de una conversación; solo se habilita con un ID seleccionado. */
export function useAdminConversation(conversationId: number | null) {
  return useQuery({
    queryKey: ['admin-conversation', conversationId],
    queryFn: () => getAdminConversation(conversationId as number),
    enabled: conversationId !== null,
  })
}

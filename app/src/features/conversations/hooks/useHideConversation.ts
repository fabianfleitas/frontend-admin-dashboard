import { useMutation, useQueryClient } from '@tanstack/react-query'
import { hideConversation } from '../api/conversations.service'

/** Oculta una conversación e invalida el listado institucional y las métricas. */
export function useHideConversation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (conversationId: number) => hideConversation(conversationId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-conversations'] })
      queryClient.invalidateQueries({ queryKey: ['metrics'] })
    },
  })
}

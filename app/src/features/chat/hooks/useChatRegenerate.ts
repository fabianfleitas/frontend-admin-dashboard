import { useMutation, useQueryClient } from '@tanstack/react-query'
import { regenerateMessage } from '../api/chat.service'
import type { ChatRegenerateOut } from '../types'

/**
 * Regenera la última respuesta de una conversación e invalida las mismas
 * query keys que el envío de mensajes (`conversations`, `conversation`, `metrics`).
 */
export function useChatRegenerate() {
  const queryClient = useQueryClient()
  return useMutation<ChatRegenerateOut, Error, number>({
    mutationFn: (conversationId) => regenerateMessage(conversationId),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['conversations'] })
      queryClient.invalidateQueries({ queryKey: ['conversation', data.conversation_id] })
      queryClient.invalidateQueries({ queryKey: ['metrics'] })
    },
  })
}
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { sendMessage } from '../api/chat.service'
import type { ChatQueryIn, ChatQueryOut } from '../types'

/**
 * Envía una consulta de texto e invalida listado de conversaciones,
 * el detalle de la conversación afectada y las métricas.
 */
export function useChatQuery() {
  const queryClient = useQueryClient()
  return useMutation<ChatQueryOut, Error, ChatQueryIn>({
    mutationFn: sendMessage,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['conversations'] })
      queryClient.invalidateQueries({ queryKey: ['conversation', data.conversation_id] })
      queryClient.invalidateQueries({ queryKey: ['metrics'] })
    },
  })
}
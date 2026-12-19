import { useMutation, useQueryClient } from '@tanstack/react-query'
import { sendVoice } from '../api/chat.service'
import type { ChatVoiceOut } from '../types'

/** Entrada de la mutación de voz: conversación destino y archivo de audio. */
export interface SendVoiceInput {
  conversationId: number
  file: File
}

/**
 * Envía audio al chat e invalida `conversations`, `conversation` y `metrics`
 * igual que el flujo de texto.
 */
export function useSendVoice() {
  const queryClient = useQueryClient()
  return useMutation<ChatVoiceOut, Error, SendVoiceInput>({
    mutationFn: ({ conversationId, file }) => sendVoice(conversationId, file),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['conversations'] })
      queryClient.invalidateQueries({ queryKey: ['conversation', data.conversation_id] })
      queryClient.invalidateQueries({ queryKey: ['metrics'] })
    },
  })
}
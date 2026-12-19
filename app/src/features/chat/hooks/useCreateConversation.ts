import { useMutation } from '@tanstack/react-query'
import { createConversation } from '@/features/conversations/api/conversations.service'
import type { ConversationDetailOut } from '@/features/conversations/types'

/** Crea una conversación nueva antes del primer mensaje del playground. */
export function useCreateConversation() {
  return useMutation<ConversationDetailOut, Error, void>({
    mutationFn: createConversation,
  })
}
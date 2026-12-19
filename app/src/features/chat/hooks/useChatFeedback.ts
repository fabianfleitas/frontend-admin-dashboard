import { useMutation } from '@tanstack/react-query'
import { sendFeedback } from '../api/chat.service'
import type { ChatFeedbackIn, ChatFeedbackOut } from '../types'

/** Mutación de feedback (rating 1/5) para el último mensaje del asistente. */
export function useChatFeedback() {
  return useMutation<ChatFeedbackOut, Error, ChatFeedbackIn>({
    mutationFn: sendFeedback,
  })
}
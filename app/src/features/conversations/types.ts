/** Tipos de conversación del usuario y de la vista administrativa institucional. */
export interface ConversationSummaryOut {
  id: number
  title: string
  last_interaction: string
  message_count: number
}

export interface AdminConversationSummaryOut extends ConversationSummaryOut {
  external_auth_id: string
}

export interface ConversationDetailOut {
  id: number
  title: string
  messages: import('@/features/chat/types').MessageOut[]
}

export interface AdminConversationDetailOut extends ConversationDetailOut {
  external_auth_id: string
}
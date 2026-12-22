/** Cola global de notificaciones efímeras (se autodescartan a los 4s). */
import { create } from 'zustand'
import { getApiErrorMessage } from '@/lib/api-error'

export type ToastTone = 'success' | 'error' | 'info'

export interface ToastItem {
  id: string
  tone: ToastTone
  message: string
  description?: string
}

interface ToastState {
  toasts: ToastItem[]
  push: (toast: Omit<ToastItem, 'id'>) => void
  dismiss: (id: string) => void
  clear: () => void
}

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  push: (toast) =>
    set((state) => {
      const id = crypto.randomUUID()
      setTimeout(() => {
        set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }))
      }, 4000)
      return { toasts: [...state.toasts, { ...toast, id }] }
    }),
  dismiss: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
  clear: () => set({ toasts: [] }),
}))

/**
 * Normaliza la descripción a texto: el Toaster la renderiza como hijo de React
 * y un objeto (p. ej. `{ detail: ... }` de un error de API) rompería la UI.
 */
function normalizeDescription(description: unknown): string | undefined {
  if (description === undefined || description === null) return undefined
  if (typeof description === 'string') return description.trim() || undefined
  return getApiErrorMessage(description)
}

/** API imperativa para lanzar toasts fuera de componentes/hooks. */
export const toast = {
  success: (message: string, description?: unknown) =>
    useToastStore.getState().push({ tone: 'success', message, description: normalizeDescription(description) }),
  error: (message: string, description?: unknown) =>
    useToastStore.getState().push({ tone: 'error', message, description: normalizeDescription(description) }),
  info: (message: string, description?: unknown) =>
    useToastStore.getState().push({ tone: 'info', message, description: normalizeDescription(description) }),
}
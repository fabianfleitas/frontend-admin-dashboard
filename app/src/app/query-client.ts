/**
 * Configuración global de React Query: reintentos acotados, sin refetch al
 * enfocar la ventana y toasts de error centralizados (query/mutation caches).
 */
import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query'
import { getApiErrorMessage } from '@/lib/api-error'
import { toast } from '@/stores/toast.store'

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => {
      // Si la query maneja su propio estado en UI vía ErrorState, no molestamos con toast invasivo
      // a menos que sea un fallo crítico tras reintentos
      if (query.state.data !== undefined) {
        toast.error('Error al actualizar datos', getApiErrorMessage(error))
      }
    },
  }),
  mutationCache: new MutationCache({
    onError: (error, _variables, _context, mutation) => {
      // Si la mutación ya definió su propio onError local, evitamos duplicar toast
      if (mutation.options.onError) return
      toast.error('Error en la operación', getApiErrorMessage(error))
    },
  }),
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 30 * 1000,
    },
    mutations: {
      retry: 0,
    },
  },
})
/** Hook de readiness. Query key: ['ready']; refresca cada 30 segundos. */
import { useQuery } from '@tanstack/react-query'
import { getReady } from '../api/dashboard.service'

/** Consulta el estado de readiness (GET /ready) con refresco periódico. */
export function useReady() {
  return useQuery({
    queryKey: ['ready'],
    queryFn: getReady,
    // Sondeo periódico para reflejar la salud de servicios en tiempo casi real.
    refetchInterval: 30 * 1000,
  })
}
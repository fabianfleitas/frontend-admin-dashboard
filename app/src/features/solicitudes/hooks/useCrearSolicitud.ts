// Hook de mutación para crear solicitudes de acceso.
import { useMutation } from '@tanstack/react-query'
import { crearSolicitudAcceso } from '../api/solicitudes.service'
import type { SolicitudAccesoPayload } from '../schemas/solicitud.schema'

/** Expone la mutación que envía la solicitud al backend. */
export function useCrearSolicitud() {
  return useMutation({
    mutationFn: (payload: SolicitudAccesoPayload) => crearSolicitudAcceso(payload),
  })
}

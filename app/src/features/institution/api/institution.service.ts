/**
 * Cliente HTTP de la configuración institucional propia.
 * `GET/PUT /api/admin/institution` (guard ADMIN institucional).
 */
import { http } from '@/lib/http'
import type { InstitutionProfileIn, InstitutionProfileOut } from '../types'

/** Obtiene los datos de la institución del admin autenticado. */
export function getInstitutionProfile(): Promise<InstitutionProfileOut> {
  return http.get<InstitutionProfileOut>('/api/admin/institution')
}

/** Actualiza los datos de la institución del admin autenticado. */
export function updateInstitutionProfile(body: InstitutionProfileIn): Promise<InstitutionProfileOut> {
  return http.put<InstitutionProfileOut>('/api/admin/institution', { body })
}

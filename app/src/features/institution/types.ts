/** Tipos de la configuración de la institución propia (`/api/admin/institution`). */
export interface InstitutionProfileOut {
  id: number
  codigo: string | null
  nombre: string
  nombre_comercial: string | null
  email_contacto: string | null
  telefono_contacto: string | null
  direccion: string | null
  ciudad: string | null
  pais: string | null
  activo: boolean
  created_at: string | null
  updated_at: string | null
}

/** Payload de actualización: solo se envían los campos editados; `null` limpia. */
export interface InstitutionProfileIn {
  nombre?: string
  codigo?: string | null
  nombre_comercial?: string | null
  email_contacto?: string | null
  telefono_contacto?: string | null
  direccion?: string | null
  ciudad?: string | null
  pais?: string | null
}

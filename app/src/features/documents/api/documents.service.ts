/**
 * Cliente HTTP del módulo de documentos.
 * Expone el CRUD real de categorías, la gestión de documentos/versiones,
 * la reindexación y la descarga del PDF activo.
 */
import { http } from '@/lib/http'
import type {
  AdminReindexOut,
  AdminUploadDocumentOut,
  AdminUploadVersionOut,
  CategoryIn,
  CategoryOut,
  DocumentDetailOut,
  DocumentOut,
  ListDocumentsParams,
} from '../types'
import type { PaginatedResponse } from '@/types/pagination'

/** Lista categorías paginadas (GET /api/admin/categories). */
export function listCategories(params: ListDocumentsParams = {}) {
  return http.get<PaginatedResponse<CategoryOut>>('/api/admin/categories', {
    query: { limit: params.limit, offset: params.offset },
  })
}

/** Crea una categoría (POST /api/admin/categories). */
export function createCategory(input: CategoryIn) {
  return http.post<CategoryOut>('/api/admin/categories', { body: input })
}

/** Actualiza una categoría (PUT /api/admin/categories/{categoria_id}). */
export function updateCategory(categoriaId: number, input: CategoryIn) {
  return http.put<CategoryOut>(`/api/admin/categories/${categoriaId}`, { body: input })
}

/** Desactiva una categoría (DELETE /api/admin/categories/{categoria_id}). */
export function deleteCategory(categoriaId: number) {
  return http.delete<void>(`/api/admin/categories/${categoriaId}`)
}

/** Lista documentos paginados (GET /api/admin/documents). */
export function listDocuments(params: ListDocumentsParams = {}) {
  return http.get<PaginatedResponse<DocumentOut>>('/api/admin/documents', {
    query: { limit: params.limit, offset: params.offset },
  })
}

/** Obtiene el detalle de un documento con sus versiones (GET /api/admin/documents/{documento_id}). */
export function getDocument(documentoId: number) {
  return http.get<DocumentDetailOut>(`/api/admin/documents/${documentoId}`)
}

/** Datos multipart necesarios para crear un documento. */
export interface UploadDocumentInput {
  file: File
  titulo: string
  descripcion?: string | null
  categoria_id?: number | null
  codigo_documento?: string | null
}

/** Sube un documento PDF y crea su primera versión (POST /api/admin/documents, multipart). */
export function uploadDocument(input: UploadDocumentInput) {
  const form = new FormData()
  form.append('file', input.file)
  form.append('titulo', input.titulo)
  if (input.descripcion) form.append('descripcion', input.descripcion)
  if (input.categoria_id !== null && input.categoria_id !== undefined) {
    form.append('categoria_id', String(input.categoria_id))
  }
  if (input.codigo_documento) form.append('codigo_documento', input.codigo_documento)
  return http.post<AdminUploadDocumentOut>('/api/admin/documents', {
    body: form,
    multipart: true,
  })
}

/** Adjunta una nueva versión al documento (POST /api/admin/documents/{documento_id}/versions, multipart). */
export function uploadNewVersion(documentoId: number, file: File) {
  const form = new FormData()
  form.append('file', file)
  return http.post<AdminUploadVersionOut>(
    `/api/admin/documents/${documentoId}/versions`,
    { body: form, multipart: true },
  )
}

/**
 * Lanza la reindexación (POST /api/admin/reindex).
 * Sin `documentoId` reindexa todo el corpus; con él, solo ese documento (`documento_id` en el body).
 */
export function reindex(documentoId?: number) {
  return http.post<AdminReindexOut>('/api/admin/reindex', {
    body: documentoId !== undefined ? { documento_id: documentoId } : {},
  })
}

/** Desactiva lógicamente un documento (DELETE /api/admin/documents/{documento_id}). */
export function deactivateDocument(documentoId: number) {
  return http.delete<DocumentOut>(`/api/admin/documents/${documentoId}`)
}

/** Descarga el archivo del documento como Blob (GET /api/admin/documents/{documento_id}/download). */
export function downloadDocument(documentoId: number) {
  return http.get<Blob>(`/api/admin/documents/${documentoId}/download`, {
    responseType: 'blob',
  })
}
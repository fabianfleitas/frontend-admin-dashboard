import { http } from '@/lib/http'

/** Descarga un archivo (p. ej. CSV) vía `http` autenticado y lo guarda con `filename`. */
export async function exportCsv(path: string, filename: string) {
  const blob = await http.get<Blob>(path, { responseType: 'blob' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}
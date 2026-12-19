/**
 * Página de auditoría: listado paginado, filtros por acción/tipo,
 * búsqueda local, exportación CSV y drawer de detalle.
 */
import { useState } from 'react'
import { RefreshCw, Info, Download } from 'lucide-react'
import { Button } from '@/components/common/Button'
import { Select } from '@/components/forms/Select'
import { SearchBar } from '@/components/common/SearchBar'
import { Pagination } from '@/components/common/Pagination'
import { ErrorState } from '@/components/feedback/ErrorState'
import { AuditTable } from '../components/AuditTable'
import { AuditDrawer } from '../components/AuditDrawer'
import { useAudit } from '../hooks/useAudit'
import { exportCsv } from '@/lib/download'
import type { AuditLogOut } from '../types'

const PAGE_SIZE = 20

const ACCION_OPTIONS = [
  { value: 'DOC_UPLOAD', label: 'DOC_UPLOAD · Subir documento' },
  { value: 'DOC_VERSION', label: 'DOC_VERSION · Nueva versión' },
  { value: 'DOC_DEACTIVATE', label: 'DOC_DEACTIVATE · Desactivar documento' },
  { value: 'DOC_REINDEX', label: 'DOC_REINDEX · Reindexar' },
  { value: 'CATEGORY_CREATE', label: 'CATEGORY_CREATE · Crear categoría' },
  { value: 'CATEGORY_UPDATE', label: 'CATEGORY_UPDATE · Editar categoría' },
  { value: 'CATEGORY_DEACTIVATE', label: 'CATEGORY_DEACTIVATE · Desactivar categoría' },
  { value: 'CONFIG_UPDATE', label: 'CONFIG_UPDATE · Cambiar configuración' },
  { value: 'FEEDBACK_HIDE', label: 'FEEDBACK_HIDE · Ocultar feedback' },
  { value: 'EMAIL_TEMPLATE_CREATE', label: 'EMAIL_TEMPLATE_CREATE' },
  { value: 'EMAIL_TEMPLATE_UPDATE', label: 'EMAIL_TEMPLATE_UPDATE' },
  { value: 'EMAIL_TEMPLATE_DEACTIVATE', label: 'EMAIL_TEMPLATE_DEACTIVATE' },
  { value: 'SMTP_UPDATE', label: 'SMTP_UPDATE · Configurar SMTP' },
  { value: 'NOTIFICATION_SEND_TEST', label: 'NOTIFICATION_SEND_TEST' },
  { value: 'ESCALAMIENTO_RESOLVE', label: 'ESCALAMIENTO_RESOLVE · Resolver escalamiento' },
  { value: 'CONVERSATION_HIDE', label: 'CONVERSATION_HIDE · Ocultar conversación' },
]

const TIPO_OPTIONS = [
  { value: 'GESTION', label: 'Solo acciones de gestión' },
  { value: 'IA', label: 'Solo respuestas de IA' },
]

export function AuditPage() {
  const [offset, setOffset] = useState(0)
  const [search, setSearch] = useState('')
  const [accion, setAccion] = useState('')
  const [tipo, setTipo] = useState('')
  const [selectedLog, setSelectedLog] = useState<AuditLogOut | null>(null)

  // El filtro de tipo se traduce a solo_gestion: true (gestión), false (IA) o sin filtro.
  const auditQuery = useAudit({
    limit: PAGE_SIZE,
    offset,
    accion: accion || undefined,
    soloGestion: tipo === 'GESTION' ? true : tipo === 'IA' ? false : undefined,
  })

  // Al cambiar un filtro se vuelve a la primera página.
  const changeFilter = (setter: (v: string) => void) => (value: string) => {
    setter(value)
    setOffset(0)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Auditoría</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Trazabilidad de las evaluaciones de IA y de las acciones de gestión (quién modificó qué).
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Buscar por ID, mensaje, acción, entidad o actor…"
        />
        <Select
          value={accion}
          onChange={changeFilter(setAccion)}
          options={ACCION_OPTIONS}
          placeholder="Todas las acciones"
          aria-label="Filtrar por acción"
        />
        <Select
          value={tipo}
          onChange={changeFilter(setTipo)}
          options={TIPO_OPTIONS}
          placeholder="Gestión + IA"
          aria-label="Filtrar por tipo de registro"
        />
        <Button
          variant="secondary"
          onClick={() => auditQuery.refetch()}
          disabled={auditQuery.isFetching}
          aria-label="Actualizar listado"
        >
          <RefreshCw
            size={14}
            aria-hidden
            className={auditQuery.isFetching ? 'animate-spin' : ''}
          />
          Actualizar
        </Button>
        <Button
          variant="secondary"
          onClick={() => void exportCsv('/api/admin/audit/export', 'audit.csv')}
        >
          <Download size={14} aria-hidden />
          Exportar CSV
        </Button>
        <p className="ml-auto flex items-center gap-1.5 text-xs text-muted-foreground">
          <Info size={12} aria-hidden />
          Los registros de IA no incluyen prompt/respuesta — enlazar a Conversations vía{' '}
          <code>mensaje_id</code>.
        </p>
      </div>

      {auditQuery.isError ? (
        <ErrorState
          message="No fue posible cargar los registros de auditoría."
          onRetry={() => auditQuery.refetch()}
        />
      ) : auditQuery.isLoading ? (
        <AuditTable
          logs={[]}
          loading
          onSelect={() => undefined}
          search={search}
        />
      ) : !auditQuery.data || auditQuery.data.items.length === 0 ? (
        <AuditTable logs={[]} onSelect={() => undefined} search={search} />
      ) : (
        <>
          <AuditTable
            logs={auditQuery.data.items}
            onSelect={setSelectedLog}
            selectedId={selectedLog?.id ?? null}
            search={search}
          />
          <Pagination
            total={auditQuery.data.pagination.total}
            limit={auditQuery.data.pagination.limit}
            offset={auditQuery.data.pagination.offset}
            onPageChange={setOffset}
          />
        </>
      )}

      <AuditDrawer log={selectedLog} onClose={() => setSelectedLog(null)} />
    </div>
  )
}
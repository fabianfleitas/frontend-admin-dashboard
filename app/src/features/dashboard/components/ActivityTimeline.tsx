/**
 * Timeline de actividad reciente basado en los últimos registros de auditoría.
 * Solo se muestra a quien puede ver auditoría (ADMIN institucional o admin de
 * plataforma); para el resto no se renderiza ni consulta la auditoría.
 */
import { History } from 'lucide-react'
import { Card } from '@/components/common/Card'
import { EmptyState } from '@/components/feedback/EmptyState'
import { ErrorState } from '@/components/feedback/ErrorState'
import { Skeleton } from '@/components/feedback/Skeleton'
import { useAuthCapabilities } from '@/features/auth/hooks/useAuthCapabilities'
import { useAudit } from '@/features/audit/hooks/useAudit'
import { formatDate } from '@/lib/utils'

/** Formatea un score 0–1 como porcentaje. */
function formatScore(value: number | null): string {
  if (value === null) return '—'
  return `${Math.round(value * 100)}%`
}

/** Color semántico según umbrales de score (0.85 y 0.6). */
function scoreTone(value: number | null): string {
  if (value === null) return 'text-muted-foreground'
  if (value >= 0.85) return 'text-success'
  if (value >= 0.6) return 'text-warning'
  return 'text-danger'
}

/** Lista los 8 registros de auditoría más recientes si el perfil tiene acceso. */
export function ActivityTimeline() {
  const { canViewAuditAndAnalytics } = useAuthCapabilities()
  const auditQuery = useAudit({ limit: 8, enabled: canViewAuditAndAnalytics })
  const items = canViewAuditAndAnalytics ? (auditQuery.data?.items ?? []) : []

  if (!canViewAuditAndAnalytics) return null

  return (
    <Card className="space-y-4">
      <h2 className="text-base font-semibold tracking-tight text-foreground">
        Actividad reciente
      </h2>

      {auditQuery.isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-1.5 border-l-2 border-border pl-3">
              <Skeleton className="h-3 w-2/3" />
              <Skeleton className="h-3 w-1/3" />
            </div>
          ))}
        </div>
      ) : auditQuery.isError ? (
        <ErrorState
          message="No fue posible cargar la actividad reciente."
          onRetry={() => auditQuery.refetch()}
        />
      ) : items.length === 0 ? (
        <EmptyState
          icon={<History size={18} />}
          title="No hay actividad de auditoría registrada."
        />
      ) : (
        <ul className="space-y-3">
          {items.map((log) => (
            <li key={log.id} className="space-y-1 border-l-2 border-border pl-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-muted-foreground">
                  {formatDate(log.fecha_evaluacion)}
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  Mensaje #{log.mensaje_id}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs">
                <span className="text-muted-foreground">Fidelidad</span>
                <span className={`font-medium tabular-nums ${scoreTone(log.score_fidelidad)}`}>
                  {formatScore(log.score_fidelidad)}
                </span>
                <span className="text-muted-foreground">Relevancia</span>
                <span className={`font-medium tabular-nums ${scoreTone(log.score_relevancia)}`}>
                  {formatScore(log.score_relevancia)}
                </span>
                <span className="text-muted-foreground">Contexto</span>
                <span className={`font-medium tabular-nums ${scoreTone(log.score_contexto)}`}>
                  {formatScore(log.score_contexto)}
                </span>
              </div>
              {log.observaciones && (
                <p className="line-clamp-2 text-xs text-muted-foreground">{log.observaciones}</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}
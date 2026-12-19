/**
 * Drawer de detalle de un registro de auditoría.
 * Muestra scores y observaciones; si hay `mensaje_id`, enlaza a Conversations
 * porque el endpoint no devuelve prompt ni respuesta.
 */
import { useNavigate } from 'react-router-dom'
import { ExternalLink, ShieldCheck } from 'lucide-react'
import { Drawer } from '@/components/common/Drawer'
import { Button } from '@/components/common/Button'
import { SectionTitle } from '@/components/common/SectionTitle'
import { formatDate } from '@/lib/utils'
import type { AuditLogOut } from '../types'

interface AuditDrawerProps {
  log: AuditLogOut | null
  onClose: () => void
}

/** Color semántico según umbrales de score (0.85 y 0.6). */
function scoreTone(value: number | null): string {
  if (value === null) return 'text-muted-foreground'
  if (value >= 0.85) return 'text-success'
  if (value >= 0.6) return 'text-warning'
  return 'text-danger'
}

/** Panel lateral con detalle, cambios, scores y enlace a la conversación asociada. */
export function AuditDrawer({ log, onClose }: AuditDrawerProps) {
  const navigate = useNavigate()
  const open = log !== null

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title="Registro de auditoría"
      description={
        log
          ? log.mensaje_id !== null
            ? `Mensaje #${log.mensaje_id}`
            : log.accion ?? 'Acción de gestión'
          : undefined
      }
      size="lg"
      footer={
        log && log.mensaje_id !== null ? (
          <Button variant="secondary" onClick={() => navigate('/conversations')}>
            <ExternalLink size={14} aria-hidden />
            Ver conversación relacionada
          </Button>
        ) : undefined
      }
    >
      {!log ? (
        <p className="text-sm text-muted-foreground">No se seleccionó ningún registro.</p>
      ) : (
        <div className="space-y-6">
          <section className="space-y-3">
            <SectionTitle title="Información general" />
            <dl className="grid grid-cols-2 gap-2 text-sm">
              <dt className="text-muted-foreground">ID</dt>
              <dd className="break-all font-mono text-xs text-foreground">{log.id}</dd>
              <dt className="text-muted-foreground">Mensaje ID</dt>
              <dd className="font-mono text-foreground">
                {log.mensaje_id !== null ? `#${log.mensaje_id}` : '— (acción de gestión)'}
              </dd>
              {log.accion && (
                <>
                  <dt className="text-muted-foreground">Acción</dt>
                  <dd className="font-mono text-xs text-foreground">{log.accion}</dd>
                </>
              )}
              {log.entidad && (
                <>
                  <dt className="text-muted-foreground">Entidad</dt>
                  <dd className="font-mono text-xs text-foreground">
                    {log.entidad}
                    {log.entidad_id ? ` #${log.entidad_id}` : ''}
                  </dd>
                </>
              )}
              {(log.actor_email || log.actor_nombre || log.external_auth_id) && (
                <>
                  <dt className="text-muted-foreground">Actor</dt>
                  <dd className="break-all text-foreground">
                    {log.actor_nombre ?? log.actor_email ?? log.external_auth_id}
                    {log.actor_nombre && log.actor_email ? ` · ${log.actor_email}` : ''}
                    {log.external_auth_id && (
                      <span className="block font-mono text-xs text-muted-foreground">
                        {log.external_auth_id}
                      </span>
                    )}
                  </dd>
                </>
              )}
              {log.ip && (
                <>
                  <dt className="text-muted-foreground">IP</dt>
                  <dd className="font-mono text-xs text-foreground">{log.ip}</dd>
                </>
              )}
              <dt className="text-muted-foreground">Fecha evaluación</dt>
              <dd className="font-medium text-foreground">
                {formatDate(log.fecha_evaluacion)}
              </dd>
            </dl>
          </section>

          {(log.datos_antes || log.datos_despues) && (
            <section className="space-y-3">
              <SectionTitle title="Cambios" />
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Antes
                  </p>
                  <pre className="max-h-60 overflow-auto rounded-md border bg-muted/30 p-3 text-xs text-foreground">
                    {log.datos_antes ? JSON.stringify(log.datos_antes, null, 2) : '—'}
                  </pre>
                </div>
                <div>
                  <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Después
                  </p>
                  <pre className="max-h-60 overflow-auto rounded-md border bg-muted/30 p-3 text-xs text-foreground">
                    {log.datos_despues ? JSON.stringify(log.datos_despues, null, 2) : '—'}
                  </pre>
                </div>
              </div>
            </section>
          )}

          <section className="space-y-3">
            <SectionTitle title="Scores de evaluación" />
            <div className="grid grid-cols-3 gap-3">
              <ScoreCard label="Fidelidad" value={log.score_fidelidad} />
              <ScoreCard label="Relevancia" value={log.score_relevancia} />
              <ScoreCard label="Contexto" value={log.score_contexto} />
            </div>
          </section>

          {log.observaciones && (
            <section className="space-y-2">
              <SectionTitle title="Observaciones" />
              <p className="rounded-md border bg-muted/30 px-4 py-3 text-sm text-foreground">
                {log.observaciones}
              </p>
            </section>
          )}

          <section className="space-y-2 rounded-md border border-dashed bg-muted/20 px-4 py-3">
            <div className="flex items-center gap-2 text-sm font-medium text-foreground">
              <ShieldCheck size={14} aria-hidden />
              Acceder al contexto completo
            </div>
            <p className="text-xs text-muted-foreground">
              {log.mensaje_id !== null ? (
                <>
                  El endpoint <code>GET /api/admin/audit</code> retorna scores y observaciones pero
                  no incluye prompt, respuesta, usuario ni latencia. Para ver el contenido del
                  mensaje completo, abre el módulo Conversations y busca el mensaje #
                  {log.mensaje_id}.
                </>
              ) : (
                <>
                  Este registro corresponde a una <strong>acción de gestión</strong> (por ejemplo,
                  subir un documento, crear una categoría o administrar la plataforma) y no está
                  vinculado a una conversación. La acción se indica en <code>accion</code> y el
                  detalle en <code>observaciones</code>.
                </>
              )}
            </p>
          </section>
        </div>
      )}
    </Drawer>
  )
}

/** Tarjeta de score que muestra el valor como porcentaje o un guion si es nulo. */
function ScoreCard({ label, value }: { label: string; value: number | null }) {
  return (
    <div className="rounded-md border bg-surface px-3 py-2 text-center">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={`text-lg font-semibold ${scoreTone(value)}`}>
        {value !== null ? `${Math.round(value * 100)}%` : '—'}
      </p>
    </div>
  )
}
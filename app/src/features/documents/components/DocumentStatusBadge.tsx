/**
 * Badge de estado documental.
 * `activo === false` se muestra como Inactivo sin importar el estado de la versión.
 */
import { StatusBadge as BaseStatusBadge } from '@/features/dashboard/components/StatusBadge'
import type { DocumentStatus } from '../types'
import { cn } from '@/lib/utils'

interface DocumentStatusBadgeProps {
  status?: DocumentStatus | null
  activo: boolean
  className?: string
}

const STATUS_CONFIG: Record<
  DocumentStatus,
  { label: string; tone: 'success' | 'warning' | 'danger' | 'neutral' }
> = {
  READY: { label: 'Listo', tone: 'success' },
  PROCESSING: { label: 'Procesando', tone: 'warning' },
  PENDING: { label: 'Pendiente', tone: 'neutral' },
  FAILED: { label: 'Fallido', tone: 'danger' },
}

/** Prioriza el estado lógico inactivo sobre el estado de procesamiento de la versión. */
export function DocumentStatusBadge({ status, activo, className }: DocumentStatusBadgeProps) {
  if (!activo) {
    return <BaseStatusBadge label="Inactivo" tone="neutral" className={cn(className)} />
  }
  if (!status) {
    return <BaseStatusBadge label="—" tone="neutral" className={cn(className)} />
  }
  const cfg = STATUS_CONFIG[status]
  return <BaseStatusBadge label={cfg.label} tone={cfg.tone} className={cn(className)} />
}
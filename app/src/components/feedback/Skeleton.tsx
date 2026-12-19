import { type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

// Placeholder animado para estados de carga; oculto a tecnologías de asistencia.

interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {}

/** Bloque de esqueleto cuyo tamaño se define mediante `className`. */
export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      className={cn('animate-pulse rounded-md bg-muted/60', className)}
      aria-hidden
      {...props}
    />
  )
}
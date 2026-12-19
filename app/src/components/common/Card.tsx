import { type HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

// Contenedor visual base con borde, superficie y sombra.

interface CardProps extends HTMLAttributes<HTMLDivElement> {}

/** Tarjeta genérica que permite extender clases y atributos del `div` raíz. */
export const Card = forwardRef<HTMLDivElement, CardProps>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        'rounded-lg border bg-surface px-5 py-4 shadow-sm transition-shadow',
        className,
      )}
      {...props}
    />
  )
})
Card.displayName = 'Card'
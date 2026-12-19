// Widget de Cloudflare Turnstile cargado de forma diferida y reutilizable entre montajes.
import { useEffect, useRef } from 'react'

const SCRIPT_ID = 'cf-turnstile-script'
const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

interface TurnstileOptions {
  sitekey: string
  language?: string
  theme?: 'auto' | 'light' | 'dark'
  callback?: (token: string) => void
  'expired-callback'?: () => void
  'error-callback'?: () => void
}

interface TurnstileApi {
  render: (container: HTMLElement, options: TurnstileOptions) => string
  reset: (widgetId?: string) => void
  remove: (widgetId?: string) => void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

let loader: Promise<void> | null = null

/** Carga el script de Turnstile una sola vez y comparte la promesa entre llamadas. */
function loadTurnstile(): Promise<void> {
  if (window.turnstile) return Promise.resolve()
  if (loader) return loader

  loader = new Promise((resolve, reject) => {
    const existing = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null
    if (existing) {
      // El script ya está en el DOM: resolver cuando termine de cargar.
      existing.addEventListener('load', () => resolve(), { once: true })
      existing.addEventListener(
        'error',
        () => {
          loader = null
          reject(new Error('No se pudo cargar Turnstile'))
        },
        { once: true },
      )
      return
    }

    const script = document.createElement('script')
    script.id = SCRIPT_ID
    script.src = SCRIPT_SRC
    script.async = true
    script.defer = true
    script.onload = () => resolve()
    script.onerror = () => {
      // Se limpia el loader para permitir reintentar en un próximo montaje.
      loader = null
      reject(new Error('No se pudo cargar Turnstile'))
    }
    document.head.appendChild(script)
  })

  return loader
}

interface TurnstileWidgetProps {
  siteKey: string
  onToken: (token: string) => void
  onExpire?: () => void
  onError?: () => void
  resetKey?: number
}

/** Renderiza el captcha y avisa token, expiración y error mediante callbacks. */
export function TurnstileWidget({
  siteKey,
  onToken,
  onExpire,
  onError,
  resetKey = 0,
}: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const widgetRef = useRef<string | null>(null)
  const callbacksRef = useRef({ onToken, onExpire, onError })

  // Los callbacks se guardan en ref para no re-renderizar el widget cuando cambian.
  useEffect(() => {
    callbacksRef.current = { onToken, onExpire, onError }
  }, [onToken, onExpire, onError])

  useEffect(() => {
    let cancelled = false

    loadTurnstile()
      .then(() => {
        if (cancelled || !containerRef.current || !window.turnstile) return
        widgetRef.current = window.turnstile.render(containerRef.current, {
          sitekey: siteKey,
          language: 'es',
          theme: 'auto',
          callback: (token) => callbacksRef.current.onToken(token),
          'expired-callback': () => callbacksRef.current.onExpire?.(),
          'error-callback': () => callbacksRef.current.onError?.(),
        })
      })
      .catch(() => callbacksRef.current.onError?.())

    return () => {
      cancelled = true
      if (widgetRef.current && window.turnstile) {
        window.turnstile.remove(widgetRef.current)
        widgetRef.current = null
      }
    }
  }, [siteKey])

  // `resetKey` en 0 indica que no se pidió reinicio; cada incremento resetea el widget.
  useEffect(() => {
    if (!resetKey || !widgetRef.current || !window.turnstile) return
    window.turnstile.reset(widgetRef.current)
  }, [resetKey])

  return <div ref={containerRef} className="min-h-[65px]" />
}

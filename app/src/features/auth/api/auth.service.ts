/**
 * Servicio de autenticación y perfil.
 * Los métodos de login disponibles en la UI se habilitan por flags
 * (`VITE_AUTH_EMAIL_PASSWORD_ENABLED` default false, `VITE_AUTH_GOOGLE_ENABLED` default true).
 */
import { supabase } from '@/lib/supabase'
import { http } from '@/lib/http'
import { mapAuthError } from '@/features/auth/lib/auth-messages'
import type { User } from '@supabase/supabase-js'
import type { UserOut } from '@/features/users/types'

/** Inicia el flujo OAuth de Google; el proveedor redirige a `/dashboard`. */
export async function signInWithGoogle(): Promise<void> {
  await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${window.location.origin}/dashboard`,
    },
  })
}

/** Login por correo y contraseña; traduce el error de Supabase a mensaje de UI. */
export async function signInWithEmailPassword(email: string, password: string): Promise<void> {
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw new Error(mapAuthError(error))
}

export async function signOut(): Promise<void> {
  await supabase.auth.signOut()
}

/** Verificación directa contra Supabase (no usar como gate de token en `lib/http.ts`). */
export async function getCurrentUser(): Promise<User | null> {
  const {
    data: { user },
  } = await supabase.auth.getUser()
  return user
}

/** `GET /me`: fuente de verdad del perfil y permisos de la sesión. */
export function getMe(): Promise<UserOut> {
  return http.get<UserOut>('/me')
}

/** `PUT /me`: actualiza el nombre visible del usuario. */
export function updateMe(body: { full_name?: string | null }): Promise<UserOut> {
  return http.put<UserOut>('/me', { body })
}
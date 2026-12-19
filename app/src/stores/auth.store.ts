/**
 * Estado de sesión de cliente (usuario Supabase + perfil `GET /me`).
 *
 * Solo lo alimentan `SessionProvider` y `http.ts`; `useSession()` es un
 * selector puro. No guardar aquí datos de servidor (eso es de React Query).
 */
import { create } from 'zustand'
import type { User } from '@supabase/supabase-js'
import type { UserOut } from '@/features/users/types'

interface AuthState {
  user: User | null
  profile: UserOut | null
  sessionLoaded: boolean
  setUser: (user: User | null) => void
  setProfile: (profile: UserOut | null) => void
  setSessionLoaded: (loaded: boolean) => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  profile: null,
  sessionLoaded: false,
  // Al cerrar sesión se limpia también el perfil para evitar permisos obsoletos.
  setUser: (user) => set({ user, ...(user ? {} : { profile: null }) }),
  setProfile: (profile) => set({ profile }),
  setSessionLoaded: (sessionLoaded) => set({ sessionLoaded }),
}))
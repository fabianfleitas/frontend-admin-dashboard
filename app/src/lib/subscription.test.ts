/** Tests del bloqueo por suscripción del admin-dashboard (`suscripcion_vigente` de `GET /me`). */
import { describe, expect, it } from 'vitest'
import {
  isDashboardBlockedBySubscription,
  isSubscriptionCurrent,
  subscriptionStatusLabel,
} from './subscription'
import type { UserOut } from '@/features/users/types'

function makeUser(overrides: Partial<UserOut> = {}): UserOut {
  return {
    external_auth_id: 'auth-1',
    email: 'admin@example.edu',
    full_name: 'Admin Demo',
    role: 'ADMIN',
    institucion_id: 2,
    tipo_miembro: 'ADMIN',
    is_platform_admin: false,
    nombre_institucion: 'Instituto Superior Meridiano',
    suscripcion_estado: 'EXPIRED',
    suscripcion_vigente: false,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-01-01T00:00:00Z',
    ...overrides,
  }
}

describe('isSubscriptionCurrent', () => {
  it('true solo cuando suscripcion_vigente es true', () => {
    expect(isSubscriptionCurrent(makeUser({ suscripcion_vigente: true }))).toBe(true)
    expect(isSubscriptionCurrent(makeUser({ suscripcion_vigente: false }))).toBe(false)
    expect(isSubscriptionCurrent(makeUser({ suscripcion_vigente: undefined }))).toBe(false)
    expect(isSubscriptionCurrent(null)).toBe(false)
  })
})

describe('isDashboardBlockedBySubscription', () => {
  it('bloquea a ADMIN y SECRETARIA con suscripción vencida', () => {
    expect(isDashboardBlockedBySubscription(makeUser())).toBe(true)
    expect(isDashboardBlockedBySubscription(makeUser({ tipo_miembro: 'SECRETARIA' }))).toBe(true)
  })

  it('no bloquea si la suscripción está vigente', () => {
    expect(
      isDashboardBlockedBySubscription(
        makeUser({ suscripcion_estado: 'ACTIVE', suscripcion_vigente: true }),
      ),
    ).toBe(false)
  })

  it('no bloquea a platform admin aunque no tenga suscripción', () => {
    expect(
      isDashboardBlockedBySubscription(
        makeUser({ institucion_id: null, tipo_miembro: null, is_platform_admin: true, suscripcion_estado: null }),
      ),
    ).toBe(false)
  })

  it('no bloquea a usuarios sin membresía (los deriva el guard a /sin-membresia)', () => {
    expect(
      isDashboardBlockedBySubscription(makeUser({ institucion_id: null, tipo_miembro: null, suscripcion_estado: null })),
    ).toBe(false)
    expect(isDashboardBlockedBySubscription(null)).toBe(false)
  })
})

describe('subscriptionStatusLabel', () => {
  it('traduce los estados conocidos y tolera nulos', () => {
    expect(subscriptionStatusLabel('EXPIRED')).toBe('Vencida')
    expect(subscriptionStatusLabel('active')).toBe('Activa')
    expect(subscriptionStatusLabel('CANCELLED')).toBe('Cancelada')
    expect(subscriptionStatusLabel(null)).toBe('Sin suscripción activa')
    expect(subscriptionStatusLabel('OTRO')).toBe('Sin suscripción activa')
  })
})

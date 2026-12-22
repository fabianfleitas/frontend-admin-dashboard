/** Tests del helper que convierte errores de API en texto para la UI. */
import { describe, expect, it } from 'vitest'
import { ApiError } from './http'
import { getApiErrorMessage } from './api-error'

describe('getApiErrorMessage', () => {
  it('devuelve el detail string de un ApiError', () => {
    const err = new ApiError('API 403', 403, { detail: 'Institution membership required to configure SMTP' })
    expect(getApiErrorMessage(err)).toBe('Institution membership required to configure SMTP')
  })

  it('desenvuelve detail como objeto con message', () => {
    const err = new ApiError('API 400', 400, { detail: { message: 'Servidor inválido' } })
    expect(getApiErrorMessage(err)).toBe('Servidor inválido')
  })

  it('resume los errores de validación 422 de FastAPI', () => {
    const err = new ApiError('API 422', 422, {
      detail: [
        { loc: ['body', 'puerto'], msg: 'Input should be a valid integer' },
        { loc: ['body', 'servidor'], msg: 'Field required' },
      ],
    })
    expect(getApiErrorMessage(err)).toBe('puerto: Input should be a valid integer · servidor: Field required')
  })

  it('nunca devuelve un objeto (evita romper React al renderizar el toast)', () => {
    const err = new ApiError('API 500', 500, { detail: { nested: true } })
    const msg = getApiErrorMessage(err)
    expect(typeof msg).toBe('string')
    expect(msg).toBe('API 500')
  })

  it('acepta objetos planos { detail } y errores nativos', () => {
    expect(getApiErrorMessage({ detail: 'Texto plano' })).toBe('Texto plano')
    expect(getApiErrorMessage(new Error('Fallo de red'))).toBe('Fallo de red')
    expect(getApiErrorMessage({ raro: true })).toBe('Intenta de nuevo.')
  })
})

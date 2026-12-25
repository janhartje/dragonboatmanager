/**
 * @jest-environment node
 */
import { triggerProfileRefresh } from '../useUserProfile'

jest.mock('next-auth/react')
jest.mock('@/app/actions/user')

describe('triggerProfileRefresh ohne window (SSR)', () => {
  it('läuft in der Node-Umgebung ohne window', () => {
    expect(typeof window).toBe('undefined')
  })

  it('wirft ohne window keinen Fehler', () => {
    expect(() => triggerProfileRefresh()).not.toThrow()
  })
})

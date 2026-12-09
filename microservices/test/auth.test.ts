import { describe, expect, it } from 'bun:test'
import { authDemoRoutes } from '../src/auth'

describe('Week 7 Auth Demo Routes', () => {
  it('returns 401 UNAUTHENTICATED when cookie is missing', async () => {
    const res = await authDemoRoutes.handle(
      new Request('http://localhost/api/v1/week7/demo/products'),
    )
    const body = await res.json()

    expect(res.status).toBe(401)
    expect(body.error).toBe('UNAUTHENTICATED')
  })

  it('returns 401 UNAUTHENTICATED when session is unknown', async () => {
    const res = await authDemoRoutes.handle(
      new Request('http://localhost/api/v1/week7/demo/products', {
        headers: { Cookie: 'demo_session=unknown' },
      }),
    )
    const body = await res.json()

    expect(res.status).toBe(401)
    expect(body.error).toBe('UNAUTHENTICATED')
  })

  it('returns 200 with resources for buyer session', async () => {
    const res = await authDemoRoutes.handle(
      new Request('http://localhost/api/v1/week7/demo/products', {
        headers: { Cookie: 'demo_session=week7-test-buyer' },
      }),
    )
    const body = await res.json()

    expect(res.status).toBe(200)
    expect(Array.isArray(body.items)).toBe(true)
  })

  it('returns 403 FORBIDDEN for buyer on admin audit without leaking audit data', async () => {
    const res = await authDemoRoutes.handle(
      new Request('http://localhost/api/v1/week7/demo/admin/audit', {
        headers: { Cookie: 'demo_session=week7-test-buyer' },
      }),
    )
    const body = await res.json()

    expect(res.status).toBe(403)
    expect(body.error).toBe('FORBIDDEN')
    expect(body.allowed).toBeUndefined()
  })

  it('returns 200 with allowed: true for admin session on admin audit', async () => {
    const res = await authDemoRoutes.handle(
      new Request('http://localhost/api/v1/week7/demo/admin/audit', {
        headers: { Cookie: 'demo_session=week7-test-admin' },
      }),
    )
    const body = await res.json()

    expect(res.status).toBe(200)
    expect(body).toEqual({ allowed: true })
  })
})
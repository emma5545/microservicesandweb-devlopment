import { Elysia } from 'elysia'

type Role = 'buyer' | 'admin'

interface DemoPrincipal {
  userId: string
  role: Role
}

const DEMO_SESSIONS = new Map<string, DemoPrincipal>([
  ['week7-test-buyer', { userId: 'buyer-01', role: 'buyer' }],
  ['week7-test-admin', { userId: 'admin-01', role: 'admin' }],
])

const DEMO_RESOURCES = [
  { id: 'item-1', name: 'Mechanical Keyboard' },
  { id: 'item-2', name: 'USB-C Hub' },
]

export const authDemoRoutes = new Elysia({ prefix: '/api/v1/week7/demo' })
  .derive(({ cookie, set }) => {
    const rawSessionId = cookie?.demo_session?.value
    const sessionId = typeof rawSessionId === 'string' ? rawSessionId : undefined
    const currentUser = sessionId ? DEMO_SESSIONS.get(sessionId) ?? null : null

    if (cookie?.demo_session) {
      cookie.demo_session.httpOnly = true
      cookie.demo_session.sameSite = 'lax'
      cookie.demo_session.path = '/'
    }

    if (!currentUser) {
      set.status = 401
    }

    return { currentUser }
  })
  .get('/products', ({ currentUser, set }) => {
    if (!currentUser) {
      set.status = 401
      return { error: 'UNAUTHENTICATED', message: 'Authentication required' }
    }

    set.status = 200
    return {
      userId: currentUser.userId,
      items: DEMO_RESOURCES,
    }
  })
  .get('/admin/audit', ({ currentUser, set }) => {
    if (!currentUser) {
      set.status = 401
      return { error: 'UNAUTHENTICATED', message: 'Authentication required' }
    }

    if (currentUser.role !== 'admin') {
      set.status = 403
      return { error: 'FORBIDDEN', message: 'Admin access required' }
    }

    set.status = 200
    return { allowed: true }
  })
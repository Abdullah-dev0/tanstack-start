// ❤️ HEALTH CHECK: /health — "is the app alive, and can it reach the database?"
// Hosting platforms and uptime monitors call this URL.
// 📖 https://tanstack.com/start/latest/docs/framework/react/guide/observability
import { createFileRoute } from '@tanstack/react-router'
import { sql } from 'drizzle-orm'
import { db } from '../db/client.server'

// GET /health → JSON with the app + database status
export const Route = createFileRoute('/health')({
  server: {
    handlers: {
      GET: async () => {
        const database = await checkDatabase()
        const healthy = database.status === 'connected'

        return Response.json(
          {
            status: healthy ? 'healthy' : 'unhealthy',
            timestamp: new Date().toISOString(),
            database,
          },
          {
            status: healthy ? 200 : 503, // 503 = "service unavailable"
            headers: { 'Cache-Control': 'no-store' }, // always fresh
          },
        )
      },
    },
  },
})

// Run a tiny query to see if the database answers
async function checkDatabase() {
  try {
    await db.execute(sql`SELECT 1`)
    return { status: 'connected' }
  } catch (error) {
    // ⚠️ Docs: don't leak details — log them on the server, not in the response
    console.error('[HEALTH] database check failed:', error)
    return { status: 'error' }
  }
}

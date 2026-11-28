// 🙈 Keeps database error details on the server.
// A Drizzle error message contains the SQL and its values, and server function
// error messages are sent to the browser.
// 📖 "Errors are serialized to the client":
//    https://tanstack.com/start/latest/docs/framework/react/guide/server-functions
// ⚠️ My own pattern (the docs show no official one), built on normal middleware:
// 📖 https://tanstack.com/start/latest/docs/framework/react/guide/middleware
import { createMiddleware } from '@tanstack/react-start'
import { DrizzleQueryError } from 'drizzle-orm'

export const hideDbErrors = createMiddleware({ type: 'function' }).server(
  async ({ next }) => {
    try {
      return await next() // runs everything after this, including the handler
    } catch (error) {
      // Other errors ("Unauthorized", validation, notFound...) pass through
      if (!(error instanceof DrizzleQueryError)) throw error

      console.error('Database error:', error) // full details → server logs only
      throw new Error('Something went wrong. Please try again.')
    }
  },
)

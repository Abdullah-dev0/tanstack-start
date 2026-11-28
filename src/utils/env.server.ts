// 🔒 Server-only secrets, CHECKED with Zod.
import { z } from 'zod'

// The rules: what our secrets must look like
const ServerEnv = z.object({
  DATABASE_URL: z.url('DATABASE_URL must be a valid URL'),
  // 🔐 Better Auth — without a secret it silently uses a placeholder in dev!
  BETTER_AUTH_SECRET: z
    .string()
    .min(32, 'BETTER_AUTH_SECRET must be at least 32 characters'),
  BETTER_AUTH_URL: z.url('BETTER_AUTH_URL must be a valid URL'),
})

// Read the secrets (server only). The db and auth files call this when they load,
// so if .env is missing something, it fails early with a clear message.
export function serverEnv() {
  return ServerEnv.parse(process.env)
}

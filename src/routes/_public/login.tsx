// 🔑 /login — the log in form.
import { useState } from 'react'
import {
  Link,
  createFileRoute,
  useNavigate,
  useRouter,
} from '@tanstack/react-router'
import { useQueryClient } from '@tanstack/react-query'
import { input } from '../../components/classNames'
import { authClient } from '../../lib/auth-client'
import { LoginInput } from '../../utils/schemas'

// 🚪 Route settings: tab title and the page component
export const Route = createFileRoute('/_public/login')({
  head: () => ({ meta: [{ title: 'Log in | My Notes' }] }),
  component: LoginPage,
})

// 🖼️ The login form (email + password)
function LoginPage() {
  const router = useRouter()
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    // Instant check in the browser, before asking the server
    const check = LoginInput.safeParse({ email, password })
    if (!check.success) {
      setError(check.error.issues[0].message)
      return
    }

    // 📖 Better Auth: sign in → it checks the password and sets the cookie
    const result = await authClient.signIn.email({ email, password })
    if (result.error) {
      setError(result.error.message ?? 'Something went wrong')
      return
    }
    queryClient.clear() // 🧹 new user → start with an empty Query cache
    await router.invalidate() // the user changed → reload data
    await navigate({ to: '/notes' })
  }

  return (
    <main className="mx-auto max-w-sm px-6 pt-16 sm:pt-24">
      <form
        onSubmit={handleSubmit}
        className="animate-rise space-y-3 rounded-xl border border-(--line) bg-(--card) p-8 shadow-sm"
      >
        <div className="mb-6 text-center">
          <span className="mx-auto flex size-9 items-center justify-center rounded-lg bg-(--accent) text-sm font-bold text-(--accent-ink)">
            N
          </span>
          <h1 className="mt-4 font-serif text-3xl font-medium tracking-tight">
            Log in
          </h1>
          <p className="mt-1 text-sm text-(--muted)">
            Welcome back. Your notes are waiting.
          </p>
        </div>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className={input}
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className={input}
        />

        {error && (
          <p className="rounded-lg bg-(--accent-soft) px-3.5 py-2.5 text-sm text-(--accent)">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full rounded-lg bg-(--accent) px-4 py-2.5 text-sm font-medium text-(--accent-ink) transition hover:opacity-90 active:scale-[0.98]"
        >
          Log in
        </button>

        <p className="pt-2 text-center text-sm text-(--muted)">
          No account?{' '}
          <Link
            to="/register"
            className="font-medium text-(--accent) hover:underline"
          >
            Create one
          </Link>
        </p>
      </form>
    </main>
  )
}

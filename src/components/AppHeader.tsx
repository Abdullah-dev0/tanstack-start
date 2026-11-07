// 🔒 Navbar INSIDE the app (/notes/...): shows who is logged in + Log out.
// Only used by the notes layout, which already loaded the user.
import { useQueryClient } from '@tanstack/react-query'
import { Link, useRouter } from '@tanstack/react-router'
import { authClient } from '../lib/auth-client'
import ThemeToggle from './ThemeToggle'

const navLink =
  'rounded-md px-3 py-1.5 text-sm font-medium text-(--muted) transition hover:bg-(--sunken) hover:text-(--ink) data-[status=active]:text-(--ink) data-[status=active]:bg-(--sunken)'

// The navbar itself — the layout passes in the logged-in user's email
export default function AppHeader({ email }: { email: string }) {
  const router = useRouter()
  const queryClient = useQueryClient()

  async function handleLogout() {
    await authClient.signOut() // 📖 Better Auth: ends the session
    // Re-run beforeLoad → the notes guard sees "no user" and redirects to /login
    // 📖 https://tanstack.com/start/latest/docs/framework/react/guide/authentication
    await router.invalidate()
    queryClient.clear() // 🧹 forget this user's cached notes
  }

  return (
    <header className="sticky top-0 z-50 border-b border-(--line) bg-(--paper)/85 backdrop-blur-md">
      <nav className="mx-auto flex h-14 max-w-5xl items-center gap-2 px-6">
        <Link
          to="/notes"
          className="mr-auto flex items-center gap-2.5 font-serif text-lg font-medium tracking-tight"
        >
          <span className="flex size-6 items-center justify-center rounded-md bg-(--accent) font-sans text-xs font-bold text-(--accent-ink)">
            N
          </span>
          {import.meta.env.VITE_APP_NAME}
        </Link>

        <span className="hidden max-w-48 truncate text-sm text-(--muted) sm:inline">
          {email}
        </span>
        <button type="button" onClick={handleLogout} className={navLink}>
          Log out
        </button>

        <ThemeToggle />
      </nav>
    </header>
  )
}

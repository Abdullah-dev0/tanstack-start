// 🔒 APP AREA layout for every /notes page: login check, app navbar, title bar.
import {
  Link,
  Outlet,
  createFileRoute,
  isRedirect,
  redirect,
} from '@tanstack/react-router'
import AppHeader from '../../components/AppHeader'
import { getSession } from '../../lib/auth.functions'

// 🚪 Route settings: no-cache header + login guard
export const Route = createFileRoute('/notes')({
  // 🔒 PRIVATE pages (logged-in data) → nobody may keep a copy
  // 📖 https://tanstack.com/start/latest/docs/framework/react/guide/authentication
  headers: () => ({ 'Cache-Control': 'private, no-store' }),

  // 👤 WHO IS LOGGED IN? Checked HERE, only for the app pages (public pages skip it).
  //    Runs on every /notes navigation; child pages read it with Route.useRouteContext().
  //    Docs pattern "Handling Auth Check Failures": if the check itself throws
  //    (database down, network...), send to /login instead of crashing.
  //    (This is for a nice UX. The real security is authMiddleware.)
  // 📖 https://tanstack.com/router/latest/docs/framework/react/guide/authenticated-routes
  beforeLoad: async () => {
    try {
      const session = await getSession()
      if (!session) throw redirect({ to: '/login' })
      return { user: session.user }
    } catch (error) {
      if (isRedirect(error)) throw error // redirects are on purpose, not errors
      console.error('Session check failed:', error) // real error → logs
      throw redirect({ to: '/login' })
    }
  },
  component: NotesLayout,
})

// 🖼️ App navbar (email, log out) + title bar (new note) + the child page in <Outlet />
function NotesLayout() {
  // 🎯 Read ONLY the email, not the whole context.
  //    beforeLoad runs on every /notes navigation and makes a NEW context object,
  //    so reading the whole context re-renders this layout every time.
  //    A string is compared by value (===), so the same email = no re-render.
  //    (Selecting the whole `user` with structuralSharing: true would not work:
  //    it has Dates (createdAt), and TypeScript blocks that.)
  // 📖 https://tanstack.com/router/latest/docs/framework/react/guide/render-optimizations
  // 📖 https://tanstack.com/router/latest/docs/framework/react/api/router/useRouteContextHook
  const email = Route.useRouteContext({ select: (ctx) => ctx.user.email })

  return (
    <>
      <AppHeader email={email} />
      <main className="mx-auto max-w-5xl px-6 pt-12 sm:pt-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-(--line) pb-6">
          <h1 className="font-serif text-4xl font-medium tracking-tight">
            My Notes
          </h1>
          <Link
            to="/notes/new"
            className="inline-flex items-center gap-1.5 rounded-lg bg-(--accent) px-4 py-2 text-sm font-medium text-(--accent-ink) shadow-sm transition hover:opacity-90 active:scale-95"
          >
            <span className="text-base leading-none">+</span> New note
          </Link>
        </div>

        <Outlet />
      </main>
    </>
  )
}

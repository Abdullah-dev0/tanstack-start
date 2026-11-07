// 🌍 PUBLIC AREA layout: wraps /, /about, /streaming-demo, /login, /register.
// "_public" = PATHLESS layout → it adds a navbar, but NOT a "/_public" part to the URL.
// No "who is logged in?" check here → these pages are the same for everyone
// (so they can be cached / prerendered).
// 📖 https://tanstack.com/router/latest/docs/framework/react/routing/routing-concepts
import { Outlet, createFileRoute } from '@tanstack/react-router'
import PublicHeader from '../../components/PublicHeader'

// 🚪 Route settings: just the layout component
export const Route = createFileRoute('/_public')({
  component: PublicLayout,
})

// 🖼️ Marketing navbar on top + the page below
function PublicLayout() {
  return (
    <>
      <PublicHeader />
      <Outlet />
    </>
  )
}

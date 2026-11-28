// 🏷️ The "N + app name" logo link in both navbars.
import { Link } from '@tanstack/react-router'

export default function Brand({ to }: { to: '/' | '/notes' }) {
  return (
    <Link
      to={to}
      className="mr-auto flex items-center gap-2.5 font-serif text-lg font-medium tracking-tight"
    >
      <span className="flex size-6 items-center justify-center rounded-md bg-(--accent) font-sans text-xs font-bold text-(--accent-ink)">
        N
      </span>
      {/* 🌍 PUBLIC env var (VITE_ prefix) — safe to show in the browser */}
      {import.meta.env.VITE_APP_NAME}
    </Link>
  )
}

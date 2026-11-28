// 🎨 Long Tailwind class lists used in more than one place.

// A navbar link (Link sets data-status="active" on the current route)
export const navLink =
  'rounded-md px-3 py-1.5 text-sm font-medium text-(--muted) transition hover:bg-(--sunken) hover:text-(--ink) data-[status=active]:text-(--ink) data-[status=active]:bg-(--sunken)'

// A text input in the login and register forms
export const input =
  'w-full rounded-lg border border-(--line) bg-(--paper) px-3.5 py-2.5 text-sm outline-none transition placeholder:text-(--faint) focus:border-(--accent) focus:ring-4 focus:ring-(--accent-soft)'

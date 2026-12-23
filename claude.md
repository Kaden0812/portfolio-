# Project UI Guidance

For all future UI work, follow the canonical palette and color roles in [spec.md](./spec.md). The palette is already defined as Tailwind theme tokens in `src/styles/tailwind.css`.

- Prefer existing utilities such as `bg-dark`, `bg-dark-8`, `border-border`, `text-white`, `text-dark-3`, and `text-purple`.
- Keep the page background near-black (`#0B0F19`), use `border` (`#27272A`) for subtle borders, and preserve `purple` (`#8B5CF6`) as the primary accent.
- Use the existing purple and pink shades for states and accents; preserve purple as the primary brand color.
- Reuse existing gradient utilities from `src/styles/tailwind.css` instead of adding one-off gradients.
- Avoid introducing new raw hex values in components. If a new shade is necessary, add a named theme token and document its role in `spec.md`.
- Maintain readable contrast between text and surfaces.

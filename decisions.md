# Decision Log

## 2026-12-18 — Keep the existing dark-purple palette as canonical

- **Context:** The site already defines a dark, purple-led palette in `src/styles/tailwind.css`.
- **Decision:** Use those existing theme tokens for future site UI work and document their roles in [spec.md](./spec.md).
- **Rationale:** This preserves visual consistency and avoids duplicating or drifting from the palette already used by the site.
- **Implementation guidance:** Prefer the existing Tailwind color and gradient utilities; add a named token only when a genuinely new color role is needed.

## 2026-12-18 — Adopt the near-black and vibrant purple palette

- **Context:** The site palette was clarified with a near-black background, subtle borders, and a vibrant purple accent.
- **Decision:** Set `dark` to `#0B0F19`, add the `border` token as `#27272A`, and set `purple` to `#8B5CF6`.
- **Rationale:** These colors keep the interface clean and dark while making the primary accent and surface boundaries clear.
- **Implementation guidance:** Apply the palette through Tailwind theme tokens; use the `border-border` utility for subtle outlines.

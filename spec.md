# Visual Design Specification

## Color palette

The dark-purple theme in `src/styles/tailwind.css` is the canonical site palette.

| Role | Token | Color |
| --- | --- | --- |
| Page background | `dark` | `#0b0f19` |
| Elevated border | `border` | `#27272a` |
| Raised surface | `dark-8` | `#100d20` |
| Surface | `dark-7` | `#0f0c1f` |
| Deep accent surface | `dark-6` | `#191625` |
| Supporting slate | `dark-2` | `#495270` |
| Muted text | `dark-3` | `#918ea0` |
| Secondary text | `dark-4` | `#8d93a5` |
| Light neutral | `dark-5` | `#bbbec9` |
| Primary text | `white` | `#ffffff` |
| Primary brand | `purple` | `#8b5cf6` |
| Deep purple | `purple-dark` | `#6d28d9` |
| Deep purple 2 | `purple-dark-2` | `#5b21b6` |
| Light purple | `purple-light` | `#a78bfa` |
| Light purple 2 | `purple-light-2` | `#c4b5fd` |
| Light purple 3 | `purple-light-3` | `#ddd6fe` |
| Light purple 4 | `purple-light-4` | `#ede9fe` |
| Light purple 5 | `purple-light-5` | `#f5f3ff` |
| Pink accent | `pink` | `#d345f8` |
| Deep pink | `pink-dark` | `#c814f6` |
| Light pink | `pink-light` | `#df76fa` |
| Light pink 2 | `pink-light-2` | `#eaa7fc` |
| Light pink 3 | `pink-light-3` | `#f6d8fe` |
| Light pink 4 | `pink-light-4` | `#fcf1fe` |

## Usage

- Keep the overall interface dark, with `dark` as the page background and the `dark-6` through `dark-8` tokens for layered surfaces.
- Use `border` for subtle outlines and elevated surface edges.
- Use `white` for high-emphasis text and the `dark-3` / `dark-4` neutrals for supporting copy.
- Use `purple` as the primary interactive and brand color. Use its dark and light shades for states and emphasis.
- Use pink as a secondary accent, not as a replacement for the primary purple.
- Prefer existing Tailwind color utilities and gradient utilities over raw color values in components.

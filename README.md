# jirigrill.com

Personal website, writing, and CV for Jiří Grill, built with [Astro](https://astro.build/), [Tailwind CSS](https://tailwindcss.com/), and MDX.

## Structure

- **About (`/`)** — Short bio from `content/about.md` and `content/outside-work.md`.
- **Writing (`/writing`, `/writing/[slug]`)** — Engineering notes and case studies from `content/blog/` (`/blog` redirects to `/writing`).
- **CV (`/cv`)** — Full professional profile, core stack, work experience from `content/experience/`, education, and downloadable 1-page PDF (`/jiri-grill-cv.pdf`).
- **LLM-readable profile (`/llms.txt`)** — Plain-text summary generated from the same content collections.

All pages share a unified two-column layout (`src/layouts/Base.astro` + `src/components/layout/Sidebar.astro`), system-synced light/dark theme (`Catppuccin` palette), `Inter` + `PT Serif` typography, and contact icon links in the footer (`src/components/layout/Footer.astro`).

## Commands

Requires Node.js (see `.nvmrc`) and `pnpm`.

| Command | Action |
| --- | --- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Start local dev server |
| `pnpm build` | Build static site to `dist/` |
| `pnpm preview` | Preview the production build locally |
| `pnpm pdf` | Generate 1-page A4 CV PDF (`public/jiri-grill-cv.pdf`) from `dist/cv/index.html` (run after `pnpm build`) |
| `pnpm og` | Regenerate the Open Graph social card (`public/social-card.png`) |
| `pnpm check` | Run `astro check` and `biome check` |
| `pnpm lint` | Auto-fix Biome lint/format issues |
| `pnpm format` | Format files with Prettier |

## Adding Content

- **New article:** Add a `.md` or `.mdx` file in `content/blog/` with `title`, `description`, `pubDate`, and optional `tags` / `draft` frontmatter.
- **CV updates:** Edit `content/about.md`, `content/outside-work.md`, or `content/experience/*.md`, then run `pnpm build && pnpm pdf` to update the downloadable PDF.

## License

MIT — see [LICENSE](./LICENSE).

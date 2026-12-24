# Stephen Yang’s personal site

A statically exported Next.js site with home, portfolio, and course-note pages.

## Development

```sh
pnpm install
pnpm dev
```

Open [localhost:3000](http://localhost:3000).

## Checks and build

```sh
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

The static site is exported to `build/`. Next.js intermediate files are stored in `.next/`.

## Style

Understated classic: white, dark ink, Georgia serif text, quiet system-sans navigation,
and restrained blue links. Shared layout and colors live in `app/globals.css`.
Dark mode follows the system preference unless changed with the header button.
Fonts use local system stacks, with no external font requests.

## Content

- Home: `app/page.tsx`
- Portfolio: `app/portfolio/page.tsx`
- Notes: `app/notes/page.tsx`, automatically grouped from PDFs in `public/docs/notes/`
- Documents: `public/docs/` (existing download URLs are preserved)

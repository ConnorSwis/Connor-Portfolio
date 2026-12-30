# Connor Swislow portfolio

Personal site styled as a late-90s desktop. React, TypeScript and Vite, deployed to Cloudflare Workers.

## Commands

```sh
bun install
bun run dev      # local dev server
bun run build    # type check and build
bun run lint
bun run preview  # build and serve with wrangler
bun run deploy   # build and deploy to Cloudflare
```

## Where content lives

- `src/server/portfolioData.ts`: projects, timeline, education and seed guestbook entries
- `src/pages/HomePage.tsx`: intro, enterprise IT areas and contact links
- `public/demos/`: demo videos (mp4) and their posters (webp)

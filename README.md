# Svelte + Vite starter

A minimal, good-looking [Svelte](https://svelte.dev) + [Vite](https://vitejs.dev)
starter for [ngris](https://ngris.com). Plain Svelte (not SvelteKit), so it builds
to a static `dist/` folder that ngris auto-detects and publishes — no config needed.

It ships with a clean, on-brand landing page and a tiny interactive component, so
you start from something real instead of a blank screen.

## Deploy to ngris

[![Deploy to ngris](https://ngris.com/deploy-badge.svg)](https://dashboard.ngris.com/deploy?repo=https%3A%2F%2Fgithub.com%2Fngris-edge%2Fstarter-vite-svelte)

One click: ngris clones this repo, runs `npm install && npm run build`, detects
Vite, and serves the generated `dist/` on the edge. Every push redeploys.

## Local development

```bash
npm install     # install dependencies
npm run dev     # start the dev server at http://localhost:5173
npm run build   # production build → dist/
npm run preview # preview the production build locally
```

Requires Node 18+.

## Where to edit

| Path              | What it is                          |
| ----------------- | ----------------------------------- |
| `src/App.svelte`  | The landing page you see            |
| `src/lib/`        | Your Svelte components              |
| `src/app.css`     | Global styles & theme tokens        |
| `index.html`      | Page shell & metadata               |
| `vite.config.js`  | Vite / build config (outputs `dist/`) |

Start by editing `src/App.svelte` — change the copy, then drop new components in
`src/lib/` and import them.

## How the build is detected

ngris reads `package.json`: it finds `vite` + `@sveltejs/vite-plugin-svelte`, sees
the `build` script (`vite build`), and publishes the resulting `dist/` directory.
Keep the `build` script producing `dist/` and it just works.

## License

[MIT](./LICENSE)

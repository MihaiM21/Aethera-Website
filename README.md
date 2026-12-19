# Aethera Website

The presentation website of [Aethera Forge](https://github.com/MihaiM21/Aethera-Forge), an open-source, self-hosted deployment platform for your own servers.

It covers the landing page, features, pricing, documentation overview, blog, security, privacy and terms. It is a fully static site: no backend, no database and no environment variables.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, static export) and React 19
- TypeScript
- [Tailwind CSS v4](https://tailwindcss.com), with design tokens ported from Aethera Forge
- [Framer Motion](https://motion.dev) for animations, [Lucide](https://lucide.dev) icons, Geist fonts
- nginx for serving the export

## Getting started

You need Node.js 24 and pnpm (the version is pinned in `package.json`; `corepack enable` picks it up).

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

| Command | What it does |
|---|---|
| `pnpm dev` | Development server with hot reload |
| `pnpm build` | Static export into `out/` |
| `pnpm typecheck` | TypeScript check, without emitting files |

The site is exported as static files (`output: "export"`), so serve `out/` with a web server. `next start` does not apply.

## Docker

The [Dockerfile](Dockerfile) builds the export and serves it with nginx on port 80.

```bash
docker build -t aethera-website .
docker run --rm -p 8080:80 aethera-website
```

Open http://localhost:8080. The health endpoint is `/healthz`.

## Deploy on Aethera Forge

1. In **Applications > New**, pick the Git repository and its branch.
2. Choose the **Dockerfile** build method (Dockerfile path: `Dockerfile`).
3. No environment variables are needed.
4. Pick a server, set the container port to `80` and the health check path to `/healthz`.
5. Add a domain, or keep the automatic one, then deploy.

To redeploy on every push, set up the webhook from the application's settings. This requires the server to be reachable from your Git host; on a private network, deploy manually.

Use the Dockerfile method rather than **Static site**: the export writes `/about` as `about.html`, and [nginx.conf](nginx.conf) resolves those clean URLs.

## Project structure

```
src/
  app/            routes (App Router), one folder per page
  components/
    aethera/      brand building blocks (logo, terminal card, code block, ...)
    animations/   motion helpers
    home/         landing page sections
    layout/       navbar and footer
    theme/        dark and light theme
  lib/            blog content and utilities
public/           logos and product screenshots
```

Blog posts live in [src/lib/blog-data.ts](src/lib/blog-data.ts).

## Keeping content accurate

Product claims, versions and screenshots should match the latest [Aethera Forge release](https://github.com/MihaiM21/Aethera-Forge/releases). Check them when Forge ships a new version.

Screenshots must come from test data only. This repository is public: never commit real hostnames, IP addresses, tokens or `.env` files.

## License

Apache-2.0, see [`LICENSE`](LICENSE). The Aethera name and logo (in [`public/`](public)) identify the project; please do not use them to suggest your fork is the official one.

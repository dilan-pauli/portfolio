# Dilan Pauli

Long-form writing on my GitHub projects and my career in software engineering, at
[dilanpauli.com](https://dilanpauli.com).

Built with [EmDash](https://github.com/emdash-cms/emdash) on Astro's Node adapter. Self-hosted on
`heph` (see `hosts/heph/modules/blog.nix` in `server-nixos`) behind Traefik and Cloudflare.

## Writing

Posts are written in the admin at `https://dilanpauli.com/_emdash/admin`. Content lives in the
site's SQLite database, not in this repository. `seed/seed.json` defines the schema (posts, pages,
categories, tags, menu, widgets) and the initial About page. It is applied once, when setup runs
against an empty database.

Categories: **Projects** (write-ups of GitHub repos) and **Career**.

SQLite is deliberate: EmDash's full-text search needs SQLite FTS5 and is not available on
PostgreSQL.

## Local development

```bash
pnpm install
pnpm dev
```

Open http://localhost:4321/_emdash/admin and finish the setup wizard, or skip it with
http://localhost:4321/_emdash/api/setup/dev-bypass?redirect=/_emdash/admin.
The local database and uploads are in `data/` and never sync with production.

To check layouts against sample posts (long and short, with and without images), run
`node scripts/seed-dev.mjs` with the dev server running. The posts are placeholders and
only go into the local database.

## Container image

`.github/workflows/image.yml` typechecks every PR and, on `main`, pushes
`ghcr.io/dilan-pauli/portfolio:latest` and `:sha-<commit>`. The container listens on `PORT`
(default `4321`) and keeps everything it writes in `/app/data`, which must be a persistent volume
writable by uid 1000. Set `EMDASH_SITE_URL=https://dilanpauli.com` at runtime.

```bash
docker build -t dilan-blog .
docker run --init -p 4321:4321 -v "$PWD/data:/app/data" -e EMDASH_SITE_URL=http://localhost:4321 dilan-blog
```

Deploying a new version means bumping the image digest in `server-nixos`.

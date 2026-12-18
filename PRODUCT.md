# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Homelab and self-hosting practitioners** who run their own servers (NixOS, Traefik, Cloudflare, containers) and read write-ups to borrow working setups and avoid known traps.
- **Fellow software engineers** reading the technical story behind a repo: what was built, the trade-offs, what broke and what would change.
- **Hiring managers, recruiters and prospective clients** judging Dilan's experience and judgement as a technical lead, usually arriving from LinkedIn or GitHub and reading one or two posts plus the About page.

## Product Purpose

A personal publication for long-form posts about Dilan Pauli's work in his GitHub repositories and lessons from his career as a software engineer and team lead. It replaces a static portfolio with a place where the work is explained, not just listed.

Success a year out: a body of writing that establishes credibility as a lead who makes sound engineering decisions, and posts that other engineers share, discuss and reference.

## Positioning

Written by a practising Professional Engineer (P.Eng.) who has led teams on industrial and enterprise software (building-control touchscreen systems, computer-vision rail automation, an OAuth 2.0 identity platform) and who self-hosts his own infrastructure. Posts come from real systems he built and runs, including the declarative NixOS homelab this site is served from, not from tutorials or hypotheticals.

## Operating Context

- Readers arrive from GitHub repos, LinkedIn, search and shared links (inferred, not measured).
- Posts are written and published by Dilan alone in the EmDash admin (`/_emdash/admin`); there is no editorial team or schedule.
- Two kinds of post: **Projects** (write-ups of GitHub repos) and **Career** (roles, leadership, lessons).

## Capabilities and Constraints

- EmDash CMS on Astro (Node adapter), server-rendered. Content lives in SQLite, not the repo; the seed (`seed/seed.json`) applies only to an empty database.
- Features: posts, static pages (About), categories (Projects, Career), tags, full-text search, RSS, SEO metadata, light/dark mode.
- Comments are off.
- Self-hosted as a container on Dilan's home server `heph` behind Traefik and Cloudflare; primary domain `dilanpauli.com`, with `purederivation.dev` redirecting to it. The site is public worldwide.
- Design changes ship as code through a PR, a new container image and a digest bump in `server-nixos`; content changes do not need a deploy.
- Undecided: posting cadence; whether comments or a newsletter will be added later.

## Brand Commitments

- Name: **Dilan Pauli**. Professional Engineering designation (P.Eng.), Computer Engineering degree from the University of Saskatchewan, from Humboldt, Saskatchewan.
- Voice varies by post type: plain, practical engineer-to-engineer for project write-ups (what I did, why, what I'd change, no hype); personal and reflective first person for career posts.
- Logo asset: `public/assets/Dilan-Logo.png`.

## Evidence on Hand

- About page copy (background, education, skills, selected work) in `seed/seed.json`.
- Roles with short descriptions: centralized identity system (lead; React, OAuth, C#), Rayhawk (senior developer; Python, ML, CV, AWS), IPFusion at Delco Automation (lead; C#, XAML, WCF, UI).
- Certifications: Microsoft MCSD: App Builder, MCSA: Web Developer.
- Images: `public/assets/portrait.jpg`, `public/assets/rayhawk-logo.png`, `public/assets/ipfusion-logo.jpeg`, `public/assets/identity.webp`.
- Profiles: GitHub `dilan-pauli`, LinkedIn `dilan-pauli`.
- No posts published yet. No testimonials, metrics, readership numbers, press or employer endorsements exist; do not invent them.

## Product Principles

1. **The writing is the product.** Every surface serves reading long posts comfortably; chrome never competes with the text.
2. **Show the real system.** Prefer real code, configs, diagrams and decisions from Dilan's repos over generic illustration or claims.
3. **Credibility through specifics.** Trust comes from concrete trade-offs and honest post-mortems, not self-promotion.
4. **Two readers, one site.** A hiring manager skimming and an engineer reading every line should both find what they came for without separate experiences.
5. **Owned and durable.** Self-hosted on Dilan's own infrastructure with no platform lock-in; posts should age well and stay linkable.

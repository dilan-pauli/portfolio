import { mkdirSync } from "node:fs";
import node from "@astrojs/node";
import react from "@astrojs/react";
import { defineConfig, fontProviders, sessionDrivers } from "astro/config";
import emdash, { local } from "emdash/astro";
import { sqlite } from "emdash/db";
import { Features } from "lightningcss";
import atproto from "@emdash-cms/plugin-atproto";
import { DATA_DIR, DATABASE_FILE } from "./data-paths.mjs";

// SQLite does not create missing parent directories.
mkdirSync(DATA_DIR, { recursive: true });

export default defineConfig({
	site: "https://dilanpauli.com",
	output: "server",
	adapter: node({
		mode: "standalone",
	}),
	// The adapter's default store is under node_modules, which is read-only in
	// the image and would be lost on every redeploy.
	// URLs from the previous static portfolio.
	redirects: {
		"/about": "/pages/about",
		"/work": "/posts",
		"/work/identity": "/pages/about",
		"/work/ipfusion": "/pages/about",
		"/work/rayhawk": "/pages/about",
	},
	session: {
		driver: sessionDrivers.fsLite({ base: `${DATA_DIR}/sessions` }),
	},
	security: {
		allowedDomains: [
			{ hostname: "dilanpauli.com", protocol: "https" },
		],
	},
	image: {
		layout: "constrained",
		responsiveStyles: true,
	},
	vite: {
		css: {
			// Keep light-dark() native so the footer theme switcher works in
			// production. For older browsers, Lightning CSS otherwise rewrites
			// it into variables that follow only prefers-color-scheme, which the
			// :root.light / :root.dark color-scheme rules in Base.astro can't
			// reach. Browsers without light-dark() get the light fallback in
			// tokens.css.
			lightningcss: { exclude: Features.LightDark },
		},
	},
	integrations: [
		react(),
		emdash({
			database: sqlite({ url: `file:${DATABASE_FILE}` }),
			storage: local({
				directory: `${DATA_DIR}/uploads`,
				baseUrl: "/_emdash/api/media/file",
			}),
			plugins: [atproto],
		}),
	],
	fonts: [
		{
			provider: fontProviders.google(),
			name: "Inter",
			cssVariable: "--font-body",
			weights: [400, 500, 600],
			fallbacks: ["sans-serif"],
		},
		{
			provider: fontProviders.google(),
			name: "JetBrains Mono",
			cssVariable: "--font-mono",
			weights: [400, 500],
			fallbacks: ["monospace"],
		},
	],
	devToolbar: { enabled: false },
});

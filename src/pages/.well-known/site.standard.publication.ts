import { DatabaseSync } from "node:sqlite";
import type { APIRoute } from "astro";
import { DATABASE_FILE } from "../../../data-paths.mjs";

// standard.site verifies a publication by fetching its AT-URI from this path.
// The atproto plugin stores the URI but only exposes it on an admin-only
// route, and EmDash has no public options reader, so read the row directly.
const OPTION_NAME = "plugin:atproto:state:publicationUri";
const CACHE_MS = 5 * 60 * 1000;

let cached: { uri: string; expires: number } | undefined;

function readPublicationUri(): string | null {
	if (cached && cached.expires > Date.now()) return cached.uri;
	let db: DatabaseSync | undefined;
	try {
		db = new DatabaseSync(DATABASE_FILE, { readOnly: true });
		const row = db.prepare("SELECT value FROM options WHERE name = ?").get(OPTION_NAME);
		if (!row) return null;
		const value: unknown = JSON.parse(String(row.value));
		if (typeof value !== "string" || !value.startsWith("at://")) {
			console.error(`[site.standard] ${OPTION_NAME} is not an AT-URI:`, value);
			return null;
		}
		cached = { uri: value, expires: Date.now() + CACHE_MS };
		return value;
	} catch (error) {
		console.error("[site.standard] could not read the publication URI:", error);
		return null;
	} finally {
		db?.close();
	}
}

export const GET: APIRoute = () => {
	const uri = readPublicationUri();
	if (!uri) return new Response("Not found", { status: 404 });
	return new Response(uri, {
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
			"Cache-Control": "public, max-age=300",
		},
	});
};

import { DatabaseSync } from "node:sqlite";
import type { APIRoute } from "astro";
import { DATABASE_FILE } from "../../../data-paths.mjs";

// standard.site verifies a publication by fetching its AT-URI from this path.
// The atproto plugin stores the URI but only exposes it on an admin-only
// route, and EmDash has no public options reader, so read the row directly.
const OPTION_NAME = "plugin:atproto:state:publicationUri";

function readPublicationUri(): string | null {
	let db: DatabaseSync | undefined;
	try {
		db = new DatabaseSync(DATABASE_FILE, { readOnly: true });
		const row = db.prepare("SELECT value FROM options WHERE name = ?").get(OPTION_NAME);
		const value = row ? JSON.parse(String(row.value)) : null;
		return typeof value === "string" && value.startsWith("at://") ? value : null;
	} catch {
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

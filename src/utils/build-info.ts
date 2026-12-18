import { execFileSync } from "node:child_process";

const REPOSITORY_URL = "https://github.com/dilan-pauli/portfolio";

function localHead(): string | undefined {
	try {
		return execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
	} catch {
		return undefined;
	}
}

/**
 * The commit this server was built from: GIT_SHA from the image build, or the
 * checkout's HEAD under `pnpm dev`. Null when neither is available.
 */
export function getRevision(): { short: string; url: string } | null {
	const sha = process.env.GIT_SHA?.trim() || (import.meta.env.DEV ? localHead() : undefined);
	if (!sha) return null;
	return { short: sha.slice(0, 7), url: `${REPOSITORY_URL}/commit/${sha}` };
}

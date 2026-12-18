// Seeds a local database with sample posts for checking layouts: a mix of
// lengths, categories, tags, and posts with and without featured images.
// The posts are placeholder writing, never production content.
//
// Usage: node scripts/seed-dev.mjs [database path]   (default: data/emdash.db)

import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const database = resolve(root, process.argv[2] ?? "data/emdash.db");
const outDir = resolve(root, "data/dev-seed");
const images = ["identity.webp", "rayhawk-logo.png", "ipfusion-logo.jpeg", "portrait.jpg"];

mkdirSync(outDir, { recursive: true });
for (const image of images) {
	copyFileSync(resolve(import.meta.dirname, "fixtures", image), resolve(outDir, image));
}

let keyCounter = 0;
const key = () => `d${keyCounter++}`;

const block = (text, style = "normal", listItem) => ({
	_type: "block",
	_key: key(),
	style,
	markDefs: [],
	children: [{ _type: "span", _key: key(), text, marks: [] }],
	...(listItem ? { listItem, level: 1 } : {}),
});

const code = (language, text) => ({ _type: "code", _key: key(), language, code: text });

const paragraph =
	"The constraint that shaped everything else was that the system had to keep working when the network did not. Every decision after that, from where state lived to how operators recovered from a bad deploy, came back to that single requirement, and the places where we ignored it are the places that cost us the most time later.";

const longBody = () => [
	block(paragraph),
	block(
		"This write-up covers what we built, the trade-offs we made under deadline pressure, and what I would do differently with what I know now.",
	),
	block("The starting point", "h2"),
	block(paragraph),
	block(paragraph),
	block("What we measured", "h3"),
	block("Latency at the edge, not in the data centre.", "normal", "bullet"),
	block("Time for a new operator to recover a failed node.", "normal", "bullet"),
	block("How often a change needed a second deploy to fix the first.", "normal", "bullet"),
	code(
		"csharp",
		"public sealed class RetryPolicy\n{\n    public TimeSpan Delay(int attempt) =>\n        TimeSpan.FromMilliseconds(Math.Min(30_000, 250 * Math.Pow(2, attempt)));\n}",
	),
	block("What I would change", "h2"),
	block(paragraph),
	block("Boring, well-understood parts beat clever ones every time the pager goes off.", "blockquote"),
	block(paragraph),
];

const shortBody = () => [block(paragraph), block(paragraph)];

const image = (file, alt) => ({ $media: { file, alt, filename: file } });

const posts = [
	{
		slug: "dev-identity-platform",
		title: "Unifying a portfolio of web apps under one OAuth 2.0 identity system",
		excerpt: "Moving a dozen apps with their own logins onto one identity and entitlement service without a big-bang cutover.",
		image: image("identity.webp", "OAuth logo"),
		category: "projects",
		tags: ["oauth", "react", "csharp", "leadership"],
		body: longBody(),
	},
	{
		slug: "dev-homelab-blog",
		title: "How this blog is served from a NixOS homelab behind Cloudflare",
		excerpt: "A container built by GitHub Actions, pinned by digest in a flake, and deployed by a runner on the same box.",
		category: "projects",
		tags: [],
		body: longBody(),
	},
	{
		slug: "dev-rail-car-vision",
		title: "Opening rail car lids on moving trains with computer vision",
		excerpt: "Detecting lid positions from a gantry camera fast enough to act before the car leaves the frame.",
		image: image("rayhawk-logo.png", "Rayhawk logo"),
		category: "projects",
		tags: ["python", "machine-learning", "computer-vision", "aws"],
		body: longBody(),
	},
	{
		slug: "dev-ipfusion-touchscreens",
		title: "What leading the IPFusion team taught me about touchscreens in prisons",
		excerpt: "Designing control software where a mis-tap opens the wrong door.",
		image: image("ipfusion-logo.jpeg", "IPFusion logo"),
		category: "career",
		tags: ["csharp", "dotnet", "leadership"],
		body: shortBody(),
	},
	{
		slug: "dev-code-review-as-lead",
		title: "Code review as a team lead",
		excerpt: "Reviews are where a team learns what you actually care about.",
		category: "career",
		tags: ["leadership"],
		body: shortBody(),
	},
	{
		slug: "dev-pipeline-rewrite",
		title:
			"Why the second rewrite of our deployment pipeline took longer than the first, and why it was still the right call for the team",
		excerpt:
			"A long excerpt to stress card layouts: the first rewrite optimised for speed of delivery, the second for the people who would maintain it after we left, and those turned out to be very different goals with very different timelines.",
		category: "projects",
		tags: ["typescript"],
		body: longBody(),
	},
	{
		slug: "dev-humboldt-to-peng",
		title: "From Humboldt to P.Eng.",
		excerpt: "A Linux box on a bedroom wall, one online computer science course, and a computer engineering degree.",
		image: image("portrait.jpg", "Portrait of Dilan Pauli"),
		category: "career",
		tags: [],
		body: shortBody(),
	},
	{
		slug: "dev-postmortem",
		title: "Postmortem",
		category: "career",
		tags: [],
		body: shortBody(),
	},
];

const seed = JSON.parse(readFileSync(resolve(root, "seed/seed.json"), "utf8"));
seed.content = {
	pages: seed.content.pages,
	posts: posts.map((post) => ({
		id: post.slug,
		slug: post.slug,
		status: "published",
		data: {
			title: post.title,
			...(post.excerpt ? { excerpt: post.excerpt } : {}),
			...(post.image ? { featured_image: post.image } : {}),
			content: post.body,
		},
		bylines: [{ byline: "byline-dilan" }],
		taxonomies: { category: [post.category], tag: post.tags },
	})),
};

const seedPath = resolve(outDir, "seed.json");
writeFileSync(seedPath, JSON.stringify(seed, null, "\t"));

execFileSync(
	resolve(root, "node_modules/.bin/emdash"),
	["seed", seedPath, "--database", database, "--uploads-dir", resolve(root, "data/uploads")],
	{ stdio: "inherit", cwd: root },
);

#!/usr/bin/env bash
# Resize an image, upload it to dilanpauli.com, and set it as a post's featured image without publishing.
set -euo pipefail

if [ $# -ne 3 ]; then
  echo "usage: $0 <post-slug> <image.jpg> <alt text>" >&2
  exit 2
fi

slug="$1"
src="$2"
alt="$3"
site="${EMDASH_URL:-https://dilanpauli.com}"

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
out="$work/$slug.jpg"
magick "$src" -resize 1920x -strip -quality 82 "$out"
read -r width height < <(magick identify -format '%w %h\n' "$out")

media=$(npx emdash media upload -u "$site" --json --alt "$alt" "$out" 2>/dev/null)
read -r media_id storage_key < <(python3 -I -c '
import json, sys
d = json.load(sys.stdin)
d = d.get("item", d)
print(d["id"], d["storageKey"])
' <<<"$media")

read -r rev before < <(npx emdash content get posts "$slug" -u "$site" --json 2>/dev/null \
  | python3 -I -c 'import json, sys; d = json.load(sys.stdin); print(d["_rev"], d.get("item", d)["status"])')

data=$(python3 -I -c '
import json, sys
mid, key, alt, w, h = sys.argv[1:]
print(json.dumps({"featured_image": {
    "id": mid,
    "src": "/_emdash/api/media/file/" + key,
    "alt": alt,
    "width": int(w),
    "height": int(h),
    "mimeType": "image/jpeg",
    "filename": key,
}}))
' "$media_id" "$storage_key" "$alt" "$width" "$height")

# --draft matters: without it the CLI publishes the post.
npx emdash content update posts "$slug" -u "$site" --rev "$rev" --draft --data "$data" --json 2>/dev/null \
  | python3 -I -c '
import json, sys
d = json.load(sys.stdin)
d = d.get("item", d)
print(d["slug"], "status=" + d["status"], "image=" + d["data"]["featured_image"]["id"])
if d["status"] != sys.argv[1]:
    sys.exit("status changed from " + sys.argv[1])
' "$before"

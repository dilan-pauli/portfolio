---
name: featured-image
description: Generate a featured image for a dilanpauli.com blog post in the site's house style (fine-line ink drawing on off-white paper, no text) with fal, then upload it and attach it to the post as a draft. Use when a post needs a featured or header image, or an existing one should be replaced.
---

# Featured images

Every post's featured image is a single-object ink drawing that stands for the post's idea. The set is consistent because the style text, model and settings below never change. Only the per-post subject prompt changes.

## 1. Write the subject prompt

Read the post, pick its one central idea, and describe a single physical metaphor for it in one or two sentences. Draw objects, not concepts or screens.

- Good: "A rope stretched across the frame with a safety net hung beneath it, and a locked strongbox on a distant shelf." (backups)
- Good: "A hand straightening one domino while another further down the row starts to fall." (a fix that caused the next bug)
- Avoid: logos (NixOS, Claude, Proton), text or UI, people's faces, real places or recognisable homes, anything that hints at an IP, a location or a family member.

## 2. Generate with fal

Use the fal MCP: `submit_jobs` (or `run_model`) on `google/nano-banana-3` with exactly these settings:

```json
{
  "aspect_ratio": "16:9",
  "resolution": "2K",
  "output_format": "jpeg",
  "system_prompt": "Editorial header illustration for a technical blog. Style: minimal fine-line ink drawing, near-black ink on a warm off-white paper background, generous negative space, subtle crosshatching, single focal subject, no colour except black and off-white, no text, no letters, no logos, no people's faces.",
  "prompt": "<the subject prompt>"
}
```

Each image costs about US$0.07. Give every request a `submission_key` such as `blog-hdr-<slug>-a` so a retry doesn't pay twice. Look at the result before using it. If it has text, colour or a busy layout, regenerate it with a sharper subject prompt rather than editing the style text.

## 3. Upload and attach

Download the result, then run:

```bash
.agents/skills/featured-image/attach.sh <post-slug> <image.jpg> "<alt text>"
```

The script resizes the image to 1920 px wide, uploads it to the media library, and sets it as the post's `featured_image` while keeping the post a draft. It needs the EmDash CLI to be logged in (`npx emdash login -u https://dilanpauli.com`, approved in the admin at `/_emdash/admin/device`).

Alt text describes what the drawing shows, in one plain sentence. Never publish the post; the author publishes by hand.

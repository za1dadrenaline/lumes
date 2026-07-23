# LUMÉ — Portfolio Case Study

**Important:** LUMÉ is NOT a separate project — it's a new route added inside
your existing `nodenet` project, living at `/work/lume`. This keeps everything
under one deployment, one repo, one Vercel project.

## Where these files go in your existing `nodenet` project

```
nodenet/
  app/
    work/
      lume/
        page.tsx   ← copy page.tsx from this folder here
  public/
    images/
      lume-pillar-1.png   ← your generated image
      lume-pillar-2.png   ← your generated image
      lume-pillar-3.png   ← your generated image
      lume-hero.png       ← your generated product shot (optional)
```

## Setup steps

1. Copy `app/work/lume/page.tsx` (from this folder) into your real
   `nodenet/app/work/lume/page.tsx` — create the `work/lume` folders if they
   don't exist yet.
2. Generate the 3 pillar images using the prompts in `image-prompts.md`
   (Gemini, or any image generator you have access to).
3. Drop generated images into `nodenet/public/images/` using the exact
   filenames referenced in the code (`lume-pillar-1.png`, etc.) — or update
   the `src` paths in `page.tsx` to match whatever you actually name them.
4. Run `npm run dev` in `nodenet`, visit `localhost:3000/work/lume` to preview.
5. Once happy, screenshot the page (desktop width) for your Sanity Portfolio
   thumbnail, then add it as a second `project` document in Sanity Studio:
   - Title: LUMÉ
   - Category: Landing Page (or add a new "E-commerce" category option)
   - Result Line: "Case study — premium e-commerce product page"
   - Link: `https://your-live-url.vercel.app/work/lume`

## Design system used (different from NodeNet on purpose)

| Token | Value |
|---|---|
| Background | `#F7F3EE` (warm cream) |
| Surface | `#EBE3D8` (soft beige) |
| Text | `#2B2620` (warm near-black) |
| Accent | `#B8935F` (brass/gold) |
| Headline font | Georgia serif (swap for a real Google Font like Cormorant or Fraunces if you want more polish) |

This intentionally contrasts NodeNet's dark/lime/mono identity — proves
range in your portfolio rather than reskinning the same template.

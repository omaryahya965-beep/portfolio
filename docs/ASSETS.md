# Images, events and videos

How to add or replace them. The site never shows a placeholder: a missing item is left out, and the page is complete without it.

## Where files live

Optimised, approved copies are in `frontend/public/`. Everyone can open them, linked or not. Originals and photos that may not be published yet stay in a private folder outside this repository.

## Prepare an image

Save a WebP of at most 2000 px on the longest side, ideally under 200 KB. From `frontend/`:

```bash
node -e "require('sharp')('C:/path/to/original.jpg').rotate().resize({width:1600,withoutEnlargement:true}).webp({quality:80}).toFile('public/images/events/my-event/booth.webp')"
```

This also removes the camera's metadata, such as the location. Next.js then makes the smaller sizes for phones.

Before publishing, look at the result at full size:

- No real student, resident, patient or employee data, tokens or internal addresses.
- No readable name, QR code or number on a badge. Crop it out. Do not redraw it.
- Everyone who can be recognised has agreed. Until then the photo stays pending (below).

## Replace the hero portrait

1. Prepare a portrait with a transparent background, cut off at the waist and cropped to the person.
2. Save it as `frontend/public/images/profile/omar-yahya-portrait.webp`, about 950 px wide.
3. If its proportions differ from 947 × 1387, change that ratio in `styles/hero.css`. `--ratio` in the same file sets how much of the height is shown.
4. Update its description, `hero.portrait` in `content/ui.ts`, in both languages.
5. Check a phone, a tablet and a desktop in both themes, then redraw the share cards (`npm run og`).

## Add photos to an event

Events are in `frontend/content/events.ts`. Their order there is the order in the gallery. Each photo is one of two kinds:

```ts
import booth from "@/public/images/events/my-event/booth.webp"

// Published
{ id: "booth", status: "approved", src: booth,
  alt: { en: "What the picture shows", ar: "وصف الصورة" },
  caption: { en: "Short caption.", ar: "تعليق قصير." } },

// Kept back. It names a file in the private folder and cannot reach the site
{ id: "team", status: "pending", file: "booth-team.webp", reason: "Waiting for the team's consent.",
  alt: { en: "…", ar: "…" }, caption: { en: "…", ar: "…" } },
```

Write the caption in both languages and state only what is certain. Do not guess the names or roles of other people.

**To approve a pending photo**

1. Get a clear yes from everyone who can be recognised.
2. Copy the file from the private folder to `frontend/public/images/events/<event>/`.
3. Import it, and replace `status: "pending", file, reason` with `status: "approved", src`.
4. Run `npm test` and `npm run build`. A test fails if a pending file, or a file no event lists, is in the public folder.

It then appears by itself wherever it is planned.

**To take a photo down,** set it back to pending and delete the file from `public/`.

## Add an event or an award

1. Add an entry to `events` in `content/events.ts`. `kind` can be festival, competition, hackathon, conference, award, bootcamp or certificate.
2. In `content/recognition.ts`, set `event: "<slug>"` on the matching item. The first two items of that list are the large cards on the home page.
3. To show its photos in a case study, add `{ type: "event", event: "<slug>", pictures: ["<photo id>", "<photo id>"] }` to a section.

**Certificates** work the same way: an event of kind `certificate` with a scan as its photo. Hide certificate numbers, signatures, ID numbers and QR codes first.

## Add a demo video

SALEEM and MedSim AI can show real recordings with the `clips` block. Nothing appears until a block names a file that exists.

1. Record the real application, with demo data. Export MP4 (H.264), at most 1280 px wide, 15 to 60 seconds, under 5 MB.
2. Save it in `frontend/public/videos/saleem/` or `videos/medsim/`, and a still in `public/images/projects/<project>/`.
3. Add it to a section in `content/projects/saleem.ts` or `medsim-ai.ts`:

   ```ts
   import demoStill from "@/public/images/projects/saleem/demo.webp"

   { type: "clips", items: [
     { src: "/videos/saleem/demo.mp4", poster: demoStill,
       title: { en: "From upload to report", ar: "من رفع الإعلان إلى التقرير" },
       captions: { en: "/videos/saleem/demo-en.vtt", ar: "/videos/saleem/demo-ar.vtt" } },
   ], note: { en: "Recorded in the running application, with demo data.", ar: "تسجيل من التطبيق أثناء تشغيله، ببيانات تجريبية." } },
   ```

   A video with speech needs captions. The visitor starts it, and it is not downloaded before that.

## Add a project screenshot

Import it at the top of the content file and add it to a gallery. `frame` is `desktop`, `phone` or `photo`:

```ts
{ src: dashboard, frame: "desktop",
  alt: { en: "What the picture shows", ar: "وصف الصورة" },
  caption: { en: "Short caption.", ar: "تعليق قصير." } },
```

# Adding machines to the SAGMA Illustration Library

Every machine lives in one file: `src/data/machines.json`. Going from 1 machine to 60+ only means copying an object and pasting in a new Cloudinary URL. No other code changes are needed.

## Copy-and-paste steps

1. Upload the clip to Cloudinary (Media Library → Upload). Copy its public URL.
2. Add `f_auto,q_auto` to the URL after `/upload/`, e.g. `…/video/upload/f_auto,q_auto/your_clip.mp4`.
3. Make the poster image by changing the extension to `.jpg` and adding `so_2` (a frame at 2 seconds), e.g. `…/video/upload/so_2,f_auto,q_auto/your_clip.jpg`.
4. Open `src/data/machines.json`, copy the last `{ … }` block, add a comma after the previous block, and paste.
5. Change `id` (must be unique), `name`, `code`, `category`, `stage`, `aspectRatio`, `duration`, `shortNote`, `videoUrl` and `thumbnailUrl`.
6. Commit and push to GitHub. Vercel redeploys automatically.

## Template (paste this inside the `[ … ]` array)

JSON doesn't allow comments, so the explanations are listed below the template.

```json
{
  "id": "machine-002",
  "name": "Purifier",
  "code": "PU-01",
  "category": "Wheat",
  "stage": "Milling",
  "aspectRatio": "landscape",
  "duration": "0:30",
  "shortNote": "Separates bran from semolina using air and sieves.",
  "videoUrl": "https://res.cloudinary.com/<your-cloud>/video/upload/f_auto,q_auto/purifier.mp4",
  "thumbnailUrl": "https://res.cloudinary.com/<your-cloud>/video/upload/so_2,f_auto,q_auto/purifier.jpg"
}
```

## Field guide

| Field          | Required | Notes |
| -------------- | -------- | ----- |
| `id`           | Yes      | Unique, e.g. `machine-002`. |
| `name`         | Yes      | Shown on the card and at the top of the video lightbox. |
| `code`         | No       | Short code such as `RM-01`. It is searchable. |
| `category`     | Yes      | `Maize` or `Wheat`. It matches the filter pill of the same name. |
| `stage`        | No       | `Cleaning`, `Conditioning` or `Milling`. It matches the filter pill of the same name. |
| `aspectRatio`  | Yes      | `"portrait"` (9:16) or `"landscape"` (16:9). The lightbox resizes to suit. |
| `duration`     | No       | Display text such as `0:25`. |
| `shortNote`    | No       | One line shown on the card. |
| `videoUrl`     | Yes      | Cloudinary video URL with `f_auto,q_auto`. |
| `thumbnailUrl` | Yes      | Cloudinary poster (JPG) URL. |

## Changing the filter pills

Edit `src/data/filters.json`. The first entry, `All`, shows everything. Every other entry matches a machine's `category` or `stage` (not case sensitive).

## Changing the hero video, logo or colours

* Hero video and text: `src/data/site.ts`
* Brand colours: the `@theme` block in `src/index.css` (`--color-brand`, `--color-accent`, `--color-surface`)
* Logo: replace `public/assets/sagma-logo.png` (horizontal logo) and `public/assets/sagma-icon.svg` (emblem)
* App icons: replace `public/icons/icon-192.png` and `public/icons/icon-512.png`

## Offline behaviour

* The app shell (HTML, JS, CSS, logo, icons, `machines.json`) is cached automatically by the service worker (`public/sw.js`).
* Videos are **never** downloaded in the background. A student taps **Save Offline** in the lightbox to store one clip in the browser's `sagma-offline-videos` cache, and **Remove** to free the space.
* Cloudinary allows cross-origin requests by default. If you use another host, it must send `Access-Control-Allow-Origin`, or offline saving will show a friendly error.

# blakecaldwell.net

**[Visit blakecaldwell.net](https://blakecaldwell.net/)**

Source for my personal site—a sunny, retro-playful desk of local AI experiments, browser games, YouTube videos, half-baked Lab prototypes, and field notes on working with AI.

Built as plain static HTML, CSS, and JavaScript with **zero build step**, hosted directly on GitHub Pages.

## What's Inside

The site is organized into four hash-linkable tabs (`CURIOSITY_EXPLORER.APP`), plus an in-page **Inspector** modal on every project so visitors can pop the hood (local model stacks, pipeline breakdowns, and engineering notes) without getting booted straight out to GitHub:

- **Curiosities** (`/#curiosities`) — Visual, interactive projects (`place-sim`, *A Little Fever Dream Book*, `Honeylight`, *Meme Valley High*) with inline page/portrait flippers, plus an **Around the House** shelf for smaller everyday tools (`curbwatch`, `reading-log`, `ChordSight`).
- **Screening Room** (`/#watch`) — Click-to-play privacy-enhanced YouTube embeds (`youtube-nocookie.com`) so video players never slow down initial page load.
- **The Lab — WIP** (`/#lab`) — Half-baked prototypes and experiments currently in progress.
- **Working With AI** (`/#working-with-ai`) — Non-prescriptive field notes and agent tooling (`pawl`, local Apple Silicon multi-model patterns).
- **The Before Times** ([blakecaldwell.net/before-times/](https://blakecaldwell.net/before-times/)) — Historical archive of the old 2015–2020 blog, preserved untouched in [`wblakecaldwell/before-times`](https://github.com/wblakecaldwell/before-times).

## Run Locally

No dependencies or build step required. Serve the repo root with any static HTTP server:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | Page layout, folder tabs, and Inspector modal shell |
| `styles.css` | Retro-desktop styling, responsive grids, and modal scroll-lock |
| `data.js` | Single source of truth for all curiosities, videos, Lab cards, and notes |
| `app.js` | Rendering, tab/hash routing, page/portrait flippers, Inspector modal, and YouTube embeds |
| `assets/` | Local images, portraits, and compressed timelapse GIF |
| `CNAME` | Custom domain (`blakecaldwell.net`) for GitHub Pages |
| `.nojekyll` | Disables Jekyll processing so GitHub Pages serves raw static files |

## Updating Content

Everything on the site is data-driven from [`data.js`](./data.js). Tab counts update automatically.

### Add a YouTube video
Append an entry to `videos` in `data.js` with the YouTube video ID (the part after `v=` or `/shorts/`):

```js
{
  id: "vid-4",
  title: "Video Title",
  duration: "YOUTUBE", // or "SHORT"
  tag: "DEMO",
  thumb: "./assets/my-thumb.png",
  youtubeId: "dQw4w9WgXcQ",
  note: "One-line description."
}
```

### Add a Lab (WIP) card
Append to `lab` in `data.js`:

```js
{
  status: "BREWING", // BREWING, PROTOTYPE, EXPERIMENT, etc.
  title: "Project or Idea Name",
  note: "Short note on what's currently being tested."
}
```

### Add a Curiosity
Append to `curiosities` in `data.js` (add an optional `pages` array to enable the inline page/portrait flipper, and a `hood` object to populate the **Inspect** modal).

## Deployment

Pushing to `main` automatically deploys to **https://blakecaldwell.net/** via GitHub Pages. Because `blakecaldwell.net` is attached to this user Pages repo (`wblakecaldwell.github.io`), any other repo under `wblakecaldwell` with GitHub Pages enabled automatically mounts under `blakecaldwell.net/<repo-name>/` (such as `/honeylight/`, `/weird-ai/`, and `/before-times/`).

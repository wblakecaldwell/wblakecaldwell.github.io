# blakecaldwell.net

A static, zero-build personal site for sharing local AI experiments, browser games, videos, half-baked Lab prototypes, and field notes on working with AI.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Updating content

All curiosities, Screening Room videos, Around the House tools, Lab WIP cards, and Working With AI notes live in [`data.js`](./data.js):

- **Add a YouTube video:** set `youtubeId: "YOUR_VIDEO_ID"` on an entry in `videos` (or append a new entry). Clicking the thumbnail loads a privacy-enhanced YouTube embed.
- **Add a Lab item:** append `{ status: "BREWING", title: "...", note: "..." }` to `lab`. Tab counts update automatically.
- **Add a Curiosity:** append an entry to `curiosities` with its media path in `assets/` and an optional `hood` block for the Inspector modal.

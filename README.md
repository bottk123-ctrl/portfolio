# Portfolio — Romanchik

Personal portfolio landing page for freelance work: Python automation, Telegram
bots, dashboards and video pipelines.

Bilingual (RU / EN) static site — no build step, no dependencies.

## Structure

```
portfolio/
├── index.html   # markup with data-ru / data-en translations + JSON-LD
├── styles.css   # styling
├── script.js    # language toggle, video previews
├── assets/      # previews (1200x750 JPG), demo videos (960x600 MP4), icons, og-image.png
├── favicon.ico  # multi-size favicon (16/32/48)
├── robots.txt   # crawler rules (search + AI bots) + sitemap link
├── sitemap.xml  # RU/EN URLs with hreflang alternates
├── llms.txt     # LLM-friendly summary (llmstxt.org format)
├── llms-full.txt# full RU/EN description for AI assistants
├── <indexnow-key>.txt # IndexNow key for instant indexing (Bing/Yandex)
└── .nojekyll    # tells GitHub Pages to serve files as-is
```

## Run locally

Just open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
# open http://localhost:8000
```

## Deploy (GitHub Pages)

1. Push this repo to GitHub.
2. **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to *Deploy from a branch*.
4. Choose branch `main` and folder `/ (root)`, then **Save**.
5. The site goes live at `https://<username>.github.io/<repo>/`.

## Editing content

All texts live in `index.html`. Each translatable element carries both languages:

```html
<span data-ru="Услуги" data-en="Services">Услуги</span>
```

Images use `data-ru-alt` / `data-en-alt` for the translated `alt` text.
Add or remove services in the `<ul class="pricelist">` list and projects in
the `<ul class="worklist">` list (one `<li class="workrow">` per project; rows
unfold into cards on hover).

## Language

Russian is the default. English can be forced with `?lang=en`; the toggle
stores the choice in `localStorage` and keeps the URL in sync. Titles and
meta descriptions for both languages live in `script.js` (`META`).

## Theme

Light and dark palettes live in `styles.css` (`:root` + `html[data-theme="dark"]`).
The theme follows the OS/browser `prefers-color-scheme` by default; the
moon/sun button next to the language toggle forces light or dark and stores
the choice in `localStorage` (`portfolio-theme`). A tiny inline script in
`<head>` applies the saved theme before first paint.

## Demo videos

Three project rows (TikTok-Movie-Cutter, file-organizer, chrome-focus-mode) use
muted looping MP4 previews (960x600, H.264, no audio) with the JPG stills as
`poster`; content-analyzer uses the still `assets/content-analyzer.jpg`:

- `assets/file-organizer.mp4` — real app run: pick folder → preview → sort → undo
- `assets/tiktok-movie-cutter.mp4` — real GUI: fill the task form
- `assets/chrome-focus-mode.mp4` — real extension: start timer → site blocked → stop

Videos start only when scrolled into view (`IntersectionObserver`), pause
offscreen, stay paused under `prefers-reduced-motion`, and each has a
pause/play button (visible on hover/focus, always on touch devices).

## SEO

- `sitemap.xml` + `robots.txt`
- `hreflang` alternates: `ru` → `/`, `en` → `/?lang=en`, `x-default` → `/`
- JSON-LD `ProfilePage` + `Person` (services, prices, contacts) in `index.html`
- `<meta name="robots">` index/follow + canonical
- Open Graph image `assets/og-image.png` (1200x630), favicons and
  `apple-touch-icon.png`
- `llms.txt` + `llms-full.txt` for AI assistants (ChatGPT, Claude, Perplexity, etc.)
- Explicit allow rules for AI crawlers in `robots.txt`
- IndexNow key file `<key>.txt` — after content changes, ping
  `https://api.indexnow.org/indexnow` with `{host, key, keyLocation, urlList}`
  to notify Bing/Yandex/Seznam immediately

## Fonts

Unbounded (display), Golos Text (body), JetBrains Mono (repo slugs) — loaded
from Google Fonts with Cyrillic and Latin subsets.

## License

MIT

---

## 📫 Contact

Open to freelance work and collaborations.

- Email: **bottiktik123@gmail.com**
- GitHub: [@bottk123-ctrl](https://github.com/bottk123-ctrl)
- Portfolio: [github.com/bottk123-ctrl/portfolio](https://github.com/bottk123-ctrl/portfolio)

# Portfolio — Romanchik

Personal portfolio landing page for freelance work: Python automation, Telegram
bots, dashboards and video pipelines.

Bilingual (RU / EN) static site — no build step, no dependencies.

## Structure

```
portfolio/
├── index.html   # markup with data-ru / data-en translations
├── styles.css   # styling
├── script.js    # language toggle (persisted in localStorage)
├── assets/      # project preview images (1200x750 JPEG)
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
`<article class="project">` / `<ul class="worklist">` blocks.

## Language

Russian is the default. English can be forced with `?lang=en`; the toggle
stores the choice in `localStorage` and keeps the URL in sync. Titles and
meta descriptions for both languages live in `script.js` (`META`).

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

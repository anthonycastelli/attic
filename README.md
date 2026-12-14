# Attic website

The marketing site for [Attic](https://github.com/anthonycastelli/attic-server), a self-hosted Dropbox replacement. Plain HTML, CSS and a little JavaScript, no build step, served by GitHub Pages.

## Run it locally

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173.

## Layout

| Path | What's there |
| --- | --- |
| `index.html` | The page |
| `assets/site.css`, `assets/site.js` | Styles, scroll reveals, menu, copy buttons |
| `site.webmanifest` | Web app manifest (stays at the root so its paths resolve) |
| `assets/img/` | Screenshots (WebP), from the server and app repos |
| `assets/brand/` | Logo SVGs and the app icon, from the Attic brand kit |
| `assets/icons/` | Favicons, touch and manifest icons |
| `assets/social/` | The share card used for link previews |
| `assets/fonts/` | Geist and Geist Mono, self-hosted (SIL Open Font License) |

Icons in the page are inline SVGs from Phosphor (light weight).

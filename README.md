# Attic website

The marketing site for [Attic](https://github.com/anthonycastelli/attic-server), a self-hosted Dropbox replacement. Plain HTML, CSS and a little JavaScript, no build step, served by GitHub Pages.

## Run it locally

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173.

## Publish on GitHub Pages

In the repo's Settings › Pages, set Source to "Deploy from a branch", branch `main`, folder `/ (root)`. The site is then at https://anthonycastelli.github.io/attic/. All paths are relative, so it also works on a custom domain (add a `CNAME` file and update the `og:url` and `og:image` tags in `index.html`).

## Layout

| Path | What's there |
| --- | --- |
| `index.html` | The page |
| `assets/site.css`, `assets/site.js` | Styles, scroll reveals, menu, copy buttons |
| `assets/img/` | Screenshots (WebP), from the server and app repos |
| `assets/brand/` | Logo SVGs and the app icon, from the Attic brand kit |
| root icons, `site.webmanifest`, `og-image*.png` | Favicons and share cards |

Fonts: Instrument Serif, Geist and Geist Mono from Google Fonts.

# Atelier theme guide · دليل قالب أتيليه

A bilingual (Arabic / English) user guide for the Atelier theme for Zid stores. Every Theme Editor setting is explained: where it is, what it does, its allowed values and its default. Includes search, hand-written guides for the main sections, and a generated reference for the rest.

Live site: https://noureldeenn.github.io/atelier-theme-guide/

## How it works

- `data.json` is generated from the theme's own `*.schema.json` files, so the reference always matches the theme.
- `content.js` holds the hand-written guides (start page, the five main sections, control types).
- `index.html`, `style.css`, `app.js` are a small static site with no build step and no dependencies.

## Update after the theme changes

```bash
python -X utf8 tools/build_data.py ../atelier-theme   # path to the theme repo
git add -A && git commit -m "Docs: Refresh the settings reference" && git push
```

GitHub Pages redeploys on every push to `main`.

## Preview locally

```bash
python -m http.server 8801   # then open http://localhost:8801
```

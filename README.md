# rehab.pasi.pl 🩹

A gentle, 3-minute recovery program for people who say *"the app does not work"*.

Static site: plain HTML/CSS/JS, no build step.

## Languages

| Language | URL | File |
|---|---|---|
| English | `https://rehab.pasi.pl/` | `index.html` |
| Polish  | `https://rehab.pasi.pl/pl/` | `pl/index.html` |

Both pages share `style.css` and `script.js`. Page copy lives in the HTML; the dynamic texts (quiz, brain spinner,
counter, bug report template, toasts) live in the `STRINGS` object at the top of `script.js`, picked by `<html lang>`.
The EN/PL switch in the top-left corner keeps the `?name=` parameter.

## Personalise the link

Send `https://rehab.pasi.pl/?name=Anna` (or `/pl/?name=Anna`) and the page greets them by name and pre-fills the certificate.

## Run locally

```sh
python3 -m http.server 8000
```

## Deploy (GitHub Pages)

1. Push this folder to a GitHub repo (e.g. `rehab`).
2. Repo → Settings → Pages → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. DNS at your `pasi.pl` provider: `CNAME  rehab  →  <your-github-username>.github.io.`
4. Back in Settings → Pages, wait for the DNS check, then tick **Enforce HTTPS**.

The `CNAME` file already contains `rehab.pasi.pl`.

## Link preview (OG image)

The preview is **bait on purpose**: "🏆 You've been nominated!" and it must not reveal what the page is about.
The `<title>`, `og:*` and `twitter:*` tags say "nominated"; `script.js` swaps the tab title to the real one once the page is open (crawlers don't run JS).

`og-image.png` (EN) and `og-image-pl.png` (PL), both 1200×630, are rendered from `og/og.html` and `og/og.html?lang=pl`:
open in a browser at 1200×630 and screenshot. Each language page has its own static OG tags (crawlers don't run JS).
Chat apps cache previews, so after changing the image use e.g. the Facebook Sharing Debugger or LinkedIn Post Inspector to refresh it.

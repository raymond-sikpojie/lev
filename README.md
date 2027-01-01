# Lev Innovations website

The marketing site for Lev Innovations. Plain HTML, CSS and a little JavaScript, put together by a small Node script. There are no packages to install.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/services.mjs` | Every service, its scope and its fee. The only place to change them |
| `src/pages.mjs`, `src/industries.mjs` | Page content, titles and descriptions |
| `src/layout.mjs` | Header, menu, footer and shared pieces |
| `src/privacy.html` | Privacy policy text |
| `js/logic.js` | Rules for the quote calculator and the two examples |
| `js/tools.js` | The interactive parts of the pages |
| `js/main.js` | Menu, light/dark button and enquiry form |
| `css/styles.css` | Styles. Brand colours are at the top |
| `vercel.json` | Build settings and redirects from older addresses |

## Build and check

```bash
npm run build          # public site, in dist/
npm run build:review   # review site, with the public version in dist/public-view/
npm test               # calculator, examples, links, page details and fee checks
```

To look at it, run `python3 -m http.server -d dist 8000` and open http://localhost:8000.

## Fees: public and review versions

Each price in `src/services.mjs` has an `approved` setting. All are `true` now, so every fee is public. Set one to `false` to hide that fee, and every total that uses it: the public site shows "Price on request" and the amount appears only in the review version. The public build stops with an error if an unapproved fee would appear on a page.

On Vercel, preview deployments build the review version, with the public version at `/public-view`. Production always builds the public version.

## Enquiry form

Enquiries go to Formspree (form `xqpbbpwk`). Messages sent from a preview have a subject starting `[TEST from preview site]`. A link can choose the interest and industry, for example `/contact.html?service=documents&industry=accounting`.

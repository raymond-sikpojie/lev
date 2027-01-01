# Lev Innovations website

The marketing site for Lev Innovations: fixed-scope AI services for Irish SMEs.

Plain HTML, CSS and a little JavaScript. There is no build step and nothing to install.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `services.html` | Core services, extras, workshop and Care Plan |
| `prices.html` | Price list and FAQ (`packages.html` redirects here) |
| `how-it-works.html` | The five-step process and what we measure |
| `trust.html` | Prices, ownership, approvals, data and support |
| `accountants.html` | Outreach page for accountancy practices |
| `trades.html` | Outreach page for trades that send many quotes |
| `about.html` | Mission, vision, who we serve |
| `contact.html` | Enquiry form. `?service=<slug>` pre-selects a service |
| `privacy.html` | Privacy policy |

Shared styles live in `css/styles.css`. The mobile menu, footer year and contact form are handled in `js/main.js`. The brand colours are CSS variables at the top of the stylesheet.

## Preview locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Before going live

- **Contact form:** connected to Formspree (form `xqpbbpwk`). Enquiries arrive in the Formspree dashboard and by email. The script in `js/main.js` sends it in the background and shows errors next to each field; without JavaScript the form still posts to Formspree normally.
- **Email address:** `hello@levinnovations.ie` is a placeholder. Search and replace it across the HTML files.
- **Prices:** shown on `index.html`, `services.html`, `prices.html` and the two outreach pages. Change them in all of these together. "Ask us" marks a price that is not set yet.
- **Footer links:** add Terms and LinkedIn once those pages exist.

## Deploy

Any static host works. On Vercel or Netlify, import this repository and deploy it with no build command and the output directory set to the root. On GitHub Pages, go to **Settings → Pages** and deploy from the `main` branch, root folder.

# Lev Innovations website

The marketing site for Lev Innovations: AI adoption for Irish professional services firms and SMEs.

Plain HTML, CSS and a little JavaScript. There is no build step and nothing to install.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `services.html` | Services and automation packs |
| `how-it-works.html` | The five-step process and how success is measured |
| `packages.html` | Starter, Growth and Partner packages, plus FAQ |
| `about.html` | Mission, vision, who we serve, why choose us |
| `contact.html` | Enquiry form |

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
- **Prices:** the packages say "price on request". Update them in `index.html` and `packages.html`.
- **Footer links:** Privacy, Terms and LinkedIn are plain text for now.

## Deploy

Any static host works. On Vercel or Netlify, import this repository and deploy it with no build command and the output directory set to the root. On GitHub Pages, go to **Settings → Pages** and deploy from the `main` branch, root folder.

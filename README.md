# Dax Patel: résumé site

A one-page static résumé, live at <https://daxp2909.github.io/test/>.
The main portfolio is a separate site, <https://daxp2909.github.io/>, kept in the
[`daxp2909.github.io`](https://github.com/daxp2909/daxp2909.github.io) repository.
When your job or contact details change, update both.

## Publishing

GitHub Pages serves the root of the `main` branch. There is no build step: anything
merged to `main` goes live. Renaming this repository changes the site's URL.

## Files

| Path | Purpose |
|---|---|
| `index.html` | All page content |
| `css/custom.css` | Site-specific styles; edit this one |
| `css/styles.css` | Start Bootstrap Resume theme and Bootstrap 5.2.3; don't edit |
| `js/scripts.js` | Navigation behaviour and contact form |

The contact form sends through [FormSubmit](https://formsubmit.co/). The address appears
in both `index.html` (used without JavaScript) and `js/scripts.js`.

## Preview and test

Needs Node.js 22.

```sh
npm ci
npm start                        # http://localhost:8080
npm run lint                     # HTML validation
npx playwright install chromium  # first time only
npm test                         # links and contact form; never sends real mail
```

## Credits

Based on [Start Bootstrap Resume](https://startbootstrap.com/theme/resume), MIT licensed.

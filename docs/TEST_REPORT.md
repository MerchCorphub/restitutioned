# Test report, 26 December 2026

All browser checks ran in desktop Chromium, with phone and tablet sizes set by window width.

| Check | Result |
|---|---|
| Nine pages open directly, each with its own title and description | Pass |
| Every internal link, photo, font and icon loads. Unknown addresses show a "not found" page | Pass |
| No clipping or sideways scrolling: 18 widths from 320 to 2560 px on nine pages plus "not found" | Pass |
| 200% zoom, tested as half-size windows, and text enlarged to 200% at phone and desktop sizes | Pass |
| Automated accessibility scan (axe-core), including contrast and labels, phone and desktop | No violations |
| Keyboard: skip link, visible focus, Menu opens, Escape closes it and returns focus | Pass |
| Browser Back, and course and faculty links opening the right contact topic | Pass |
| Contact form in preview mode: missing fields and preview result. Nothing is sent | Pass |
| Contact form in live mode with a simulated database: pending, success only after the database confirms, error otherwise | Pass |
| Form stays in preview mode while any privacy contact detail is missing | Pass |
| Database rules on a local PostgreSQL 16 copy: public locked out, same-day repeats stored once, 100 an hour limit, 24-month deletion | Pass |
| Site works in a subfolder, as at GitHub's temporary address: pages, links, photos, fonts and contact topics | Pass |
| Single-file preview opens with no internet connection needed | Pass |

## Rxplan page, updated 1 January 2027

| Check | Result |
|---|---|
| Every demo screen opens in each of the four roles, in a subfolder, with no console errors or outside requests | Pass |
| Demo styles and charts show under the site's security rules, which are unchanged on every other page | Pass |
| No sideways scrolling on the home, Rxplan and contact pages at 7 widths from 320 to 1440 px | Pass |

## Not tested
- Safari on iPhone and Chrome on Android. No real devices were available.
- A person using a screen reader. Only the automated scan was run.
- The real Supabase project, including the daily cleanup timer. The project does not exist yet.
- GoDaddy DNS, certificates and forwarding.

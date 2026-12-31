# RestitutionEd™ website

Ten pages for Merch Corporation's education programs. It needs Node 20 or newer and has nothing else to install.

- **See it:** run `npm run preview` and go to http://localhost:8080. This also makes `preview/RestitutionEd_Preview.html`, one file you can open anywhere
- **Check it:** `npm test`
- **Put it online:** `hosting/HOSTING.md`, then `hosting/GODADDY.md`

Search engines are asked not to list it: `launched: false` in `site.config.mjs`. Change it to `true` when the owner approves launch.

## Where things are
- `src/content.mjs`: all page wording, including the privacy policy
- `site.config.mjs`: launch switch, privacy contact details and the database address
- `src/site.css`: colors and layout
- `src/images/`: photos. `src/logo-mark.svg` and `src/logo-full.svg`: editable logos
- `src/rxplan/`: the Rxplan demo, shown on the Rxplan page. `style.css`, `calc.js`, `data.js` and `app.js` are straight copies of the prototype, so a newer version can replace them. `index.html`, `frame.css`, `frame.js` and the font fit it to this site
- `supabase/`: database tables and the contact form's server side
- `docs/`: asset list, test report

Never put passwords or secret keys in these files.

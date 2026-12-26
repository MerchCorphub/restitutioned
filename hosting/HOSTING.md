# Hosting and database setup

Nothing here is switched on yet. Each part has one job:

| Part | Job | Account |
|---|---|---|
| GitHub | Holds the website files and their history | MerchCorphub |
| Netlify | Delivers the website and updates it when GitHub changes | To be opened by the owner |
| Supabase | Stores contact requests and runs the contact form's server side | Existing organization, new project |
| GoDaddy | Holds both domain names and their DNS records | Existing |

**Why not GitHub alone?** GitHub's own hosting, GitHub Pages, serves files only. It cannot store contact requests. Its terms also say it is [not meant to be used as free hosting to run an online business](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), and it has no setting to send RestitutionEducation.com to the primary site page by page.

## Costs seen on 26 December 2026
- **Supabase:** a paid organization is charged from about [$10 a month for each added project](https://supabase.com/docs/guides/platform/billing-faq).
- **Netlify:** the [free plan](https://www.netlify.com/pricing.md) has 300 credits, and each live update uses 15. The next plan is $9 a month. Confirm at sign-up that the free plan fits a business site.

## 1. Supabase
1. Create a project named `restitutioned`. Keep it separate from your other projects.
2. Apply the two files in `supabase/migrations/`, in order. They create a locked-down table, a do-not-email list and a daily cleanup.
3. Deploy the function in `supabase/functions/contact/` with JWT checking off, as `supabase/config.toml` says. Visitors do not sign in.
4. Run the Supabase security advisor. "RLS enabled, no policy" notices on both tables are expected, because the public has no access.

No password or secret key goes in GitHub. Supabase gives the function its key privately.

## 2. Netlify
1. Sign up and choose **Add new project**, then import `MerchCorphub/restitutioned` from GitHub.
2. Keep the settings it reads from `netlify.toml`.
3. Review the site at the temporary `.netlify.app` address.
4. Follow `GODADDY.md` when you approve launch.

## 3. Turn on the contact form
1. In `site.config.mjs`, fill in every `privacy` entry and set `contactEndpoint` to the function's address.
2. Save to GitHub. The preview label disappears when both are complete.
3. Send a test request from the live site and confirm it appears in the `contact_requests` table.

## Looking after requests
- **Read them:** Supabase, Table Editor, `contact_requests`. No alert email is sent, so someone must check. Mark `answered_at` after replying.
- **Before any email:** check that the address is not in `do_not_email`.
- **Someone asks for deletion:** delete their rows from `contact_requests`.
- **Someone asks to stop emails:** add their address, in lowercase, to `do_not_email`.

# Hosting and database setup

| Part | Job |
|---|---|
| GitHub | Holds the website files, and GitHub Pages delivers the website |
| Supabase | Stores contact requests and runs the contact form's server side |
| GoDaddy | Holds both domain names and their DNS records |

GitHub Pages is free for a public repository. Its terms say it is [not to be used as free hosting to run an online business](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits). This site takes no payments or registrations. Move it to another host before it does. The files work on any static host.

## 1. Turn on GitHub Pages (once)
1. In the repository, open **Settings**, then **Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. The next change saved to `main` publishes the site at `https://merchcorphub.github.io/restitutioned/`. To publish at once, open **Actions**, **Website**, **Run workflow**.

Every later change to `main` is tested, then published. If a test fails, the live site stays as it was.

The temporary address is open to anyone who has it. Pages ask search engines not to list them until `launched` is set to `true` in `site.config.mjs`.

## 2. Domains
Follow `GODADDY.md` when launch is approved.

## 3. Supabase
1. Create a project named `restitutioned`, separate from your other projects. A paid organization is charged from about [$10 a month for each added project](https://supabase.com/docs/guides/platform/billing-faq).
2. Apply the two files in `supabase/migrations/`, in order. They create a locked-down table, a do-not-email list and a daily cleanup.
3. Deploy the function in `supabase/functions/contact/` with JWT checking off, as `supabase/config.toml` says. Visitors do not sign in.
4. Run the Supabase security advisor. "RLS enabled, no policy" notices on both tables are expected, because the public has no access.

No password or secret key goes in GitHub. Supabase gives the function its key privately.

## 4. Turn on the contact form
1. In `site.config.mjs`, fill in every `privacy` entry and set `contactEndpoint` to the function's address.
2. Save to GitHub. The preview label disappears when both are complete.
3. The form accepts requests from `https://restitutioned.com`. To test it earlier, set the function's `CONTACT_TEST_ORIGIN` setting to `https://merchcorphub.github.io`, and remove it afterward.
4. Send a test request and confirm it appears in the `contact_requests` table.

## Looking after requests
- **Read them:** Supabase, Table Editor, `contact_requests`. No alert email is sent, so someone must check. Mark `answered_at` after replying.
- **Before any email:** check that the address is not in `do_not_email`.
- **Someone asks for deletion:** delete their rows from `contact_requests`.
- **Someone asks to stop emails:** add their address, in lowercase, to `do_not_email`.

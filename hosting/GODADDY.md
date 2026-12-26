# GoDaddy domain setup

For owner review. No live settings have been changed. Both names stay registered at GoDaddy.

## Before you start
- Site approved at its temporary Netlify address.
- In Netlify, Domain management: add `restitutioned.com` as the primary domain. Then add `restitutioneducation.com` and `www.restitutioneducation.com` as domain aliases.
- In GoDaddy, save a copy of the current DNS records for both names.

## Records to set in GoDaddy
Do this for **both** domain names, under Domain Portfolio, the domain, DNS.

| Type | Name | Value |
|---|---|---|
| A | @ | 75.2.60.5 |
| CNAME | www | your-site-name.netlify.app |

- Use the values Netlify shows you if they differ from these. The address above is from [Netlify's guide](https://docs.netlify.com/domains/configure-domains/configure-external-dns/).
- Remove any other A or AAAA record named `@`, such as "Parked", and any other `www` record.
- Leave MX, TXT and email records alone. They run your email and prove ownership.
- Turn off GoDaddy **Forwarding** for both names. Its [help page](https://www.godaddy.com/help/forward-my-godaddy-domain-12123) does not say whether it keeps the page address, so the site's own redirects do this job instead.

## After the records are set
1. Wait for Netlify to show a valid certificate for all four addresses. This can take up to a day.
2. Run `check-redirects.sh`, or open `https://www.restitutioneducation.com/attorney-cle?source=church`. It should land on `https://restitutioned.com/attorney-cle?source=church`.

The redirect rules are created at build time in `dist/_redirects`. An alias typed with `http://` may take two quick hops if Netlify moves it to HTTPS first. The check script reports that as FAIL so you can decide whether it matters. The visitor still reaches the right page.

Netlify recommends its own DNS service, or a `www` primary address, when DNS stays elsewhere. This setup keeps `restitutioned.com` as the primary address, as you asked.

# GoDaddy domain setup

No live settings have been changed. Both names stay registered at GoDaddy.

Do the steps in this order. GitHub warns that pointing a domain at it before adding the name in GitHub can let someone else claim the address.

## 1. Before you start
- Approve the site at its temporary address.
- In GoDaddy, save a copy of the current DNS records for both names.

## 2. Prove you own restitutioned.com
1. On GitHub, open your **profile** Settings, then **Pages**, **Add a domain**, and enter `restitutioned.com`.
2. GitHub shows a TXT record. Add it in GoDaddy under the domain's DNS, then choose **Verify** on GitHub. Keep the record.

## 3. Add the domain to the site
In the repository, open **Settings**, **Pages**, enter `restitutioned.com` under **Custom domain** and save. Then open **Actions**, **Website**, **Run workflow**, so the site is rebuilt for the new address. The temporary address will then forward to the domain.

## 4. Records for restitutioned.com in GoDaddy

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | merchcorphub.github.io |

- These come from [GitHub's guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
- Remove any other A or AAAA record named `@`, such as "Parked", any other `www` record, and any GoDaddy forwarding on this name.
- Leave MX, other TXT and email records alone.
- GitHub sends `www.restitutioned.com` to `restitutioned.com` by itself.
- When GitHub offers **Enforce HTTPS** on the Pages screen, turn it on. This can take up to 24 hours.

## 5. RestitutionEducation.com
GitHub Pages accepts one domain for each site, so GoDaddy forwards this name.
1. In GoDaddy, open the domain, **DNS**, **Forwarding**.
2. Forward the domain to `https://restitutioned.com`, type **Permanent (301)**, with no masking.
3. Do the same for the `www` subdomain.

**One difference from the original plan:** GoDaddy's [help page](https://www.godaddy.com/help/forward-my-godaddy-domain-12123) does not say that a longer address, such as `restitutioneducation.com/attorney-cle`, keeps its ending. Visitors may land on the homepage instead. Share only restitutioned.com links. If you need every page to match, that takes a host with full redirect rules.

## 6. Check
Run `check-redirects.sh`. The restitutioned.com lines should pass. A FAIL on a restitutioneducation.com line shows where GoDaddy sent the visitor.

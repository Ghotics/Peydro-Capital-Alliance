# Moving the website and the CRM

How to move to another GitHub account, another host or another domain without losing a lead.
Covers both repositories: this one (website) and the CRM.

**Where things are:** the website is on Vercel (`vercel.json`). The CRM is still on GitHub Pages, in the Ghotics account.
As long as it is: keep the DNS records `crm` and `_github-pages-challenge-ghotics`, and the domain verified in that account.

**The short version:** the forms are saved by Supabase, not by GitHub or the host. Moving the code changes nothing for them.
What can break them is a change of **address**: the server only accepts forms from the website it knows, the anti-spam check
only runs on the domains on its list, and printed QR codes open a fixed address.
So: prepare the new place while the old one keeps working, switch, then run the check.

## Where each address is set

| If this changes | Change it here | What follows by itself |
| --- | --- | --- |
| **The website's address** | 1. `site` in `src/data/addresses.json` (this repo) | canonical and language links |
| | 2. `VITE_WEBSITE_URL` in `.env.production` (CRM repo) | the campaign links and QR codes the CRM makes |
| | 3. `WEBSITE_URL` in Supabase → Edge Functions → Secrets | permission to send forms, with and without `www` |
| | 4. Cloudflare → Turnstile → the widget → Hostname Management | the anti-spam check on every form |
| **The CRM's address** | 1. `CRM_URL` in Supabase → Edge Functions → Secrets | links in emails, Telegram and WhatsApp alerts, and invitations; permission to use the server |
| | 2. Supabase → Authentication → URL Configuration: Site URL and Redirect URLs | "forgot password" and invitation emails |
| | 3. `crm` in `src/data/addresses.json` (this repo) | the flow check |
| **The Supabase project** | 1. `intake` in `src/data/addresses.json` (this repo) | all the forms and the QR counter |
| | 2. `VITE_SUPABASE_URL` and key in `.env.production` (CRM repo) | the CRM |
| | 3. The webhook in each Cal.com account | bookings saved on the lead |
| | 4. Every secret, the functions and the database | — |
| **A page of the website** | `src/i18n/routes.ts` | menu, footer, language switch, every link between pages |
| **A calendar** | `calLink` in `src/data/forms.ts` | the booking button of that form |
| **The host** | `hosting` in `src/data/legal.ts` (privacy policy, both languages) | the privacy pages |

`/giza/`, `/asesoramiento/` and `/contacto-rapido/` are printed on QR codes: they have to keep working whatever happens to the
pages. The build stops if one of them no longer leads to its form (`scripts/check-build.mjs`).

## The check

**GitHub → Actions → "Check the forms flow" → Run workflow.** It follows the flow online (pages, QR addresses, server, CRM,
calendars, anti-spam), saves nothing, and for each problem says where to fix it. On Vercel it also runs
after each deploy of the real site. Press the button after each change of address.

It can't see emails, Telegram or a real booking. For those, send one test from each form (see step 4).

## 1. Before moving

- [ ] Merge and publish what is pending in both repositories, so only one thing changes at a time.
- [ ] Supabase stays as it is. If it should belong to PCA too, transfer the project (Supabase → Project Settings → General):
      its address, keys, functions and secrets stay the same, so nothing else changes.
      [What a transfer keeps](https://supabase.com/docs/guides/platform/project-transfer/what-changes)
- [ ] Copy the list of secret **names** from Supabase → Edge Functions → Secrets. They stay there; nothing secret is in GitHub.
- [ ] If the domain points somewhere else after the move: lower the TTL of the `www` and `crm` DNS records (Hostinger) to
      5 minutes, one day before.

## 2. The new GitHub account

**Leaving GitHub Pages at the same time? Change the host first (steps 3 and 4) and transfer the repository last.** The domain is
verified in the old account, so a transferred repository can't publish on it, and the site would go down until the new host is ready.

- [ ] **Transfer** each repository (Settings → General → Danger Zone → Transfer ownership) instead of copying the files: the
      history and the pull requests go with it.
- [ ] GitHub Pages needs a **public** repository on the free plan; a private one needs a paid plan.
- [ ] In the new account, in each repository: Settings → Pages → Source: **GitHub Actions** (only if staying on GitHub Pages),
      and Settings → Actions → General: workflows allowed.
- [ ] If Claude keeps working on the code: connect the new GitHub account in Claude and give it access to both repositories.
- [ ] There are no GitHub secrets to copy. The CRM's old repository variables (`VITE_…`) aren't used any more: the values are in
      `.env.production`. `BASE_PATH` is only for unusual cases.

## 3. The new host

Both are static sites. Any host works with these settings, and needs no variables:

| | Website | CRM |
| --- | --- | --- |
| Build command | `npm run build && npm run check:build` | `npm run build` |
| Folder to publish | `dist` | `dist` |
| Node | 22 | 22 |

- [ ] The host must serve `/giza/` from `giza/index.html`, send `/giza` to `/giza/` **keeping what follows the `?`** (the campaign
      code travels there), and show `404.html` for unknown addresses. Most static hosts do; the check tests the first two.
- [ ] If it supports redirects, add a permanent one (301) from `/crecimiento-compuesto` to `/ecosistemas`, and from
      `/en/compound-growth` to `/en/ecosystems`.
- [ ] Not on GitHub Pages any more? Delete `.github/workflows/deploy.yml` in that repository (website: done). Keep the other workflows.

### Try it before switching

The new host gives a temporary address (for example `https://something.example.app`). With the old site still online:

1. Supabase → Edge Functions → Secrets: add the temporary address to `ALLOWED_ORIGINS` (it only adds; nothing stops working).
2. Cloudflare → Turnstile → the widget → Hostname Management: add it there too.
3. Run **Check the forms flow** with that address in "Website to check". The line about the CRM's QR codes will fail, and that's
   right: they must keep opening the official address.
4. Send a test form from it.

## 4. The switch

### Same domain, new host (what we expect)

1. New host → add `www.peydrocapitalalliance.com` and `peydrocapitalalliance.com` (sending visitors to `www`), and in the CRM's
   site `crm.peydrocapitalalliance.com`. If it says the domain is used by another account, add the TXT record it asks for.
2. Hostinger → DNS: change **only** the records of what is moving (`www` and `@` for the website, `crm` for the CRM) to what the
   new host asks for. **Don't touch** the Zoho (MX, SPF, DKIM) and Resend records: the emails depend on them.
3. Wait until the addresses open with HTTPS from the new host.
4. Old GitHub repository → Settings → Pages → **Remove** the custom domain and unpublish. When nothing is left on GitHub Pages,
   also remove the verified domain (account Settings → Pages) and its `_github-pages-challenge-…` record.

No address changes, so nothing has to be edited in the code, Supabase, Cloudflare or Cal.com. Between 2 and 3 some
visitors can see a certificate warning for a few minutes: do it when nobody is sending forms.

### New domain

1. Add the new domain to the new host and wait for HTTPS. The old domain stays as it is for now.
2. Supabase secrets: `WEBSITE_URL` and `CRM_URL` with the new addresses, and the **old** website address in `ALLOWED_ORIGINS`.
   From here both accept forms.
3. Cloudflare Turnstile: add the new domain, keep the old one.
4. Supabase → Authentication → URL Configuration: the CRM's new address.
5. The code: `site`, `crm` and `oldSites` (the old address goes there) in `src/data/addresses.json`; `VITE_WEBSITE_URL` in the
   CRM's `.env.production`. Publish both.
6. Old domain → permanent redirect (301) to the new one, **keeping the path and the `?c=…`**. Keep paying for the old domain as
   long as there are printed QR codes: they open it.
7. Emails keep going out from the old domain until the new one is verified in Resend; then change `EMAIL_FROM` and
   `EMAIL_REPLY_TO`. The Zoho mailboxes are a separate move.
8. Download the campaign QR codes again from the CRM. The old ones keep working through the redirect.

### Right after, in both cases

- [ ] Run **Check the forms flow**: everything green.
- [ ] One real test from each form, with the surname "Prueba": Contacto, Solicitar reunión, one Business Office department,
      the GIZA link (`/giza/?c=giza-qr`) and the quick form.
  - the lead is in the CRM with its form, campaign and person in charge;
  - the three emails arrive, and "Abrir en el CRM" opens that lead;
  - the Telegram alert arrives and its button opens the CRM;
  - booking a slot moves the lead to "Reunión agendada".
- [ ] CRM → "¿Has olvidado la contraseña?": the link in the email opens the CRM.
- [ ] Scan one printed QR code with a phone.
- [ ] Delete the test leads, and cancel the test booking in Cal.com.

## 5. Afterwards

- [ ] Privacy policy: `hosting` in `src/data/legal.ts` with the new host's name, country and safeguard (from its data-processing
      agreement), and the date `privacyUpdated`. Moving to another GitHub account and staying on GitHub Pages changes nothing here.
- [ ] Remove the temporary address from `ALLOWED_ORIGINS` and from Turnstile. With a new domain, remove the old one from both once
      the redirect has been working for a few weeks.
- [ ] Don't delete the old repositories until a month has passed without problems.

## If something goes wrong

Put the DNS records back as they were (write them down before step 4) and add the domain again in the old repository's Pages
settings. The leads are in Supabase all the time: going back loses nothing.

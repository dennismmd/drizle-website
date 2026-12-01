# DRIZLE Travels website upgrade

This package is based on the supplied `drizle-site-complete.zip`. The original homepage sections and image assets are retained. New pages and automation files are additions.

## Recommended hosting: Netlify + GitHub

- Keep the GitHub repository as the editable source and version history.
- Connect that repository to Netlify and deploy the site from the repository root (`publish = "."` is already set in `netlify.toml`).
- Keep the custom domain `drizle.online`; add it in Netlify's Domain management and follow the exact DNS records Netlify displays.
- Do not delete the old GitHub Pages configuration/domain records until the Netlify deployment and HTTPS certificate are working.
- The enquiry forms are now native Netlify Forms. They will only be captured after this site is deployed on Netlify. Test every form from the live site.

## Automatic DRIZLE Journal

The scheduled GitHub Actions workflow checks configured RSS/Atom feeds every six hours. It creates short original summaries, links to the source publisher, writes article pages and updates `news/articles.json` and `sitemap.xml`. Netlify redeploys after the workflow commits generated pages.

### Required setup before automation can publish

1. In GitHub, open the repository's **Settings → Secrets and variables → Actions**.
2. Add a repository secret named `OPENAI_API_KEY` containing an OpenAI API key. API usage may incur separate charges; ChatGPT subscription access does not include API credits.
3. Open `news/sources.json`. Replace the disabled example with a feed whose publisher, RSS/Atom URL and terms have been checked. Set `enabled` to `true`.
4. Commit and push the changes. In GitHub, open **Actions → Update DRIZLE Journal → Run workflow** to test it.
5. Check the first generated summaries and source links. The workflow is automatic after configuration; it does not wait for manual approval.

**Important:** Only enable feeds that permit automated retrieval and the limited use of their headlines/feed descriptions. Do not scrape or republish full articles, photos or protected content. Automated summaries can be wrong or omit context, so they are labelled as automated and link to the original publisher. Review feed terms and applicable copyright/privacy rules before enabling any source. The included example feed is deliberately disabled and is not a real news source.

## Forms

Netlify Forms should detect the forms during deployment. After deployment, open Netlify → Forms and confirm that these forms appear: partnership, enquiry, travel-enquiry, event-submission, supplier-registration, advertising-enquiry and partnership-page-enquiry. Submit a test from the public site and confirm the submission arrives. Configure notification emails in Netlify.

## Before public launch

- Confirm the contact email and phone/WhatsApp details in the existing homepage.
- Review the privacy policy and terms with someone familiar with Kenyan data-protection and tourism rules. They are starter drafts, not legal advice.
- Confirm the business model and any Tourism Regulatory Authority licensing requirements before selling or operating tours/travel services. Until the right arrangements are in place, keep the website enquiry-led and work with appropriately licensed providers.
- Add Google Analytics/Search Console only after creating the accounts and obtaining the correct measurement/property IDs. No tracking IDs have been invented or inserted.
- Replace placeholder feed configuration only after verifying source permissions.
- Test mobile layout, all internal links, images, enquiry forms and custom-domain HTTPS.

## Main additions

- New pages: About, Tours & Packages, Events, Journal, Partnerships, Become a Partner, Our Partners, Supplier Registration, Advertise, Corporate Partnerships, Partnership Enquiry, Editorial Policy, Privacy and Terms.
- Netlify configuration and clean URL redirects.
- Scheduled Journal automation in `.github/workflows/journal.yml` and `news/publish.py`.
- Expanded sitemap and robots file.

The existing homepage and its current imagery remain the central foundation. This package does not create confirmed bookings, payment processing, a supplier account dashboard or a live booking engine.


## Enquiry form experience (updated)

The Partnerships page now presents four closed-by-default choices: Become a supplier, Partnership proposal, General enquiry, and Communicate with DRIZLE. A visitor opens only the form they need. On successful Netlify form submission, the panel is replaced with an “Asante sana!” confirmation and a note that DRIZLE aims to reply within 48 hours. The homepage partnership and contact forms are also collapsed until selected. Standalone form pages use the same click-to-open treatment.

These forms require the site to be deployed on Netlify with form detection enabled. After the first deploy, check Netlify Dashboard → Forms and submit a test from the live site. The 48-hour wording is an intended response target, not a guaranteed service-level agreement.


## Final brand contact details
- Email: hello.drizle@gmail.com
- Phone / WhatsApp (Kenya international format): +254182766481
- Instagram: https://www.instagram.com/d.rizle/
- The supplied DRIZLE TRAVELS logo is installed as a transparent PNG at `images/drizle-logo.png`.

Before launch, test the number by opening the WhatsApp link from a phone. This package formats the supplied local number 0182766481 as +254182766481.

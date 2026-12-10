# Saansud Infra Website

Responsive multi-page website for Saansud Infra, focused on construction and interiors in Bhubaneswar, Odisha.

## Included
- Localized homepage and service pages for house construction, turnkey construction, interiors, commercial construction and renovation
- Project references and customer feedback linked to the official Saansud Infra portfolio
- Lead enquiry page with phone and email links, plus a form that creates a prefilled email draft
- Local business structured data, page titles and descriptions, canonical URLs, sitemap.xml and robots.txt
- Responsive navigation and a persistent mobile enquiry button

## Preview
Open `index.html` in a browser, or serve the folder with `python -m http.server 8000`.

## Before launch
- Replace stock architecture photography with approved Saansud Infra project photographs.
- Confirm the public service areas and keep the Google Business Profile name, address and phone consistent with the confirmed OU-505 address and sales number on this site.
- Configure GitHub Pages custom-domain settings and DNS for `saansud.com` before publishing this version there.
- The enquiry form opens the visitor's email app; configure a form service or backend if enquiries need to be captured without the visitor's email app.
- Connect analytics and Search Console if desired, then verify the sitemap after deployment.
- Review privacy and terms with appropriate advisers.


## Website audit completion pass
- Reworked the shared palette to Saansud orange and architectural navy and unified the font family to Manrope.
- Fixed the WhatsApp-first enquiry form using the configured company WhatsApp number, retained click-to-call, and added persistent Call / WhatsApp actions.
- Added event hooks for WhatsApp clicks, phone clicks and lead form submissions (GA4 ID still needs to be supplied).
- Added FAQ, Careers, Licences & Registrations and branded 404 pages.
- Added homepage FAQs, breadcrumb support, internal links between reviews / projects / process, leadership philosophy and team-profile content guidance.
- Expanded project summaries using only currently published information; unpublished project budgets and timelines are not invented.
- Added process-stage content guidance; genuine site photos, founder video and approved team portraits still need to be supplied.
- Updated XML sitemap and canonical URLs for new pages.

### Before launch
1. Add the verified GA4 Measurement ID (G-...) and Google Search Console verification token to assets/site-config.js; load this config before assets/main.js on every page.
2. Supply the approved founder/CEO name, message and video file.
3. Supply genuine site progress / completed-project photographs and approved team portraits.
4. Supply verified RERA / licence numbers and PDF certificates, where applicable.
5. Test the enquiry form on Android and desktop, confirm the WhatsApp number and phone routing, and verify GA4 events in DebugView.

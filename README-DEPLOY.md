# DAM Consulting site (December 2026 build)

```
index.html               Home                      https://dambizconsulting.com/
us-business-setup.html   U.S. setup for non-residents   .../us-business-setup  (clean URL via _redirects)
start.html               Intake questionnaire      .../start
assets/                  site.css, logos, headshot, icons, og-image
robots.txt, sitemap.xml  Search engines
_redirects, _headers     Netlify: clean URLs, force www, caching
```

## Deploy
Drag the whole `dam-site` folder onto Netlify > Deploys. Everything in it replaces the previous deploy.

## Still blank (search and replace)
- Slack: set `SLACK_WEBHOOK_URL` in Netlify > Project configuration > Environment variables. Never put it in a file.
- (Done) Meta Pixel 1486805150260432 is installed on all three pages. Keep it in this repo: every push redeploys the site from here.
- `CALENDLY_URL` in start.html
- `[EMAIL]`, `[PHONE]`, `hello@dambizconsulting.com`, `tel:+10000000000` in the footer (index.html and us-business-setup.html)
- TikTok and Facebook URLs on the About section of index.html

## After deploy
1. Google Search Console: add property `www.dambizconsulting.com` (the TXT verification record in GoDaddy already exists, so use the DNS method), then submit `https://dambizconsulting.com/sitemap.xml`.
2. Netlify > Domain management: make sure `www.dambizconsulting.com` is the primary domain. The `_redirects` file also forces www.
3. Test `/start` and `/us-business-setup` without `.html` in the address.

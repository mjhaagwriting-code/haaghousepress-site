# Haag House Press

The hub site for **haaghousepress.com** — the independent publishing imprint of Matt Haag.
Plain HTML/CSS/JS, no build step, no dependencies. Shares its visual style (dark vintage
academia: Playfair Display + EB Garamond + Caveat, gold/red on near-black) with
`matt-haag-author-site` and `spartacusdesign-site` so the three properties read as one brand
family.

## What's here

- `index.html`, `style.css`, `script.js` — one page: hero, about the press, featured title
  (The Relic Order), a placeholder card for future titles, and an email sign-up.
- `assets/images/site/` — book art copied from `matt-haag-author-site`.
- The nav and footer link out to `relicorderbook.com` (the dedicated Relic Order / Matt Haag
  site) and `spartacusdesign.com` (Matt's art business). Update those links if either domain
  changes.
- The newsletter form posts to the same MailerLite list used on the Relic Order site.

## Preview locally

```
powershell -ExecutionPolicy Bypass -File .\serve.ps1
```

Then open http://localhost:5502/ (a different port from spartacusdesign-site's 5501, so both
can run at once).

## Deploy to Netlify

Same pattern as `spartacusdesign-site`: push to a new GitHub repo, import into Netlify
(publish directory `.`, no build command — already set in `netlify.toml`), then point
**haaghousepress.com** at it via Netlify's domain settings (add A/CNAME records at your
registrar, or delegate DNS to Netlify).

## As the catalog grows

Replace the "In the works" placeholder card in the Titles section with a real `book-teaser`
block (copy the Relic Order one as a template) for each new release.

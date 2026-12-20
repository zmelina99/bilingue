# Backlog

From the project audit of 2026-12-20.

## Pre-launch concerns

- [ ] **Privacy policy (Datenschutzerklärung) and Impressum.** The contact form collects personal data and sends it via Resend (US provider); the Swiss nDSG requires a privacy notice. The only "Datenschutz" text today is a clause in the AGB. Needs content from or approval by the client.
- [ ] **Usage rights for logos and artwork.** Confirm permission to show the 11 client logos (trademarks). Verify the licence of every artwork; `src/assets/art/cubism-and-mind.png` has no recorded source.
- [ ] **Repo weight.** `.git` is ~62 MB: `design-assets/` (incl. a 20 MB TIFF) and 3–6 MB source images in `src/assets/art/` are committed. Downscale the source images; move or untrack the design assets.
- [ ] **Housekeeping.**
  - Fix the 10 ESLint unused-variable warnings (mostly `ServiceModal.tsx`, `ServicePage.tsx`).
  - Replace the default Next.js README with a project README.
  - Contact-form rate limit is in-memory and resets per serverless instance; use a shared store if spam grows.
  - Decide on hosting.

## SEO gaps

- [ ] **Social preview image.** No `og:image` on any page; shared links show no picture. Also add `og:url`, `og:siteName`, `og:locale`, `og:type`.
- [ ] **Home meta description (not visible on the page).** New 157-character text set on 2026-12-20. Waiting on the client's approval.
  - Stored in: `src/dictionaries/de.json` → `meta.description`
  - Text to approve:
    > Deutsch- und Französischunterricht im Aeugstertal oder online. Lektorat und Korrektorat für Unternehmen, Verlage und Abschlussarbeiten. Perfekt zweisprachig.
- [ ] **More text on service pages (nice to have).** Each standalone page already has ~60–80 extra words (`pageText`). The plan was 200–500 per service; more in her own words would help, especially the Lektorat pages. Waiting on the client.
- [ ] **Root redirect is temporary.** `/` → `/de` returns 307 (`src/proxy.ts`); use a permanent 308/301.
- [ ] **Incomplete structured data.** `ProfessionalService` has no `logo`/`image`, no `sameAs` (Google Business Profile) and no `geo`.
- [ ] **Brand name in FR/EN.** `fr.json` / `en.json` still use "Bilingue · Sprachcoaching & Lektorat" instead of "Bilingue. Sprachen & mehr".
- [ ] **Launch tasks.**
  - Set `SITE_INDEXING=true` and `NEXT_PUBLIC_SITE_URL` in production.
  - Create the Google Business Profile.
  - Connect Google Search Console and submit `/sitemap.xml`.
  - Test structured data in Google's Rich Results Test.

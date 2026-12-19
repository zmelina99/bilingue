# SEO implementation (technical)

No page wording was changed. Everything below is structure, metadata and markup.

## What was done
1. **One URL per service.** Six new pages: `/de/sprachcoaching/{deutschunterricht, franzoesischunterricht, konversationskurse}` and `/de/lektorat/{korrektorat, lektorat, abschlussarbeiten}`. They show exactly the text of the existing "Mehr erfahren" dialogs.
2. **The dialogs now use those URLs.** Clicking "Mehr erfahren" opens the dialog and the address bar shows the service URL. Back closes it, Forward reopens it, reload or a shared link opens the full page. The trigger is a real link, so Google can follow it (it was a button before).
3. **Per-page metadata.** Title, description and canonical URL for every service page (title = service name + section, description = the card's existing text). Added to the existing hreflang setup.
4. **Sitemap.** The six service URLs were added (German only; fr/en stay `noindex`).
5. **Structured data (JSON-LD).** `ProfessionalService` on every page (name, address, phone, e-mail, owner, languages, area served: Aeugstertal and Affoltern am Albis). `Service` and `BreadcrumbList` on each service page. Facts from the manuscript only: no prices, reviews or opening hours.
6. **Landing-page feel.** Each service page now has: the text, two buttons ("Offerte anfragen"/"Unterricht buchen" and "Weitere Angebote", the latter back to the section overview), links to the sibling services, "Über mich", clients (Lektorat only), "Tarife" and the contact form.
7. **More text per service.** Add paragraphs to `details.paragraphs` in `src/dictionaries/de.json` (courses.offer.items / editing.services.items). They show on the page and in the dialog.

## Where
- `src/data/services.ts`: slugs and artwork per service (one place to edit).
- `src/components/ServicePage.tsx` and the `[service]` routes: the standalone pages. `RatesSection` and `ClientsSection` are shared with the section pages.
- `src/components/ServiceModal.tsx`: link trigger and URL/Back handling.
- `src/lib/structured-data.ts`, `src/components/JsonLd.tsx`: structured data.
- `src/lib/site.ts`: sitemap paths.

## Not done on purpose
- Existing `keywords` meta tags left in place. Google ignores them; they are harmless.
- Section titles ("Sprachcoaching", "Lektorat") and the home title unchanged. New wording needs the client's approval (see questions).
- Section URLs are `/sprachcoaching` and `/lektorat` (renamed from `/courses` and `/editing`). No redirects: the site was not live.
- fr/en service pages return 404 until those texts are translated.

## Before launch
- Set `SITE_INDEXING=true` and `NEXT_PUBLIC_SITE_URL` in production (currently noindex everywhere).
- Create a Google Business Profile; connect Google Search Console and submit `/sitemap.xml`.
- Test the structured data in Google's Rich Results Test.

## Questions for the client
1. **Local terms:** "Affoltern am Albis" and "Aeugst am Albis" appear nowhere in the visible text, only "Aeugstertal". May we add one sentence naming where she teaches (and online)? Is Aeugst am Albis part of the area?
2. **Missing keywords:** Nachhilfe, Privatunterricht, Wortschatz and Diplomarbeit are not in the visible text. Does she want them in the service texts? Proposed wording to be approved by her.
3. **Longer texts:** each service has one short paragraph (about 60–100 words). Each now has its own page; ~150–300 words per service would help it rank. Can she write more (for example, typical questions, who it suits, how a first lesson works)?
4. **Page titles:** proposals, for approval: "Sprachcoaching – Deutsch- und Französischunterricht im Aeugstertal" and "Lektorat – Korrektorat und Lektorat von Abschlussarbeiten".
5. **Typo:** "richten sich alle, die" should read "richten sich an alle, die" (Konversationskurse).
6. **Priority language:** the home page leads with "Deutsch und Französisch". Is German the main service? The keyword list also puts Deutsch first.
7. **Einbürgerung, Expats, ZAP, Matura** appear only inside the Deutschunterricht text. Are they important enough to get their own pages later?
8. **Contact details:** confirm the phone and mobile numbers, the address, and whether she wants them public in search results (Google can show them).
9. **Reviews:** does she have client or student testimonials she can use? They help local ranking.
10. **Google Business Profile:** who creates it, and does she want her home address shown or hidden (service-area business)?
11. **Translations:** will French and English versions come, and when? They stay hidden from Google until then.

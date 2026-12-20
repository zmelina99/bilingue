# SEO implementation (technical)

No page wording was changed. Everything below is structure, metadata and markup.

## What was done
1. **One URL per service.** Six new pages: `/de/sprachcoaching/{deutschunterricht, franzoesischunterricht, konversationskurse}` and `/de/lektorat/{korrektorat, lektorat, abschlussarbeiten}`. They show exactly the text of the existing "Mehr erfahren" dialogs.
2. **The dialogs now use those URLs.** Clicking "Mehr erfahren" opens the dialog and the address bar shows the service URL. Back closes it, Forward reopens it, reload or a shared link opens the full page. The trigger is a real link, so Google can follow it (it was a button before).
3. **Per-page metadata.** Title, description and canonical URL for every service page (title = service name + section, description = the card's existing text). Added to the existing hreflang setup.
4. **Sitemap.** The six service URLs were added (German only; fr/en stay `noindex`).
5. **Structured data (JSON-LD).** `ProfessionalService` on every page (name, address, phone, e-mail, owner, languages, area served: Aeugstertal and Affoltern am Albis). `Service` and `BreadcrumbList` on each service page. Facts from the manuscript only: no prices, reviews or opening hours.
6. **Landing-page feel.** Each service page has: the text, two buttons (request, and the section name, "Sprachcoaching" or "Lektorat", back to the section overview), "Tarife" and the contact form. No "Über mich", clients or sibling links: those stay on the section pages.
7. **Standalone-only text.** Each service has a `pageText` field in `src/dictionaries/de.json` (courses.offer.items / editing.services.items): one or two paragraphs (plus optional `bullets`) shown only on the standalone page, directly after her text and without headings, so the page reads as one text. It adds the main keyword in the first sentence, 2-4 supporting terms, and the local place names on the Sprachcoaching pages only. `body` and `details.paragraphs` (the manuscript text, also shown in the dialog and on the section pages) are untouched. The text needs her review.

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

## Open points for the client
1. **Extra text per service** (200-500 words, unique per page): she adds paragraphs after the existing ones, in `details.paragraphs` in `de.json`. Optional short subheadings.
2. **Approve wording:** the page titles (tab/Google text).
3. **Local terms, in visible text:** one sentence on each Sprachcoaching service page (Aeugstertal, Affoltern am Albis, online); next to "Sprachunterricht im Aeugstertal." on the section page; one short line in the contact section or footer. Aeugst am Albis, Affoltern am Albis and Aeugstertal are named in the Sprachcoaching service texts (lessons in Aeugstertal or online).
4. **Missing keywords:** Nachhilfe, Privatunterricht, Wortschatz, Diplomarbeit, used naturally in the matching service texts.
5. **Typo:** fixed ("richten sich an alle, die", Konversationskurse).
6. **Einbuergerung, Expats, ZAP, Matura:** only inside the Deutschunterricht text. Own pages later?
7. **Google Business Profile:** who sets it up, and show or hide the home address (service-area business)?

Out of scope for now: French and English versions.

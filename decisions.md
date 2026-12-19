# Decisions

Design, content and technical decisions for the Bilingue website, as made so far.

## Content

- **Source of truth:** the German manuscripts (`Manus_Website.docx`, then `Manus_Website (1).docx`). All text is used word for word.
- **Quirk kept as in the manuscript:** "richten sich alle, die" in Konversationskurse. Still to confirm with the client.
- **Languages:** only German is live. French and English fall back to German text. They are `noindex` and left out of the sitemap and hreflang. The language switcher is hidden (`SHOW_LANGUAGE_SWITCHER = false` in `Header.tsx`). Re-enable once translations exist.
- **Terms (AGB):** one page with two sections (Sprachcoaching, Lektorat). `((???))` markers from the manuscript are omitted.
- **Landing page:** no owner name in the hero. Headline is "Coaching in Deutsch und Französisch, Lektorat von Abschlussarbeiten."

## Brand and logo

- Name line: "Bilingue. Sprachen & mehr", Caladea Bold, 20px. Owner line below: Danielle Lerch Süess, uppercase, 10px, 6px margin-top, shown at every screen size.
- Caladea was chosen to match the reference image of a bold serif logo.
- Headings and body use Cormorant Garamond and Source Sans 3.

## Navigation

- Header: only Sprachcoaching and Lektorat. "Über mich" and "AGB" are not in the header.
- Footer copyright: "© Bilingue. Sprachen & mehr".

## Layout

- Hero images swapped: the black-and-white reading child is on Lektorat, the Dewing painting on Sprachcoaching.
- Lektorat "Meine Leistungen" uses the same image cards and modals as Sprachcoaching.
- Section subtitles span the full width of the page.
- Rates: title and description on the left, prices on the right. Group headings (Einzelunterricht, Gruppenunterricht) come from rows with an empty value.
- About me ("Über mich"): two paragraphs, text vertically centred next to the photo, no name or role caption, photo with the same corner radius as other images.
- Lektorat page order: Hero, Services, About me, Clients (white), Rates (beige), Contact.

## Clients

- The 11 clients highlighted in the manuscript are the featured ones, shown as logos. The rest appear as text in an alphabetical list behind "Alle Kunden anzeigen".
- Slider: auto-advances one way only (never rewinds), pauses on hover, focus and reduced motion, has prev/next arrows, 4 logos per view on desktop and 3 on mobile.
- Logos are grey by default and show colour on hover. The six missing logos were downloaded with the user's approval (Wikimedia Commons, du-magazin.com, migros-engagement.ch).

## Contact section

- The lake painting covers the whole section at reduced opacity.
- Desktop: the form is as wide as the heading "Ich freue mich über Ihr Interesse an meinen Leistungen." (651px), starting at the same left edge. The details sit on the right, ending at the header Kontakt button's right edge, with the first line level with the heading.
- Fields: the label is the placeholder; on focus or input it moves to the top inside the box.
- Service field: a custom dropdown (button plus listbox, hidden input carries the value), not the native select. Keyboard and screen reader support included.
- Details spacing: 2px between a label and its content, 8px between a value and the next label, WhatsApp link 2px below the mobile number.
- Details order: address, E-Mail, Mobil, Telefon. On mobile the address is in the left column and E-Mail, Mobil (with WhatsApp), Telefon in the right.

## Technical

- Next.js app router with a `[lang]` segment. Dictionaries in `src/dictionaries`; fr/en are merged over German.
- Tailwind v4 with custom variants for the form (`cf-float`, `cf-focus`, `cf-hover`, `cf-invalid`, `cf-filled`).
- All enabled buttons show a pointer cursor (global rule in `globals.css`). A disabled submit button keeps its wait cursor.
- Checks run after changes: `npx tsc --noEmit`. A full `npm run build` was last run after the first large batch of changes.

## Resolved

- Gymnasialstufe appeared twice in the Einzelunterricht rates. The 90-minute option (CHF 120.–/90 Min.) was removed from the rates; the 60-minute row (CHF 90.–/60 Min.) stays. The AGB text still mentions 90 minutes for Gymnasialstufe; not changed.

## Open questions

- The "richten sich alle" wording in Konversationskurse.
- Whether to translate French and English, and when.
- Whether the manuscript's phone layout (both numbers on one line) should be mirrored.

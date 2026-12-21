import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ButtonLink from "@/components/ButtonLink";
import ContactSection from "@/components/ContactSection";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import RatesSection from "@/components/RatesSection";
import { sectionSegment, serviceSections, servicePath, type ServiceSection } from "@/data/services";
import { getDictionary, getLocale } from "@/lib/dictionaries";
import { alternatesFor } from "@/lib/site";
import { regionText } from "@/data/business";
import { coursesAreaServed, serviceSchema } from "@/lib/structured-data";

// One standalone page per service. It shows the same text as the "Mehr erfahren"
// dialog on the section page; opening the URL directly (or from a search result)
// lands here, opening the dialog from the section page shows the same URL.
async function load(section: ServiceSection, slug: string) {
  const index = serviceSections[section].findIndex((s) => s.slug === slug);
  if (index === -1) notFound();
  const dictionary = await getDictionary();
  const items =
    section === "courses" ? dictionary.courses.offer.items : dictionary.editing.services.items;
  const item = items[index];
  // Untranslated draft locales (fr/en) have no full text for this service yet: no page.
  if (!item?.details) notFound();
  const meta = serviceSections[section][index];
  return { dictionary, item, meta };
}

export const serviceStaticParams = (section: ServiceSection) =>
  serviceSections[section].map(({ slug }) => ({ service: slug }));

export async function serviceMetadata(
  section: ServiceSection,
  slug: string,
): Promise<Metadata> {
  const lang = await getLocale();
  const { dictionary, item } = await load(section, slug);
  // Courses are local: the location goes into the <title> only, not the visible heading.
  const title = section === "courses" ? `${item.title} im Aeugstertal` : item.title;
  return {
    title,
    description: item.body,
    alternates: alternatesFor(lang, servicePath(section, slug)),
    openGraph: { title, description: item.body },
  };
}

export default async function ServicePage({
  section,
  slug,
}: {
  section: ServiceSection;
  slug: string;
}) {
  const lang = await getLocale();
  const { dictionary, item, meta } = await load(section, slug);
  const { header, cta } = dictionary;
  const sectionName = header.nav[section];
  const isCourses = section === "courses";
  const path = servicePath(section, slug);
  // Only some services have bullets, so the JSON-inferred type needs widening.
  const pageText: { paragraphs: string[]; bullets?: string[] } | undefined = item.pageText;

  return (
    <main className={`flex flex-1 flex-col service-page service-page--${section}`}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": serviceSchema({
            lang,
            path,
            name: item.title,
            description: item.body,
            section: sectionName,
            sectionPath: `/${sectionSegment[section]}`,
            ...(isCourses ? { area: coursesAreaServed } : {}),
          }).map(({ "@context": _ctx, ...rest }) => rest),
        }}
      />

      <Hero
        eyebrow={sectionName}
        title={item.title}
        image={meta.image}
        imageAlt={item.imageAlt}
        imageClassName={meta.imageClassName}
        actions={
          <ButtonLink href="#contact" size="lg" arrow>
            {isCourses ? cta.requestLessons : cta.requestEditing}
          </ButtonLink>
        }
      />

      <section className="bg-surface section service-page__content">
        <div className="page-x pt-12 md:pt-12 pb-0!">
          <div className="grid-page items-start">
            <div className="space-y-4 text-justify hyphens-auto md:col-span-8 md:col-start-3 body-text">
              <p className="heading-3 text-center text-balance hyphens-none text-foreground">
                {item.body}
              </p>
              {item.details.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
              {/* Extra text that only the standalone page shows (the dialog keeps the manuscript text).
                  It continues the manuscript text directly: no headings. */}
              {pageText?.paragraphs.map((paragraph, i) => (
                <p key={`page-${i}`}>{paragraph}</p>
              ))}
              {pageText?.bullets && pageText.bullets.length > 0 && (
                <ul className="space-y-2 service-page__list">
                  {pageText.bullets.map((bullet, i) => (
                    <li key={i} className="flex gap-2.5 service-page__list-item">
                      <span
                        aria-hidden
                        className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-primary-800 service-page__bullet"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Two clear next steps: ask for this service, or see the others. */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 service-page__actions">
            <ButtonLink href="#contact" size="md" arrow>
              {isCourses ? cta.requestLessons : cta.requestEditing}
            </ButtonLink>
            <ButtonLink
              href={`/${lang}/${sectionSegment[section]}#${isCourses ? "offer" : "services"}`}
              variant="outline"
              size="md"
              arrow
            >
              {sectionName}
            </ButtonLink>
          </div>
        </div>
      </section>

      <RatesSection section={section} closeToPrevious />

      <ContactSection
        inquiryLabel={isCourses ? cta.requestLessons : cta.requestEditing}
        defaultService={isCourses ? "coaching" : "editing"}
        note={isCourses ? regionText(dictionary.courses.region) : undefined}
      />
    </main>
  );
}

import type { Metadata } from "next";
import ButtonLink from "@/components/ButtonLink";
import ContactSection from "@/components/ContactSection";
import Hero from "@/components/Hero";
import PortraitSection from "@/components/PortraitSection";
import RatesSection from "@/components/RatesSection";
import Section from "@/components/Section";
import ServiceList from "@/components/ServiceList";
import heroArt from "@/assets/art/Thomas_Wilmer_Dewing_-_A_Reading_-_1897.jpg";
import { brand } from "@/data/business";
import { serviceSections } from "@/data/services";
import { getDictionary, getLocale } from "@/lib/dictionaries";
import { slugify } from "@/lib/slug";
import { alternatesFor } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { header, courses } = await getDictionary();

  return {
    title: header.nav.courses,
    description: courses.meta.description,
    keywords: courses.meta.keywords,
    alternates: alternatesFor(lang, "/sprachcoaching"),
    openGraph: {
      title: header.nav.courses,
      description: courses.meta.description,
    },
  };
}

export default async function CoursesPage() {
  const [lang, { header, common, courses, cta }] = await Promise.all([
    getLocale(),
    getDictionary(),
  ]);
  const { offer } = courses;

  // Artwork and page URL per service, in the dictionary's item order
  // (German lessons, French lessons, conversation courses).
  const offerItems = offer.items.map((item, i) => {
    const meta = serviceSections.courses[i];
    if (!meta) return item;
    return { ...item, image: meta.image, href: `/${lang}/sprachcoaching/${meta.slug}` };
  });

  return (
    <main className="flex flex-1 flex-col courses">
      <Hero
        eyebrow={brand.name}
        title={header.nav.courses}
        image={heroArt}
        imageAlt={courses.imageAlt}
        actions={
          <ButtonLink href="#contact" size="lg" arrow className="courses__contact-button">
            {cta.requestLessons}
          </ButtonLink>
        }
        strip={offer.items.map(({ title }) => ({
          label: title,
          href: `#${slugify(title)}`,
        }))}
      />

      <Section
        id="offer"
        eyebrow={offer.title}
        title={offer.headline}
        intro={offer.audience}
        tone="surface"
      >
        <ServiceList
          items={offerItems}
          learnMoreLabel={common.learnMore}
          modal={{
            label: header.nav.courses,
            questionsTitle: offer.modal.questionsTitle,
            cta: offer.modal.cta,
            inquiryLabel: cta.requestLessons,
            closeLabel: common.close,
          }}
          className="md:grid-cols-3 courses__services"
        />
      </Section>

      <PortraitSection />

      <RatesSection section="courses" />

      <ContactSection inquiryLabel={cta.requestLessons} defaultService="coaching" />
    </main>
  );
}

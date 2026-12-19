import type { Metadata } from "next";
import ClientsSection from "@/components/ClientsSection";
import ButtonLink from "@/components/ButtonLink";
import ContactSection from "@/components/ContactSection";
import Hero from "@/components/Hero";
import PortraitSection from "@/components/PortraitSection";
import RatesSection from "@/components/RatesSection";
import Section from "@/components/Section";
import ServiceList from "@/components/ServiceList";
import heroArt from "@/assets/art/SAAM-1971.170_1.jpg";
import { brand } from "@/data/business";
import { serviceSections } from "@/data/services";
import { getDictionary, getLocale } from "@/lib/dictionaries";
import { slugify } from "@/lib/slug";
import { alternatesFor } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { header, editing } = await getDictionary();

  return {
    title: header.nav.editing,
    description: editing.meta.description,
    keywords: editing.meta.keywords,
    alternates: alternatesFor(lang, "/lektorat"),
    openGraph: {
      title: header.nav.editing,
      description: editing.meta.description,
    },
  };
}

export default async function EditingPage() {
  const [lang, { header, common, editing, courses, cta }] = await Promise.all([
    getLocale(),
    getDictionary(),
  ]);
  const { services } = editing;

  // Artwork and page URL per service, in the dictionary's item order
  // (Korrektorat, Lektorat, Abschlussarbeiten).
  const serviceItems = services.items.map((item, i) => {
    // The French/English drafts may list more services than the German page has URLs for.
    const meta = serviceSections.editing[i];
    if (!meta) return item;
    return { ...item, image: meta.image, imageClassName: meta.imageClassName, href: `/${lang}/lektorat/${meta.slug}` };
  });

  return (
    <main className="flex flex-1 flex-col editing">
      <Hero
        eyebrow={brand.name}
        title={header.nav.editing}
        image={heroArt}
        imageAlt={editing.imageAlt}
        imageClassName="object-[50%_50%]"
        actions={
          <ButtonLink href="#contact" size="lg" arrow className="editing__contact-button">
            {cta.requestEditing}
          </ButtonLink>
        }
        strip={services.items.map(({ title }) => ({
          label: title,
          href: `#${slugify(title)}`,
        }))}
      />

      <Section
        id="services"
        eyebrow={services.title}
        title={services.headline}
        intro={services.audience}
        tone="surface"
      >
        <ServiceList
          items={serviceItems}
          learnMoreLabel={common.learnMore}
          modal={{
            label: header.nav.editing,
            questionsTitle: courses.offer.modal.questionsTitle,
            cta: courses.offer.modal.cta,
            inquiryLabel: cta.requestEditing,
            closeLabel: common.close,
          }}
          className="md:grid-cols-3 editing__service-list"
        />
      </Section>

      <PortraitSection />

      {/* Trust proof follows the portrait, as in the manuscript. */}
      <ClientsSection />

      <RatesSection section="editing" />

      <ContactSection inquiryLabel={cta.requestEditing} defaultService="editing" />
    </main>
  );
}

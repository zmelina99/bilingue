import type { Metadata } from "next";
import Clients from "@/components/Clients";
import ArrowLink from "@/components/ArrowLink";
import ButtonLink from "@/components/ButtonLink";
import ContactSection from "@/components/ContactSection";
import Hero from "@/components/Hero";
import PortraitSection from "@/components/PortraitSection";
import RatesList from "@/components/RatesList";
import Section from "@/components/Section";
import ServiceList from "@/components/ServiceList";
import TermsSection from "@/components/TermsSection";
import heroArt from "@/assets/art/SAAM-1971.170_1.jpg";
import korrektoratArt from "@/assets/art/mucha-reading.jpg";
import lektoratArt from "@/assets/art/Thomas_Wilmer_Dewing_-_A_Reading_-_1897.jpg";
import abschlussArt from "@/assets/art/library.jpg";
import {
  allClients,
  brand,
  featuredClientIds,
  featuredClients,
} from "@/data/business";
import { getDictionary, getLocale } from "@/lib/dictionaries";
import { slugify } from "@/lib/slug";
import { alternatesFor } from "@/lib/site";

const sortByName = <T extends { name: string }>(list: T[]) =>
  [...list].sort((a, b) => a.name.localeCompare(b.name, "de"));

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { header, editing } = await getDictionary();

  return {
    title: header.nav.editing,
    description: editing.meta.description,
    keywords: editing.meta.keywords,
    alternates: alternatesFor(lang, "/editing"),
    openGraph: {
      title: header.nav.editing,
      description: editing.meta.description,
    },
  };
}

export default async function EditingPage() {
  const { header, common, editing, courses, cta } = await getDictionary();
  const { clients: clientsText, services, rates } = editing;

  // Artwork per service, in the dictionary's item order
  // (Korrektorat, Lektorat, Abschlussarbeiten).
  const serviceArt = [
    { image: korrektoratArt, imageClassName: "object-[50%_32%]" },
    { image: lektoratArt, imageClassName: "object-[50%_40%]" },
    { image: abschlussArt, imageClassName: "object-[60%_50%]" },
  ];
  const serviceItems = services.items.map((item, i) => ({ ...item, ...serviceArt[i] }));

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
      <section
        id="clients"
        aria-label={clientsText.title}
        className="scroll-mt-16 editing__clients"
      >
        <div className="page-x pt-4 pb-3 md:pt-5">
          <Clients
            heading={clientsText.title}
            featured={sortByName(featuredClients)}
            others={sortByName(
              allClients.filter(
                (c) => !(featuredClientIds as readonly string[]).includes(c.id),
              ),
            )}
            showAllLabel={clientsText.showAll}
            showLessLabel={clientsText.showLess}
            externalLabel={clientsText.external}
            previousLabel={clientsText.previous}
            nextLabel={clientsText.next}
          />
        </div>
      </section>

      <Section
        id="rates"
        title={rates.title}
        tone="surface"
        aside={<RatesList rows={rates.rows} />}
      >
        <p className="font-sans max-md:leading-[1.6] editing__rates-intro">{rates.intro}</p>
        <p className="font-sans text-sm max-md:leading-[1.6] editing__rates-note">{rates.note}</p>
        <p className="editing__rates-cta">
          <ArrowLink href="#contact">{cta.requestEditing}</ArrowLink>
        </p>
      </Section>

      <TermsSection which="editing" />

      <ContactSection inquiryLabel={cta.requestEditing} defaultService="editing" />
    </main>
  );
}

import type { Metadata } from "next";
import ClientsSection from "@/components/ClientsSection";
import ContactSection from "@/components/ContactSection";
import ServiceIntro from "@/components/ServiceIntro";
import PortraitSection from "@/components/PortraitSection";
import RatesSection from "@/components/RatesSection";
import ServiceList from "@/components/ServiceList";
import { serviceSections } from "@/data/services";
import { getDictionary, getLocale } from "@/lib/dictionaries";
import { alternatesFor } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { editing } = await getDictionary();

  return {
    title: editing.meta.title,
    description: editing.meta.description,
    alternates: alternatesFor(lang, "/lektorat"),
    openGraph: {
      title: editing.meta.title,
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
      <ServiceIntro
        id="services"
        eyebrow={services.title}
        title={services.headline}
        titleRest={services.headlineRest}
        intro={services.audience}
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
      </ServiceIntro>

      <PortraitSection />

      {/* Trust proof follows the portrait, as in the manuscript. */}
      <ClientsSection />

      <RatesSection section="editing" plain />

      <ContactSection inquiryLabel={cta.requestEditing} defaultService="editing" />
    </main>
  );
}

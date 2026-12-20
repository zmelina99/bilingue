import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import ServiceIntro from "@/components/ServiceIntro";
import PortraitSection from "@/components/PortraitSection";
import RatesSection from "@/components/RatesSection";
import ServiceList from "@/components/ServiceList";
import { regionText } from "@/data/business";
import { serviceSections } from "@/data/services";
import { getDictionary, getLocale } from "@/lib/dictionaries";
import { alternatesFor } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { courses } = await getDictionary();

  return {
    title: courses.meta.title,
    description: courses.meta.description,
    alternates: alternatesFor(lang, "/sprachcoaching"),
    openGraph: {
      title: courses.meta.title,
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
      <ServiceIntro
        id="offer"
        eyebrow={offer.title}
        title={offer.headline}
        intro={offer.audience}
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
        <p className="body-text mt-10 max-w-3xl courses__region">{regionText(courses.region)}</p>
      </ServiceIntro>

      <PortraitSection />

      <RatesSection section="courses" />

      <ContactSection inquiryLabel={cta.requestLessons} defaultService="coaching" />
    </main>
  );
}

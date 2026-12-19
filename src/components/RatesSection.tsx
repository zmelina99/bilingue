import ArrowLink from "@/components/ArrowLink";
import RatesList from "@/components/RatesList";
import Section from "@/components/Section";
import { getDictionary } from "@/lib/dictionaries";

// "Tarife": identical on a section page and on each of its service pages.
export default async function RatesSection({
  section,
  closeToPrevious,
}: {
  section: "courses" | "editing";
  closeToPrevious?: boolean;
}) {
  const { courses, editing, cta } = await getDictionary();
  const rates = section === "courses" ? courses.rates : editing.rates;
  const label = section === "courses" ? cta.requestLessons : cta.requestEditing;

  return (
    <Section
      id="rates"
      title={rates.title}
      tone="surface"
      aside={<RatesList rows={rates.rows} />}
      closeToPrevious={closeToPrevious}
    >
      <p className={`font-sans max-md:leading-[1.6] ${section}__rates-intro`}>{rates.intro}</p>
      <p className={`font-sans text-sm max-md:leading-[1.6] ${section}__rates-note`}>{rates.note}</p>
      <p className={`${section}__rates-cta`}>
        <ArrowLink href="#contact">{label}</ArrowLink>
      </p>
    </Section>
  );
}

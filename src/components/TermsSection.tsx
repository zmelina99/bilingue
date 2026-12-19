import Section from "@/components/Section";
import { getDictionary } from "@/lib/dictionaries";

// The AGB of one half of the business, shown on that half's own page
// (anchor: #agb; the footer links to it).
export default async function TermsSection({
  which,
}: {
  which: "courses" | "editing";
}) {
  const { common, terms } = await getDictionary();
  const block = terms[which];

  return (
    <Section id="agb" eyebrow={block.title} title={common.termsSubtitle}>
      <div className="max-w-3xl space-y-8 terms__sections">
        {block.sections.map((section) => (
          <section key={section.title} className="terms__section">
            <h3 className="heading-4 terms__heading">{section.title}</h3>
            <div className="mt-2 space-y-3 text-foreground/70 terms__body">
              {section.paragraphs.map((p) => (
                <p key={p} className="terms__paragraph">{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Section>
  );
}

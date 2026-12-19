import type { Metadata } from "next";
import Section from "@/components/Section";
import { getDictionary, getLocale } from "@/lib/dictionaries";
import { slugify } from "@/lib/slug";
import { alternatesFor } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { common } = await getDictionary();

  return {
    title: common.termsSubtitle,
    alternates: alternatesFor(lang, "/terms"),
    openGraph: {
      title: common.termsSubtitle,
    },
  };
}

// One AGB per half of the business, one after the other (anchors: #sprachcoaching, #lektorat).
export default async function TermsPage() {
  const { common, terms } = await getDictionary();
  const blocks = [terms.courses, terms.editing];

  return (
    <main className="flex flex-1 flex-col terms">
      {blocks.map((block, i) => (
        <Section
          key={block.title}
          id={slugify(block.title)}
          eyebrow={block.title}
          title={common.termsSubtitle}
          tone={i === 0 ? "plain" : "surface"}
        >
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
      ))}
    </main>
  );
}

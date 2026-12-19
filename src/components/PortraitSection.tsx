import MediaImage from "@/components/MediaImage";
import portrait from "@/assets/brand/portrait.jpg";
import { getDictionary } from "@/lib/dictionaries";

// Identical on the language-coaching and editing pages. Split layout like "Tarife":
// label and photo in columns 1-4; the text from column 6, vertically centred on the section.
export default async function PortraitSection() {
  const { portrait: t } = await getDictionary();

  return (
    <section
      id="portrait"
      aria-labelledby="portrait-title"
      className="scroll-mt-16 border-t border-primary-800/20 portrait"
    >
      <div className="page-x section-y grid-page items-start max-md:block max-md:pb-12 portrait__inner">
        <div className="max-md:contents md:col-span-4 portrait__intro">
          <h2 id="portrait-title" className="eyebrow text-primary-800 portrait__title">
            {t.title}
          </h2>
          <figure className="max-md:float-right max-md:mt-1 max-md:mb-2 max-md:ml-5 md:mt-6 portrait__figure">
            <div className="w-32 shrink-0 md:w-full md:max-w-72 portrait__photo">
              <MediaImage
                src={portrait}
                alt={t.imageAlt}
                sizes="(min-width: 768px) 288px, 128px"
                className="aspect-[4/5] rounded-lg portrait__image"
              />
            </div>
          </figure>
        </div>

        <div className="max-md:mt-4 md:col-span-7 md:col-start-6 md:self-center portrait__text">
          <div className="max-w-2xl space-y-5 font-sans text-lg leading-[1.6] font-normal md:text-[1.25rem] portrait__biography">
            {t.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

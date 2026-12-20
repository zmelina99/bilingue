import Image from "next/image";
import lake from "@/assets/art/lake.jpg";
import ContactDetails from "@/components/ContactDetails";
import ContactForm from "@/components/ContactForm";
import { contact } from "@/data/business";
import type { Service } from "@/lib/contact-form";
import { getDictionary, getLocale } from "@/lib/dictionaries";
import { CONTACT_SECTION_ID } from "@/lib/contact-anchor";

// Identical on every service page. All contact CTAs point to this whole
// section (#contact); ContactForm scrolls to it and focuses it.
export default async function ContactSection({
  inquiryLabel,
  defaultService,
  note,
}: {
  /** Short CTA label (e.g. "Unterricht anfragen"); falls back to the email address. */
  inquiryLabel?: string;
  /** Service preselected in the form; omit to leave it unselected. */
  defaultService?: Service;
  /** Small print under the form, e.g. the towns served (local SEO). */
  note?: string;
}) {
  const [lang, { contact: t, contactForm }] = await Promise.all([
    getLocale(),
    getDictionary(),
  ]);

  return (
    <section
      id={CONTACT_SECTION_ID}
      tabIndex={-1}
      aria-labelledby="contact-title"
      className="relative isolate -scroll-mt-1 overflow-hidden bg-surface outline-none contact"
    >
      {/* The lake artwork covers the whole section, softened so text and form
          stay easy to read. */}
      <Image
        src={lake}
        alt={t.imageAlt}
        fill
        sizes="100vw"
        className="-z-10 object-cover object-[50%_40%] opacity-55 contact__image"
      />

      <div className="page-x pt-20 pb-6 md:pt-24 contact__content">
        <h2
          id="contact-title"
          className="eyebrow text-primary-800 contact__title"
        >
          {t.title}
        </h2>

        <p className="heading-3 mt-3 max-w-[750px] contact__body">
          {t.body}
        </p>
      </div>

      <div className="relative flow-root contact__form-area">
        <div className="relative page-x pt-4 pb-12 md:pb-16 lg:pb-20 contact__layout">
          {/* Desktop: the form spans exactly the heading text above it (651px, from
              the page edge to where the heading ends); the details end at the
              page's right edge, in line with the header's contact button. */}
          <div className="w-full">
            <ContactForm
              t={contactForm}
              lang={lang}
              email={contact.email}
              defaultService={defaultService}
              aside={<ContactDetails />}
            />
          </div>
          {note && (
            <p className="mt-8 max-w-3xl text-sm leading-relaxed text-foreground/85 contact__note">
              {note}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

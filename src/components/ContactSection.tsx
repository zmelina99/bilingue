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
}: {
  /** Short CTA label (e.g. "Unterricht anfragen"); falls back to the email address. */
  inquiryLabel?: string;
  /** Service preselected in the form; omit to leave it unselected. */
  defaultService?: Service;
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
          className="text-[0.6875rem] font-bold tracking-[0.2em] uppercase text-primary-800 contact__title"
        >
          {t.title}
        </h2>

        <p className="mt-3 max-w-[750px] font-title text-[1.5rem] leading-[1.3] text-foreground md:text-[1.875rem] contact__body">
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
        </div>
      </div>
    </section>
  );
}

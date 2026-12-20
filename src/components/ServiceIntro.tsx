import Image from "next/image";
import type { ReactNode } from "react";

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  /** Optional second part of the title, shown in the body text colour. */
  titleRest?: string;
  intro: string;
  /** Content shown under the header (the service list). */
  children: ReactNode;
};

// Page header for the Lektorat / Sprachcoaching landing pages: eyebrow, title
// and subtitle beside the iris sprig, with the service list below on the same
// surface band. The title is the page's <h1>.
export default function ServiceIntro({
  id,
  eyebrow,
  title,
  titleRest,
  intro,
  children,
}: Props) {
  return (
    <section
      id={id}
      className="relative scroll-mt-16 overflow-hidden bg-surface service-intro"
    >
      <div className="page-x section-y max-md:pt-1! max-md:pb-8! service-intro__inner">
        <div className="relative pt-10 md:pt-0 lg:static service-intro__header">
          {/* Desktop: sprig sits against the viewport right edge (positioned against the section). */}
          <Image
            src="/iris-sprig.png"
            alt=""
            aria-hidden="true"
            width={1024}
            height={1536}
            sizes="360px"
            className="pointer-events-none absolute top-2 -right-4 hidden h-48 w-auto -scale-x-100 select-none lg:block service-intro__sprig"
          />
          {/* Phones: small mirrored sprig above the title, top right. */}
          <Image
            src="/iris-sprig.png"
            alt=""
            aria-hidden="true"
            width={1024}
            height={1536}
            sizes="140px"
            className="pointer-events-none absolute -top-4 -right-6 h-24 w-auto -scale-x-100 select-none md:hidden service-intro__sprig service-intro__sprig--mobile"
          />
          <div className="relative z-10">
            <p className="eyebrow text-primary-800 service-intro__eyebrow">
              {eyebrow}
            </p>
            <h1 className="heading-2 mt-3 text-foreground service-intro__title">
              {title}
              {titleRest && <span className="text-foreground"> {titleRest}</span>}
            </h1>
            <p className="body-text mt-4 md:mt-5 service-intro__text">
              {intro}
            </p>
          </div>
        </div>
        <div className="mt-8 md:mt-12 service-intro__content">{children}</div>
      </div>
    </section>
  );
}

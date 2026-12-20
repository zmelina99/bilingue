import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import MediaImage from "@/components/MediaImage";

type Props = {
  eyebrow?: string;
  title: string;
  actions?: ReactNode;
  image: StaticImageData;
  imageAlt: string;
  imageClassName?: string;
  /** Quick links shown under the hero. */
  strip?: { label: string; href: string }[];
};

export default function Hero({
  eyebrow,
  title,
  actions,
  image,
  imageAlt,
  imageClassName,
  strip,
}: Props) {
  return (
    <section className="bg-surface hero">
      {/* Contemporary Literary: text left, artwork right on desktop;
          on mobile the title leads and the artwork follows. */}
      <div className="page-x grid-page relative items-center section-y pt-8! md:pt-10! pb-0! gap-y-8 md:gap-y-0 hero__inner">
        {/* Decorative Art Nouveau iris sprig (transparent PNG) growing
            diagonally from the bottom-left corner. Absolutely positioned and
            bottom-anchored, sized by height so the tallest bloom reaches near
            the top without affecting the hero height. Proportions preserved
            (width auto); hidden below lg where the margin is too narrow
            (phones get their own copy beside the painting, see below). */}
        <Image
          src="/iris-sprig.png"
          alt=""
          aria-hidden="true"
          width={1024}
          height={1536}
          sizes="360px"
          className="pointer-events-none absolute top-2 left-0 hidden h-48 w-auto select-none lg:block hero__sprig"
        />

        {/* Hero text — left column on desktop, first on mobile.
            At lg+ a left pad clears the full width of the diagonal sprig so the
            text never overlaps it. */}
        <div className="@container md:col-span-6 md:col-start-1 md:row-start-1 relative z-10 lg:col-span-6 lg:pl-20 hero__content">
          {/* Phones: small mirrored sprig above the title, top right (as on the section pages). */}
          <Image
            src="/iris-sprig.png"
            alt=""
            aria-hidden="true"
            width={1024}
            height={1536}
            sizes="140px"
            className="pointer-events-none absolute -top-4 -right-6 h-24 w-auto -scale-x-100 select-none md:hidden hero__sprig hero__sprig--mobile"
          />
          {eyebrow && <p className="eyebrow text-primary-800 hero__eyebrow">{eyebrow}</p>}

          <h1 className={`${eyebrow ? "mt-3" : ""} heading-2 text-[length:min(3rem,9cqw)]! text-balance [hyphens:none] [overflow-wrap:break-word] hero__title`}>
            {title}
          </h1>

          <div
            aria-hidden
            className="mt-6 h-px w-16 bg-primary-800 hero__divider"
          />
          {actions && <div className="mt-8 hero__actions">{actions}</div>}
        </div>

        {/* Hero illustration — right column on desktop, below on mobile */}
        <div className="relative motion-safe:animate-hero-in md:col-span-6 md:col-start-7 md:row-start-1 md:flex md:items-center md:self-stretch hero__media">
          <div className="w-full max-w-[26rem] md:ml-auto hero__frame">
            <MediaImage
              src={image}
              alt={imageAlt}
              preload
              still
              sizes="(min-width: 768px) 26rem, 100vw"
              className="aspect-[3/2] w-full hero__image"
              imageClassName={imageClassName}
              borderRadius
            />
          </div>
        </div>
      </div>

      {/*  TODO Optional quick links */}
      {/* {strip && strip.length > 0 && (
        <nav className="page-x">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 border-t border-foreground/15 py-6 md:gap-x-10 lg:grid lg:auto-cols-fr lg:grid-flow-col lg:gap-0">
            {strip.map(({ label, href }) => (
              <li
                key={href}
                className="lg:border-l lg:border-foreground/15 lg:pr-4 lg:pl-8 lg:first:border-l-0 lg:first:pl-0"
              >
                <a
                  href={href}
                  className="text-lg font-semibold transition-colors duration-200 hover:text-primary-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground md:text-xl xl:text-2xl"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )} */}
    </section>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import ArrowLink from "@/components/ArrowLink";
import ButtonLink from "@/components/ButtonLink";
import Header from "@/components/Header";
import library from "@/assets/art/library.jpg";
import { getDictionary, getLocale } from "@/lib/dictionaries";
import { alternatesFor } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { meta } = await getDictionary();

  return {
    title: { absolute: meta.title },
    description: meta.description,
    alternates: alternatesFor(lang, ""),
    openGraph: { title: meta.title, description: meta.description },
  };
}

// One-screen landing page: a single choice between the two halves of the business.
export default async function Home() {
  const lang = await getLocale();
  const { hero, header, cta, contactForm } = await getDictionary();

  return (
    <div className="flex min-h-dvh flex-col bg-surface home">
      <Header contactHref={`/${lang}/sprachcoaching#contact`} className="bg-surface home__header" />
      <main className="relative isolate flex flex-1 flex-col md:overflow-hidden home__main">
        <section className="page-x grid-page flex-1 content-start items-center py-6 max-md:gap-y-0 max-md:pb-12 sm:py-8 md:content-center home__hero">
          {/* Phones: title, service choices, artwork, then the longer text.
              From md up the order is title, text, choices (see `order-*`).
              Below md this wrapper is display: contents, so its children and
              the single artwork <figure> share one column ordered by `order-*`. */}
          <div className="flex flex-col max-md:contents md:col-span-7 home__content">
            <h1 className="order-2 heading-1 text-[1.875rem]! min-[400px]:text-[2.25rem]! sm:text-[2.75rem]! lg:text-[3.5rem]! 2xl:text-[4rem]! text-balance hyphens-auto wrap-break-word home__title">
              {hero.title}{" "}
              <span className="text-primary-800 home__title-accent">
                {hero.accent}
              </span>
            </h1>

            <div className="order-3 mt-5 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4 md:order-5 md:mt-10 home__actions">
              <ButtonLink
                href={`/${lang}/sprachcoaching`}
                size="lg"
                arrow
                className="home__action home__action--courses"
              >
                {header.nav.courses}
              </ButtonLink>
              <ButtonLink
                href={`/${lang}/lektorat`}
                variant="outline"
                size="lg"
                arrow
                className="home__action home__action--editing"
              >
                {header.nav.editing}
              </ButtonLink>
            </div>

            <p className="order-5 mt-5 max-w-2xl text-[1.25rem] leading-relaxed text-foreground/80 sm:mt-6 md:order-4 home__body">
              {hero.body}
            </p>
            <p className="order-6 mt-4 text-[1.125rem] md:order-4 home__contact-cta">
              <ArrowLink href={`/${lang}/sprachcoaching#contact`} className="font-normal">
                {cta.contactDanielle}
              </ArrowLink>
            </p>
          </div>

          {/* One artwork for every width (one download): natural aspect on
              phones, a cropped frame beside the text from md up. */}
          <figure className="motion-safe:animate-hero-in order-4 mt-6 md:col-span-5 md:col-start-8 md:mt-0 home__figure">
            <div className="relative aspect-[1245/890] overflow-hidden rounded-lg md:aspect-auto md:h-[min(56dvh,32rem)] home__figure-frame">
              <Image
                src={library}
                alt={hero.imageAlt}
                fill
                preload
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-cover object-[60%_50%] home__image"
              />
            </div>
            <figcaption className="mt-3 hidden text-xs text-secondary md:block home__caption">
              Enrique Serra · El artículo de fondo
            </figcaption>
          </figure>
        </section>
      </main>
    </div>
  );
}

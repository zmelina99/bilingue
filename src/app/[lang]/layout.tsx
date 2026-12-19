import type { Metadata } from "next";
import { Caladea, Cormorant_Garamond, Source_Sans_3 } from "next/font/google";
import { lang } from "next/root-params";
import { brand } from "@/data/business";
import JsonLd from "@/components/JsonLd";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getDictionary } from "@/lib/dictionaries";
import { localBusiness } from "@/lib/structured-data";
import { locales } from "@/lib/locales";
import { indexableLocales, isIndexable, siteUrl } from "@/lib/site";
import "../globals.css";

const title = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-cormorant",
});

// Logo lettering: a sturdy bold serif (Cambria-like) for "Bilingue. Sprachen & Mehr".
const logoFont = Caladea({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-logo-face",
});

// Body text: a humanist sans that sits calmly beside Cormorant (variable font,
// one file per style).
const body = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
});

const siteName = `${brand.name}. ${brand.tagline}`;

export async function generateMetadata(): Promise<Metadata> {
  const indexable = isIndexable && indexableLocales.includes(await lang());
  return {
    title: { default: siteName, template: `%s – ${siteName}` },
    metadataBase: new URL(siteUrl),
    // Previews, local builds and untranslated locales stay out of search results (see lib/site.ts).
    robots: indexable ? undefined : { index: false, follow: false },
  };
}

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { meta } = await getDictionary();
  return (
    <html
      lang={await lang()}
      data-scroll-behavior="smooth"
      className={`${title.variable} ${body.variable} ${logoFont.variable} h-full antialiased site`}
    >
      <body className="min-h-full flex flex-col site__body">
        <JsonLd data={localBusiness(await lang(), meta.description)} />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}

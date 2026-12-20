import { brand, contact, serviceRegion } from "@/data/business";
import { siteUrl } from "@/lib/site";

// Facts only: everything here comes from the manuscript (address, contact, owner)
// or from the client (area served). No prices, ratings or opening hours.
export const businessId = `${siteUrl}/#business`;

const areaServed = [
  { "@type": "Place", name: "Aeugstertal" },
  { "@type": "Place", name: "Affoltern am Albis" },
];

// Language coaching is in person at home, for students from the surrounding towns.
export const coursesAreaServed = [
  { "@type": "Place", name: "Aeugstertal" },
  ...serviceRegion.map((name) => ({ "@type": "Place", name })),
];

export const localBusiness = (lang: string, description: string) => ({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": businessId,
  name: `${brand.name}. ${brand.tagline}`,
  url: `${siteUrl}/${lang}`,
  description,
  email: contact.email,
  telephone: [contact.phoneHref.replace("tel:", ""), contact.mobileHref.replace("tel:", "")],
  address: {
    "@type": "PostalAddress",
    streetAddress: contact.street,
    postalCode: contact.city.split(" ")[0],
    addressLocality: contact.city.split(" ").slice(1).join(" "),
    addressCountry: "CH",
  },
  founder: { "@type": "Person", name: brand.owner },
  knowsLanguage: ["de", "fr"],
  areaServed,
});

export const serviceSchema = ({
  lang,
  path,
  name,
  description,
  section,
  sectionPath,
  area = areaServed,
}: {
  lang: string;
  path: string;
  name: string;
  description: string;
  section: string;
  sectionPath: string;
  area?: typeof areaServed;
}) => [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${siteUrl}/${lang}${path}`,
    inLanguage: lang,
    provider: { "@id": businessId },
    areaServed: area,
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: brand.name, item: `${siteUrl}/${lang}` },
      { "@type": "ListItem", position: 2, name: section, item: `${siteUrl}/${lang}${sectionPath}` },
      { "@type": "ListItem", position: 3, name, item: `${siteUrl}/${lang}${path}` },
    ],
  },
];

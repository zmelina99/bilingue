import type { StaticImageData } from "next/image";
import deutschArt from "@/assets/art/klee-black-columns.jpg";
import franzoesischArt from "@/assets/art/monet-water-lilies.jpg";
import konversationArt from "@/assets/art/zandomeneghi-tea.jpg";
import korrektoratArt from "@/assets/art/SAAM-1971.170_1.jpg";
import lektoratArt from "@/assets/art/manet-le-chemin-de-fer.jpg";
import abschlussArt from "@/assets/art/cubism-and-mind.png";

// Each service has its own URL: /{lang}/{section}/{slug}. The order matches the
// items in the dictionary (de.json: courses.offer.items, editing.services.items).
// Slugs are plain ASCII German words, the same in every language.
export type ServiceSection = "courses" | "editing";

type ServiceMeta = {
  slug: string;
  image: StaticImageData;
  imageClassName?: string;
};

export const serviceSections: Record<ServiceSection, ServiceMeta[]> = {
  courses: [
    { slug: "deutschunterricht", image: deutschArt },
    { slug: "franzoesischunterricht", image: franzoesischArt },
    { slug: "konversationskurse", image: konversationArt },
  ],
  editing: [
    { slug: "korrektorat", image: korrektoratArt, imageClassName: "object-[50%_45%]" },
    { slug: "lektorat", image: lektoratArt, imageClassName: "object-[50%_40%]" },
    { slug: "abschlussarbeiten", image: abschlussArt, imageClassName: "object-[60%_0%]" },
  ],
};

// URL segment of each section (the keys above are internal names).
export const sectionSegment: Record<ServiceSection, string> = {
  courses: "sprachcoaching",
  editing: "lektorat",
};

export const servicePath = (section: ServiceSection, slug: string) =>
  `/${sectionSegment[section]}/${slug}`;

export const allServicePaths = (Object.keys(serviceSections) as ServiceSection[]).flatMap(
  (section) => serviceSections[section].map(({ slug }) => servicePath(section, slug)),
);

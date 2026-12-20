import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/brand/logo.png";
import { brand } from "@/data/business";
import { getDictionary, getLocale } from "@/lib/dictionaries";

// Mark + wordmark. The text is part of the business name, so it stays in German.
export default async function Logo({
  className = "",
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  const lang = await getLocale();
  const { header } = await getDictionary();

  return (
    <Link
      href={`/${lang}`}
      aria-label={`${brand.name} – ${header.homeLabel}`}
      className={`group inline-flex items-center gap-2.5 rounded sm:gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground logo logo--${tone} ${className}`}
    >
      <Image
        src={logo}
        alt=""
        height={40}
        loading="eager"
        className={`logo__image h-10 w-auto transition-transform ${tone === "light" ? "brightness-0 invert" : ""} duration-500 ease-soft motion-safe:group-hover:-rotate-6`}
      />
      <span className="flex flex-col leading-none logo__text">
        <span className={`logo__name font-[family-name:var(--font-logo)] text-[clamp(14px,4.4vw,20px)] font-bold tracking-tight whitespace-nowrap ${tone === "light" ? "text-white" : "text-foreground"}`}>
          {brand.name}. {brand.tagline}
        </span>
        <span className={`logo__descriptor mt-[6px] block font-[family-name:var(--font-logo)] text-[0.625rem] font-normal tracking-[0.08em] whitespace-nowrap uppercase ${tone === "light" ? "text-white/60" : "text-secondary"}`}>
          {brand.owner}
        </span>
      </span>
    </Link>
  );
}

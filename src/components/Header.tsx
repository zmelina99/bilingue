import ButtonLink from "@/components/ButtonLink";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import Logo from "@/components/Logo";
import MainNav from "@/components/MainNav";
import MobileMenu from "@/components/MobileMenu";
import { getDictionary, getLocale } from "@/lib/dictionaries";

const SHOW_LANGUAGE_SWITCHER = false;

// One header for every page. `contactHref` defaults to the #contact
// section on every service page; the landing page passes /{lang}/sprachcoaching#contact.
export default async function Header({
  contactHref = "#contact",
  className = "bg-background",
}: {
  contactHref?: string;
  className?: string;
}) {
  const lang = await getLocale();
  const { header, common } = await getDictionary();
  const items = [
    { href: `/${lang}/sprachcoaching`, label: header.nav.courses },
    { href: `/${lang}/lektorat`, label: header.nav.editing },
  ];

  return (
    <header
      className={`sticky top-0 z-40 border-b border-foreground/10 header ${className}`}
    >
      <div className="page-x relative grid h-16 grid-cols-[1fr_auto] items-center gap-x-4 md:grid-cols-[auto_1fr_auto] lg:gap-x-6 header__inner outline-none">
        <Logo className="header__logo outline-none" />
        <div className="hidden justify-self-center md:block header__nav">
          <MainNav label={header.nav.label} items={items} />
        </div>
        <div className="flex items-center gap-4 md:gap-6 header__actions">
          {/* Hidden until the French and English translations exist. */}
          {SHOW_LANGUAGE_SWITCHER && (
            <LanguageSwitcher
              current={lang}
              label={header.languageSwitcher}
              names={header.languages}
            />
          )}
          <span className="hidden md:block header__contact">
            <ButtonLink
              href={contactHref}
              size="sm"
              className="header__contact-button"
            >
              {common.contact}
            </ButtonLink>
          </span>
          <MobileMenu
            label={header.menu}
            items={items}
            contact={{ href: contactHref, label: common.contact }}
          />
        </div>
      </div>
    </header>
  );
}

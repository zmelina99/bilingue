import TermsLink from "@/components/TermsLink";
import { brand } from "@/data/business";
import { getDictionary, getLocale } from "@/lib/dictionaries";

const link =
  "rounded py-1 transition-colors duration-200 hover:text-primary-800 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground";

export default async function Footer() {
  const lang = await getLocale();
  const { common, terms } = await getDictionary();

  return (
    <footer className="bg-background footer">
      <div className="footer__bottom">
        <div className="page-x flex flex-wrap items-center justify-between gap-x-10 gap-y-2 py-4 pr-20 text-xs text-secondary footer__bottom-inner">
          <p className="footer__copyright">
            © {brand.name}. {brand.tagline}
          </p>
          <TermsLink
            lang={lang}
            label={common.termsSubtitle}
            closeLabel={common.close}
            blocks={{ courses: terms.courses, editing: terms.editing }}
            className={`${link} footer__terms-link`}
          />
        </div>
      </div>
    </footer>
  );
}

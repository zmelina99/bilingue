import type { ReactNode } from "react";

type Props = {
  id: string;
  title: string;
  /** Small uppercase label above the title. */
  eyebrow?: string;
  /** Short text opposite the heading (desktop), full layout only. */
  intro?: ReactNode;
  tone?: "plain" | "surface";
  /** Main content: text (with `aside`) or any block shown under the heading. */
  children?: ReactNode;
  /** Split layout: heading + text in columns 1-4, this block from column 6. */
  aside?: ReactNode;
  /** Renders as an expandable block (closed by default) showing title + subtitle. */
  collapsible?: { subtitle: string };
  /** Smaller gap between heading and content. */
  tight?: boolean;
  /** Controls the alignment of the section heading. */
  alignment?: "left" | "center";
  titleColor?: string;
  /** Split layout only: puts the aside on the left and the text on the right. */
  flip?: boolean;
  /** Replaces the top padding with 48px (for a section that follows closely related content). */
  closeToPrevious?: boolean;
  /** Split layout only: centres the aside vertically against the text column (md and up). */
  centerAside?: boolean;
};

// Every section is either "split" (aside) or "full" (heading row, then content).
// Both share the 12-column page grid so edges line up from section to section.
export default function Section({
  id,
  title,
  eyebrow,
  intro,
  tone = "plain",
  children,
  aside,
  collapsible,
  tight,
  alignment = "left",
  titleColor,
  flip,
  closeToPrevious,
  centerAside,
}: Props) {
  const band = tone === "surface" ? "bg-surface" : "";
  const isCentered = alignment === "center";

  const headingAlignment = isCentered ? "text-center" : "text-left";

  if (collapsible) {
    return (
      <section
        id={id}
        aria-labelledby={`${id}-title`}
        className={`scroll-mt-16 border-t border-foreground/10 section section--collapsible ${tone === "surface" ? "section--surface" : ""} ${band}`}
      >
        <details className="group page-x section__details">
          <summary className="flex min-h-20 cursor-pointer list-none items-center justify-between gap-6 py-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground md:py-8 [&::-webkit-details-marker]:hidden section__summary">
            <p
              id={`${id}-title`}
              className={`heading-3 section__title ${headingAlignment}`}
            >
              {title}
            </p>
            <span className="flex items-center gap-4 text-foreground/60 transition-colors group-hover:text-primary-800 section__toggle">
              <span className="hidden text-base sm:inline section__subtitle">
                {collapsible.subtitle}
              </span>
              <svg
                aria-hidden
                viewBox="0 0 20 20"
                className="size-5 shrink-0 text-primary-800 transition-transform duration-300 ease-soft group-open:rotate-180 motion-reduce:transition-none section__icon"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m5 8 5 5 5-5" />
              </svg>
            </span>
          </summary>
          <div className="grid-page pb-12 md:pb-16 section__body">
            <div className="md:col-span-7 md:col-start-6 section__content">
              <p className="mb-6 text-base text-foreground/60 sm:hidden section__subtitle-mobile">
                {collapsible.subtitle}
              </p>
              {children}
            </div>
          </div>
        </details>
      </section>
    );
  }

  const heading = (
    <div className={`${headingAlignment} section__heading`}>
      {eyebrow && <p className="eyebrow text-primary-800 section__eyebrow">{eyebrow}</p>}
      <p
        id={`${id}-title`}
        className={`heading-2 section__title ${eyebrow ? "mt-3" : ""}`}
        style={{ color: titleColor }}
      >
        {title}
      </p>
    </div>
  );

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`scroll-mt-16 section ${isCentered ? "section--centered" : ""} ${tone === "surface" ? "section--surface" : ""} ${band}`}
    >
      <div className={`page-x section-y section__inner ${closeToPrevious ? "pt-20! md:pt-24!" : ""}`}>
        {aside ? (
          <div className="grid-page items-start section__split">
            <div className={`md:col-span-4 ${flip ? "md:col-start-9 md:row-start-1" : ""} section__main`}>
              {heading}
              <div className="body-text mt-5 max-w-prose space-y-4 md:mt-6 section__text">
                {children}
              </div>
            </div>
            <div className={`-mt-3 md:mt-0 md:col-span-7 ${flip ? "md:col-start-1 md:row-start-1" : "md:col-start-6"} ${centerAside ? "md:self-center" : ""} section__aside`}>{aside}</div>
          </div>
        ) : (
          <>
            <div className="section__header">
              <div className="section__heading-wrap">{heading}</div>
              {intro && (
                <p className="body-text mt-4 w-full max-w-none md:mt-5 section__intro">
                  {intro}
                </p>
              )}
            </div>
            {children && (
              <div className={`section__content ${tight ? "mt-8 md:mt-10 section__content--tight" : "mt-8 md:mt-12"}`}>
                {children}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

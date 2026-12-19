"use client";

import { usePathname } from "next/navigation";
import { useId, useRef } from "react";

type Block = {
  title: string;
  sections: { title: string; paragraphs: string[] }[];
};

// Footer button that opens the AGB of the half of the site the visitor is on
// (Lektorat pages → Lektorat AGB, otherwise Sprachcoaching AGB) in a modal.
// Same native <dialog> pattern as ServiceModal.
export default function TermsLink({
  lang,
  label,
  closeLabel,
  blocks,
  className,
}: {
  lang: string;
  label: string;
  closeLabel: string;
  blocks: { courses: Block; editing: Block };
  className?: string;
}) {
  const pathname = usePathname();
  const block = pathname.startsWith(`/${lang}/lektorat`)
    ? blocks.editing
    : blocks.courses;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-haspopup="dialog"
        className={className}
      >
        {label}
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[760px] overflow-hidden rounded-lg bg-transparent p-0 text-left text-base text-foreground shadow-2xl shadow-ink/20 backdrop:bg-ink/40 open:motion-safe:animate-fade-up open:backdrop:motion-safe:animate-fade-in sm:max-h-[calc(100dvh-3rem)] terms-modal"
      >
        <div className="relative flex max-h-[calc(100dvh-2rem)] flex-col bg-surface sm:max-h-[calc(100dvh-3rem)] terms-modal__panel">
          {/* Fixed header: title and close button stay while the text scrolls under it. */}
          <div className="shrink-0 px-8 pt-8 pb-5 md:px-12 md:pt-12 terms-modal__header">
            <button
              type="button"
              onClick={close}
              aria-label={closeLabel}
              className="absolute right-4 top-4 inline-flex size-10 items-center justify-center rounded-full text-foreground/55 transition-colors hover:bg-foreground/5 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground md:right-5 md:top-5 terms-modal__close"
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-800 terms-modal__label">
              {block.title}
            </p>
            <h2 id={titleId} className="mt-3 pr-10 heading-3 terms-modal__title">
              {label}
            </h2>
            <div aria-hidden className="mt-5 h-0.5 w-12 bg-primary-800" />
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain border-t border-foreground/10 px-8 pt-6 pb-8 md:px-12 md:pb-12 terms-modal__scroll">
            <div className="space-y-8 terms-modal__sections">
              {block.sections.map((section) => (
                <section key={section.title} className="terms-modal__section">
                  <h3 className="heading-4 terms-modal__heading">
                    {section.title}
                  </h3>
                  <div className="mt-2 space-y-3 leading-relaxed text-foreground/70 terms-modal__body">
                    {section.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import Reveal from "@/components/Reveal";

type Client = {
  name: string;
  url?: string;
  logo?: { src: string; width: number; height: number };
};

type Props = {
  heading: string;
  featured: Client[];
  others: Client[];
  showAllLabel: string;
  showLessLabel: string;
  externalLabel: string;
  previousLabel: string;
  nextLabel: string;
};

const focus =
  "focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-foreground";

// Cell content: the logo in monochrome ink (full colour on hover), or the name
// set as a quiet serif wordmark when no logo file exists yet.
function Mark({ client }: { client: Client }) {
  if (client.logo) {
    return (
      <Image
        src={client.logo.src}
        alt={client.name}
        width={client.logo.width}
        height={client.logo.height}
        unoptimized
        style={{ width: client.logo.width }}
        className="h-auto max-w-[80%] object-contain opacity-60 brightness-0 transition duration-500 ease-soft group-hover/cell:scale-110 group-hover/cell:opacity-100 group-hover/cell:brightness-100 motion-reduce:transition-none clients__logo"
      />
    );
  }
  return (
    <span className="max-w-[80%] text-balance text-center font-title text-[0.95rem] leading-tight font-semibold tracking-[0.14em] text-foreground/60 uppercase transition duration-500 ease-soft group-hover/cell:scale-110 group-hover/cell:text-primary-800 sm:text-[1.05rem] clients__wordmark">
      {client.name}
    </span>
  );
}

const cell =
  "group/cell flex h-full w-full items-center justify-center px-4 clients__cell";

const arrow =
  "inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-foreground/60 transition-colors duration-300 hover:text-primary-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground sm:size-10";

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={`size-6 sm:size-7 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 5 7 7-7 7" />
    </svg>
  );
}

// "Vertraut von": a slider of the main clients (logos), with a control that
// reveals every other client, as text only, in an alphabetical list below.
export default function Clients({
  heading,
  featured,
  others,
  showAllLabel,
  showLessLabel,
  externalLabel,
  previousLabel,
  nextLabel,
}: Props) {
  const [open, setOpen] = useState(false);
  const track = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(false);

  // Slide by one visible page. The logos are rendered twice back to back, so
  // after the last logo the first one follows: moving forward never rewinds.
  // When the first copy has scrolled out of view, jump back by exactly one copy
  // (identical content, so the jump is invisible) before sliding on.
  const slide = (dir: 1 | -1) => {
    const el = track.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const half = el.scrollWidth / 2;
    const itemWidth = first.offsetWidth;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Absolute, item-aligned target (not relative to a half-finished animation).
    const go = () => {
      const here = Math.round(el.scrollLeft / itemWidth) * itemWidth;
      el.scrollTo({ left: here + dir * el.clientWidth, behavior: smooth ? "smooth" : "auto" });
    };
    if (dir === 1 && el.scrollLeft >= half - 1) el.scrollLeft -= half;
    else if (dir === -1 && el.scrollLeft <= 1) el.scrollLeft += half;
    else return go();
    requestAnimationFrame(go);
  };
  const listId = useId();

  // Advance on its own every few seconds; stops while the pointer or keyboard
  // focus is on the slider, when the tab is hidden, and for reduced motion.
  // The arrows keep working at any time.
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) slide(1);
    }, 3500);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <div className="clients">
      <div className="flex items-center gap-5 clients__header">
        <h2 className="heading-3 whitespace-nowrap clients__title">
          {heading}
        </h2>
        <span aria-hidden className="h-px flex-1 bg-foreground/15 clients__divider" />
      </div>

      {/* Slider: chevrons either side of a snapping row of logos. */}
      <Reveal className="mt-5 md:mt-6">
        <div
          role="group"
          aria-roledescription="carousel"
          aria-label={heading}
          className="flex items-center gap-2 sm:gap-6 clients__slider"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <button type="button" onClick={() => slide(-1)} aria-label={previousLabel} className={`${arrow} clients__arrow clients__arrow--prev`}>
            <Chevron className="-scale-x-100" />
          </button>
          <ul
            ref={track}
            className="flex min-w-0 flex-1 snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden clients__track"
          >
            {[...featured, ...featured].map((client, i) => (
              <li
                key={`${client.name}-${i}`}
                aria-hidden={i >= featured.length || undefined}
                inert={i >= featured.length}
                className="flex h-14 shrink-0 basis-1/3 snap-start items-center justify-center md:h-20 md:basis-1/4 clients__slide"
              >
                {client.url ? (
                  <a
                    href={client.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${client.name} (${externalLabel})`}
                    className={`${cell} ${focus} clients__link`}
                  >
                    <Mark client={client} />
                  </a>
                ) : (
                  <div className={`${cell} clients__link`}>
                    <Mark client={client} />
                  </div>
                )}
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => slide(1)} aria-label={nextLabel} className={`${arrow} clients__arrow clients__arrow--next`}>
            <Chevron />
          </button>
        </div>

        <div className="mt-3 flex justify-end clients__toggle-wrap">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={listId}
            onClick={() => setOpen((v) => !v)}
            className={`group inline-flex cursor-pointer items-center gap-2 py-1 text-xs font-semibold tracking-[0.14em] text-primary-800 uppercase transition-colors hover:text-primary-900 ${focus} clients__toggle`}
          >
            <span className="clients__toggle-label">{open ? showLessLabel : showAllLabel}</span>
            <svg aria-hidden viewBox="0 0 20 20" className={`size-4 transition-transform duration-300 ease-soft motion-reduce:transition-none clients__toggle-icon ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m5 8 5 5 5-5" />
            </svg>
          </button>
        </div>
      </Reveal>

      <div
        id={listId}
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-soft motion-reduce:transition-none clients__panel ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="min-h-0 overflow-hidden clients__panel-inner">
          {/* Column-major flow keeps the A–Z order reading down each column. */}
          <ul className="mt-6 columns-2 gap-x-6 sm:gap-x-12 lg:columns-3 clients__names">
            {others.map((client) => (
              <li
                key={client.name}
                className="break-inside-avoid border-t border-foreground/10 clients__name-item"
              >
                {client.url ? (
                  <a
                    href={client.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${client.name} (${externalLabel})`}
                    className={`group/name flex items-baseline justify-between gap-4 py-3 font-title text-lg leading-tight font-semibold sm:py-3.5 sm:text-xl transition-colors duration-300 hover:text-primary-800 md:text-2xl ${focus} clients__name`}
                  >
                    {client.name}
                    <span aria-hidden className="text-base text-primary-800 opacity-0 transition duration-300 group-hover/name:translate-x-1 group-hover/name:opacity-100 clients__name-arrow">
                      ↗
                    </span>
                  </a>
                ) : (
                  <span className="block py-3 font-title text-lg leading-tight font-semibold sm:py-3.5 sm:text-xl md:text-2xl clients__name">
                    {client.name}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

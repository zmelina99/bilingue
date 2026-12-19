"use client";

import { useEffect, useId, useRef, useState } from "react";

type Option = { value: string; label: string };

/**
 * Custom dropdown (button + listbox, WAI-ARIA select-only combobox) styled to
 * match the form. A hidden input named `name` carries the value so the form,
 * its validation and FormData work as with a native select. Rendered inside the
 * form's `Control`, which supplies the outline and floating label; `data-filled`
 * on the button floats the label once a service is chosen.
 */
export default function ServiceSelect({
  id,
  name,
  options,
  defaultValue,
  invalid,
  describedBy,
  className,
}: {
  id: string;
  name: string;
  options: Option[];
  defaultValue?: string;
  placeholder?: string;
  invalid: boolean;
  describedBy?: string;
  /** Shared field classes (size, padding, typography). */
  className: string;
}) {
  const listId = useId();
  const [value, setValue] = useState(defaultValue ?? "");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const hidden = useRef<HTMLInputElement>(null);
  const typed = useRef({ text: "", t: 0 });

  const selected = options.findIndex((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  useEffect(() => {
    if (open)
      document
        .getElementById(`${listId}-${active}`)
        ?.scrollIntoView({ block: "nearest" });
  }, [open, active, listId]);

  function openList() {
    setActive(selected >= 0 ? selected : 0);
    setOpen(true);
  }

  function choose(i: number) {
    const v = options[i].value;
    setValue(v);
    setOpen(false);
    // Let the form's onInput clear a previous error.
    queueMicrotask(() =>
      hidden.current?.dispatchEvent(new Event("input", { bubbles: true })),
    );
  }

  function onKeyDown(e: React.KeyboardEvent) {
    const last = options.length - 1;
    switch (e.key) {
      case "ArrowDown":
      case "ArrowUp": {
        e.preventDefault();
        if (!open) return openList();
        setActive((a) =>
          e.key === "ArrowDown" ? Math.min(a + 1, last) : Math.max(a - 1, 0),
        );
        break;
      }
      case "Home":
      case "End":
        if (open) {
          e.preventDefault();
          setActive(e.key === "Home" ? 0 : last);
        }
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (open) choose(active);
        else openList();
        break;
      case "Escape":
        if (open) {
          e.preventDefault();
          setOpen(false);
        }
        break;
      case "Tab":
        if (open) setOpen(false);
        break;
      default:
        if (e.key.length === 1 && !e.metaKey && !e.ctrlKey) {
          const now = Date.now();
          const t = typed.current;
          t.text = now - t.t > 700 ? e.key : t.text + e.key;
          t.t = now;
          const i = options.findIndex((o) =>
            o.label.toLowerCase().startsWith(t.text.toLowerCase()),
          );
          if (i >= 0) {
            if (open) setActive(i);
            else choose(i);
          }
        }
    }
  }

  return (
    <div ref={root}>
      <input ref={hidden} type="hidden" name={name} value={value} />
      <button
        type="button"
        id={id}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        aria-labelledby={`${id}-label ${id}`}
        aria-required="true"
        aria-invalid={invalid}
        aria-describedby={describedBy}
        data-filled={value ? "" : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        className={`${className} cursor-pointer pr-10 text-left min-h-[54px]`}
      >
        <span className="block truncate leading-6">
          {selected >= 0 ? options[selected].label : "\u00a0"}
        </span>
      </button>
      <svg
        aria-hidden="true"
        className={`pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-secondary transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m3 6 5 5 5-5" />
      </svg>
      <ul
        id={listId}
        role="listbox"
        aria-labelledby={`${id}-label`}
        hidden={!open}
        className="absolute inset-x-0 top-[calc(100%+6px)] z-30 max-h-64 overflow-auto rounded-lg border border-neutral-200 bg-surface p-1.5 shadow-[0_12px_32px_-8px_rgb(0_0_40/0.25)]"
      >
        {options.map((o, i) => (
          <li
            key={o.value}
            id={`${listId}-${i}`}
            role="option"
            aria-selected={i === selected}
            onPointerMove={() => setActive(i)}
            onClick={() => choose(i)}
            className={`flex cursor-pointer items-center justify-between gap-3 rounded-md px-3 py-2.5 text-base text-foreground ${i === active ? "bg-primary-800/8" : ""} ${i === selected ? "font-semibold text-primary-800" : ""}`}
          >
            <span>{o.label}</span>
            {i === selected && (
              <svg
                aria-hidden="true"
                className="size-4 shrink-0"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m3 8.5 3.2 3.2L13 5" />
              </svg>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import type de from "@/dictionaries/de.json";
import { hasLocale, type Locale } from "./locales";

// de.json (the manuscript language) defines the shape. fr.json and en.json may
// be partial: anything not yet translated falls back to the German text.
export type Dictionary = typeof de;
type DeepPartial<T> = T extends readonly (infer U)[]
  ? DeepPartial<U>[]
  : T extends object
    ? { [K in keyof T]?: DeepPartial<T[K]> }
    : T;

const dictionaries: Record<Locale, () => Promise<DeepPartial<Dictionary>>> = {
  fr: () => import("@/dictionaries/fr.json").then((m) => m.default),
  de: () => import("@/dictionaries/de.json").then((m) => m.default),
  en: () => import("@/dictionaries/en.json").then((m) => m.default),
};

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

function merge(base: unknown, over: unknown): unknown {
  if (!isObject(base) || !isObject(over)) return over ?? base;
  const out: Record<string, unknown> = { ...base };
  for (const key of Object.keys(over)) out[key] = merge(base[key], over[key]);
  return out;
}

export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!hasLocale(value)) notFound();
  return value;
}

export async function getDictionary(): Promise<Dictionary> {
  const locale = await getLocale();
  const german = await dictionaries.de();
  if (locale === "de") return german as Dictionary;
  return merge(german, await dictionaries[locale]()) as Dictionary;
}

import { locales, defaultLocale, type Locale } from "./locales";

export { locales, defaultLocale };
export type { Locale };

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
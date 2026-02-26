import { getRequestConfig } from "next-intl/server";
import { isLocale, defaultLocale } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = isLocale(requestLocale) ? requestLocale : defaultLocale;

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default
  };
});
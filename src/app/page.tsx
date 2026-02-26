import { redirect } from "next/navigation";
import { headers } from "next/headers";

export default async function RootPage() {
  const headersList = await headers();
  const acceptLanguage = headersList.get("accept-language");

  let locale = "pt";

  if (acceptLanguage) {
    if (acceptLanguage.startsWith("en")) locale = "en";
    else if (acceptLanguage.startsWith("es")) locale = "es";
    else if (acceptLanguage.startsWith("fr")) locale = "fr";
  }

  redirect(`/${locale}`);
}
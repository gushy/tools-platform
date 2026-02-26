import { useTranslations } from "next-intl";

export default function HomePage() {
  const t = useTranslations();

  return (
    <main>
      <h1 className="text-3xl font-bold">
        {t("home.title")}
      </h1>
    </main>
  );
}
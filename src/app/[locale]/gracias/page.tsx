import { getTranslations, setRequestLocale } from "next-intl/server";
import { Button } from "@/components/v4/Button";
import { Display } from "@/components/v4/Display";
import { Kicker } from "@/components/v4/Kicker";

export default async function GraciasPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, tCta, tContact] = await Promise.all([
    getTranslations("pages.gracias"),
    getTranslations("cta"),
    getTranslations("pages.contacto"),
  ]);

  return (
    <section className="mx-auto flex min-h-[80svh] max-w-7xl flex-col items-center justify-center px-5 pb-24 pt-36 text-center md:px-8">
      <Kicker className="mb-7">{tContact("kicker")}</Kicker>
      <Display text={t("title")} as="h1" size="xl" measure={16} className="mx-auto" />
      <p className="v-body mx-auto mt-8 max-w-[46ch] text-lg text-ink-1 md:text-xl">{t("description")}</p>
      <div className="mt-12">
        <Button href="/" label={tCta("backHome")} variant="ghost" />
      </div>
    </section>
  );
}

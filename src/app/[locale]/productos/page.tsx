import { getTranslations, setRequestLocale } from "next-intl/server";
import { PRODUCT_CATEGORIES } from "@/lib/product-categories";
import { getEntries } from "@/lib/entries";
import { pageMetadata } from "@/lib/metadata";
import { Button } from "@/components/v4/Button";
import { CtaBand } from "@/components/v4/CtaBand";
import { Kicker } from "@/components/v4/Kicker";
import { LineList, type LineItem } from "@/components/v4/LineList";
import { Manifesto } from "@/components/v4/Manifesto";
import { PageHero } from "@/components/v4/PageHero";
import { LINE_PHOTOS, v4 } from "@/components/v4/media";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("pages.productos");
  return pageMetadata({ locale, path: "/productos", title: t("title"), description: t("description") });
}

// The catalog index: the five lines as rows, each with its service count.
export default async function ProductosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, tLines, tLabels, tCta, tHome, entries] = await Promise.all([
    getTranslations("pages.productos"),
    getTranslations("lines"),
    getTranslations("lines.labels"),
    getTranslations("cta"),
    getTranslations("home"),
    getEntries(locale),
  ]);

  const items: LineItem[] = PRODUCT_CATEGORIES.map((c, i) => {
    const count = entries.filter((e) => e.category === c.value).length;
    return {
      number: String(i + 1).padStart(2, "0"),
      word: tLines(`${c.value}.short`),
      title: t(`categories.${c.value}.title`),
      text: t(`categories.${c.value}.description`),
      href: `/productos/${c.value}`,
      image: LINE_PHOTOS[c.value],
      meta: count > 0 ? `${count} ${tLabels("count")}` : undefined,
    };
  });

  return (
    <>
      <PageHero kicker={t("kicker")} title={t("title")} text={t("description")} image={v4("acero-armadura")}>
        <div className="mt-10">
          <Button label={tCta("demo")} />
        </div>
      </PageHero>

      <section className="pb-24 pt-16 md:pb-32 md:pt-24">
        <LineList items={items} cta={tHome("lines.cta")} />
      </section>

      <Manifesto kicker={<Kicker>{t("kicker")}</Kicker>} text={t("manifesto")} />

      <CtaBand
        title={tHome("close.title")}
        text={tHome("close.text")}
        cta={tCta("demo")}
        images={[v4("solar-modulos"), v4("bess-pasillo"), v4("ev-clavija")]}
      />
    </>
  );
}

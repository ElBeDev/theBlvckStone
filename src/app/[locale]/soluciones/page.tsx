import { getTranslations, setRequestLocale } from "next-intl/server";
import { siteImage } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";
import { Accordion, type AccordionItem } from "@/components/v4/Accordion";
import { Button } from "@/components/v4/Button";
import { CtaBand } from "@/components/v4/CtaBand";
import { LineList, type LineItem } from "@/components/v4/LineList";
import { PageHero } from "@/components/v4/PageHero";
import { SectionHead } from "@/components/v4/SectionHead";
import { v4 } from "@/components/v4/media";

type Vertical = { word: string; title: string; description: string; seed: string };
type Sector = { icon: string; title: string; text: string; lines: string[]; image: string };

// New photos for the four verticals; the old site slot is the fallback.
const VERTICAL_PHOTOS: Record<string, string> = {
  "blvckstone-residencial": v4("solar-modulos"),
  "blvckstone-comercial": v4("solar-techo-industrial"),
  "blvckstone-industrial": v4("transformador"),
  "blvckstone-flotas": v4("andenes"),
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("pages.soluciones");
  return pageMetadata({ locale, path: "/soluciones", title: t("title"), description: t("description") });
}

// Solutions two ways: by size of operation, then by industry.
export default async function SolucionesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, tSolutions, tCta, tHome, tRoot] = await Promise.all([
    getTranslations("pages.soluciones"),
    getTranslations("solutions"),
    getTranslations("cta"),
    getTranslations("home"),
    getTranslations(),
  ]);

  const verticals: LineItem[] = (tSolutions.raw("items") as Vertical[]).map((v, i) => ({
    number: String(i + 1).padStart(2, "0"),
    word: v.word,
    title: v.title,
    text: v.description,
    href: "/contacto",
    image: VERTICAL_PHOTOS[v.seed] ?? siteImage(v.seed),
  }));
  const sectors: AccordionItem[] = (tRoot.raw("sectors") as Sector[]).map((s) => ({
    icon: s.icon,
    title: s.title,
    text: s.text,
    tags: s.lines,
    image: v4(s.image),
  }));

  return (
    <>
      <PageHero kicker={t("kicker")} title={t("title")} text={t("description")} image={v4("linea-robotica")}>
        <div className="mt-10">
          <Button label={tCta("designSolution")} />
        </div>
      </PageHero>

      <section className="py-24 md:py-32">
        <div className="mx-auto mb-14 max-w-7xl px-5 md:mb-20 md:px-8">
          <SectionHead kicker={t("verticalsKicker")} title={t("verticalsTitle")} text={tSolutions("intro")} />
        </div>
        <LineList items={verticals} cta={tCta("designSolution")} />
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <Accordion
          items={sectors}
          tagsLabel={tHome("sectors.appliesLabel")}
          header={<SectionHead kicker={t("sectorsKicker")} title={t("sectorsTitle")} text={tHome("sectors.text")} size="md" />}
        />
      </section>

      <CtaBand
        title={tHome("close.title")}
        text={tHome("close.text")}
        cta={tCta("demo")}
        images={[v4("almacen-racks"), v4("corte-laser"), v4("silos")]}
      />
    </>
  );
}

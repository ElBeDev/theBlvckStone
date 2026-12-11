import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { PRODUCT_CATEGORIES } from "@/lib/product-categories";
import { pageMetadata } from "@/lib/metadata";
import { Accordion, type AccordionItem } from "@/components/v4/Accordion";
import { AboutSplit } from "@/components/v4/AboutSplit";
import { Button } from "@/components/v4/Button";
import { ContactBlock } from "@/components/v4/ContactBlock";
import { CtaBand } from "@/components/v4/CtaBand";
import { Display } from "@/components/v4/Display";
import { Figures, type Figure } from "@/components/v4/Figures";
import { IntroReel } from "@/components/v4/IntroReel";
import { Kicker } from "@/components/v4/Kicker";
import { LineList, type LineItem } from "@/components/v4/LineList";
import { Manifesto } from "@/components/v4/Manifesto";
import { PainRail, type Pain } from "@/components/v4/PainRail";
import { PillarTabs, type Pillar } from "@/components/v4/PillarTabs";
import { SectionHead } from "@/components/v4/SectionHead";
import { SplitFeature } from "@/components/v4/SplitFeature";
import { StickySteps } from "@/components/v4/StickySteps";
import { LINE_PHOTOS, v4 } from "@/components/v4/media";

export const revalidate = 60;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("home");
  return pageMetadata({ locale, path: "", title: t("hook"), description: t("sub") });
}

type Sector = { icon: string; title: string; text: string; lines: string[]; image: string };
type Step = { title: string; text: string };

const STEP_PHOTOS = ["tablero-medicion", "firma-oscura", "tecnico-tablero", "bess-pasillo"];

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, tVoid, tCta, tLines, tCats, tSectors] = await Promise.all([
    getTranslations("home"),
    getTranslations("void"),
    getTranslations("cta"),
    getTranslations("lines"),
    getTranslations("pages.productos.categories"),
    getTranslations(),
  ]);

  const lines: LineItem[] = PRODUCT_CATEGORIES.map((c, i) => ({
    number: String(i + 1).padStart(2, "0"),
    word: tLines(`${c.value}.short`),
    title: tCats(`${c.value}.title`),
    text: tLines(`${c.value}.sub`),
    href: `/productos/${c.value}`,
    image: LINE_PHOTOS[c.value],
  }));
  const steps = (tVoid.raw("process") as Step[]).map((s, i) => ({ ...s, image: v4(STEP_PHOTOS[i]) }));
  const sectors: AccordionItem[] = (tSectors.raw("sectors") as Sector[]).map((s) => ({
    icon: s.icon,
    title: s.title,
    text: s.text,
    tags: s.lines,
    image: v4(s.image),
  }));

  return (
    <>
      <IntroReel images={[v4("solar-detalle"), v4("bess-celdas"), v4("subestacion-noche"), v4("corte-chispas"), v4("ev-conector")]}>
        <div className="mx-auto flex max-w-7xl flex-col items-center px-5 pb-14 text-center md:px-8 md:pb-20">
          <Kicker className="mb-6">{t("kicker")}</Kicker>
          <Display text={t("hook")} as="h1" size="hero" measure={19} className="mx-auto" />
          <p className="v-body mx-auto mt-6 max-w-[52ch] text-base leading-relaxed text-ink-1 md:text-lg">{t("sub")}</p>
          <div className="mt-8">
            <Button label={tCta("demo")} />
          </div>
        </div>
      </IntroReel>

      <Manifesto kicker={<Kicker>{t("manifesto.kicker")}</Kicker>} text={t("manifesto.text")} />

      <SplitFeature image={v4("gabinete-control")} chips={t.raw("feature.chips") as string[]}>
        <SectionHead kicker={t("feature.kicker")} title={t("feature.title")} text={t("feature.text")} size="md" />
        <div className="mt-10">
          <Button href="/nosotros" label={t("feature.cta")} />
        </div>
      </SplitFeature>

      <PainRail
        items={t.raw("pains.items") as Pain[]}
        prevLabel={t("pains.prev")}
        nextLabel={t("pains.next")}
        header={<SectionHead kicker={t("pains.kicker")} title={t("pains.title")} text={t("pains.text")} />}
        footer={
          <div className="flex justify-center">
            <Button href="/productos" label={t("pains.cta")} variant="ghost" />
          </div>
        }
      />

      <PillarTabs
        image={v4("acero-armadura-noche")}
        items={t.raw("pillars.items") as Pillar[]}
        header={
          <>
            <SectionHead kicker={t("pillars.kicker")} title={t("pillars.title")} text={t("pillars.text")} align="center" />
            <div className="mt-10">
              <Button label={tCta("demo")} />
            </div>
          </>
        }
      />

      <section className="py-24 md:py-36">
        <div className="mx-auto mb-14 grid max-w-7xl gap-8 px-5 md:mb-20 md:px-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Kicker className="mb-6">{t("lines.kicker")}</Kicker>
            <Display text={t("lines.title")} size="lg" measure={14} />
          </div>
          <p className="v-body max-w-[48ch] text-lg text-ink-1 lg:col-span-5">{t("lines.text")}</p>
        </div>
        <LineList items={lines} cta={t("lines.cta")} />
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <SectionHead kicker={t("steps.kicker")} title={t("steps.title")} />
        <div className="mt-10 md:mt-4">
          <StickySteps items={steps} label={t("steps.label")} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <SectionHead kicker={t("figures.kicker")} title={t("figures.title")} className="mb-14" />
        <Figures items={tVoid.raw("numbers") as Figure[]} />
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
        <Accordion
          items={sectors}
          tagsLabel={t("sectors.appliesLabel")}
          header={
            <>
              <SectionHead kicker={t("sectors.kicker")} title={t("sectors.title")} text={t("sectors.text")} size="md" />
              <div className="mt-8">
                <Button href="/soluciones" label={t("sectors.cta")} variant="ghost" size="md" />
              </div>
            </>
          }
        />
      </section>

      <CtaBand
        title={t("close.title")}
        text={t("close.text")}
        cta={tCta("demo")}
        images={[v4("tablero-antiguo"), v4("subestacion-vertical"), v4("cable-trenzado")]}
      />

      <AboutSplit
        kicker={t("about.kicker")}
        title={t("about.title")}
        lead={t("about.lead")}
        text={t("about.text")}
        bullets={tVoid.raw("commitments") as string[]}
        cta={t("about.cta")}
        href="/nosotros"
      />

      <ContactBlock
        kicker={t("contact.kicker")}
        title={t("contact.title")}
        text={t("contact.text")}
        emailLabel={t("contact.emailLabel")}
        cta={tCta("demo")}
        images={[v4("tecnico-careta"), v4("solar-instalacion"), v4("soldadura")]}
      />
    </>
  );
}

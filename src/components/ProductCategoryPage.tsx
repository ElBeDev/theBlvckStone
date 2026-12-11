import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PRODUCT_CATEGORIES, type ProductCategory } from "@/lib/product-categories";
import { getEntries } from "@/lib/entries";
import { Accordion, type AccordionItem } from "@/components/v4/Accordion";
import { Button } from "@/components/v4/Button";
import { CtaBand } from "@/components/v4/CtaBand";
import { Display } from "@/components/v4/Display";
import { Figures, type Figure } from "@/components/v4/Figures";
import { Kicker } from "@/components/v4/Kicker";
import { Manifesto } from "@/components/v4/Manifesto";
import { PageHero } from "@/components/v4/PageHero";
import { PainRail, type Pain } from "@/components/v4/PainRail";
import { SectionHead } from "@/components/v4/SectionHead";
import { LINE_HERO, LINE_PHOTOS, v4 } from "@/components/v4/media";

type Faq = { q: string; a: string };

// Photos for the closing strip of each line.
const CLOSE_STRIP: Record<ProductCategory, string[]> = {
  "energia-limpia": [v4("solar-modulos"), v4("transformador"), v4("bess-sala")],
  electromovilidad: [v4("andenes"), v4("ev-conector"), v4("logistica-aerea")],
  financiamiento: [v4("firma"), v4("planta-proceso"), v4("cables-negros")],
  construccion: [v4("soldador-viga"), v4("estructura-espacial"), v4("piso-recubrimiento")],
  "estrategia-fiscal": [v4("fabrica-bn"), v4("firma-oscura"), v4("ingeniero-casco")],
};

// One business line, extended: hero, the line in one sentence, what it
// solves, the figures, its services from the catalog with their specs, the
// questions a plant director asks, then the next line and the action.
export async function ProductCategoryPage({
  locale,
  category,
}: {
  locale: string;
  category: ProductCategory;
}) {
  const [t, tLine, tLabels, tCta, tHome] = await Promise.all([
    getTranslations("pages.productos"),
    getTranslations(`lines.${category}`),
    getTranslations("lines.labels"),
    getTranslations("cta"),
    getTranslations("home"),
  ]);
  const entries = (await getEntries(locale)).filter((e) => e.category === category);
  const index = PRODUCT_CATEGORIES.findIndex((c) => c.value === category);
  const next = PRODUCT_CATEGORIES[(index + 1) % PRODUCT_CATEGORIES.length];
  const number = String(index + 1).padStart(2, "0");
  const tNext = await getTranslations(`lines.${next.value}`);
  const faq: AccordionItem[] = (tLine.raw("faq") as Faq[]).map((f) => ({ title: f.q, text: f.a }));

  return (
    <>
      <PageHero
        kicker={`${tLabels("line")} ${number} / 05 · ${tLine("short")}`}
        title={tLine("hook")}
        text={tLine("sub")}
        image={LINE_HERO[category]}
      >
        <div className="mt-10">
          <Button label={tCta("demo")} />
        </div>
      </PageHero>

      <Manifesto kicker={<Kicker>{t(`categories.${category}.title`)}</Kicker>} text={tLine("manifesto")} />

      <PainRail
        items={tLine.raw("pains") as Pain[]}
        prevLabel={tHome("pains.prev")}
        nextLabel={tHome("pains.next")}
        header={<SectionHead kicker={tLabels("solves")} title={t(`categories.${category}.description`)} size="md" />}
      />

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <Kicker className="mb-14">{tLabels("figures")}</Kicker>
        <Figures items={tLine.raw("figures") as Figure[]} />
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="mb-14 flex flex-col gap-4 md:mb-20 md:flex-row md:items-end md:justify-between">
          <div>
            <Kicker className="mb-6">{tLabels("services")}</Kicker>
            <Display text={t(`categories.${category}.title`)} size="md" measure={20} />
          </div>
          {entries.length > 0 && (
            <p className="v-mono text-ink-2">
              {entries.length} {tLabels("count")}
            </p>
          )}
        </div>

        {entries.length === 0 ? (
          <div className="border-t border-rule pt-10">
            <p className="v-body max-w-[48ch] text-xl text-ink-1">{t("emptyCategory")}</p>
          </div>
        ) : (
          <ol className="border-t border-rule">
            {entries.map((entry, i) => (
              <li key={entry.code} id={entry.slug} className="grid scroll-mt-28 gap-8 border-b border-rule py-12 md:grid-cols-12 md:gap-10 md:py-16">
                <div className="md:col-span-5 lg:col-span-4">
                  <div className="wash relative aspect-[4/3]">
                    <Image src={entry.imageUrl} alt="" fill sizes="(min-width: 768px) 35vw, 100vw" className="object-cover" />
                  </div>
                </div>
                <div className="md:col-span-7 lg:col-span-8">
                  <p className="v-mono text-accent">
                    {number}.{String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="v-title mt-3 text-2xl md:text-3xl lg:text-[2.25rem]">{entry.title}</h3>
                  <p className="v-body mt-5 max-w-[60ch] text-lg text-ink-1">{entry.description}</p>
                  {entry.specs.length > 0 && (
                    <dl className="mt-8 grid gap-x-8 border-t border-rule sm:grid-cols-2">
                      {entry.specs.map((spec) => (
                        <div key={spec.label + spec.value} className="border-b border-rule py-3">
                          {spec.label && <dt className="v-mono text-ink-2">{spec.label}</dt>}
                          <dd className="mt-1 text-[0.9375rem] font-semibold text-ink-0">{spec.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              </li>
            ))}
          </ol>
        )}

        {category === "financiamiento" && <p className="v-body mt-12 max-w-[60ch] text-base text-ink-2">{t("financingNote")}</p>}
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <Accordion items={faq} header={<SectionHead kicker={tLabels("faq")} title={tLine("short")} size="lg" />} />
      </section>

      <section className="mx-auto max-w-7xl px-5 md:px-8">
        <Link href={`/productos/${next.value}`} className="group relative isolate block overflow-hidden border border-rule">
          <div className="wash wash-dim absolute inset-0 -z-10 opacity-60 transition-opacity duration-700 group-hover:opacity-100" aria-hidden="true">
            <Image src={LINE_PHOTOS[next.value]} alt="" fill sizes="100vw" className="object-cover" />
          </div>
          <div className="flex items-end justify-between gap-6 p-7 md:p-12">
            <div className="min-w-0">
              <p className="v-mono text-ink-1">{tLabels("next")}</p>
              <p className="v-display mt-3 text-[2.5rem] sm:text-6xl md:text-7xl lg:text-8xl">{tNext("short")}</p>
              <p className="v-title mt-3 text-base text-ink-1 md:text-lg">{t(`categories.${next.value}.title`)}</p>
            </div>
            <span className="flex h-14 w-14 shrink-0 items-center justify-center border border-ink-3 transition-colors group-hover:border-signal group-hover:bg-signal group-hover:text-petrol">
              <ArrowUpRight size={24} weight="bold" />
            </span>
          </div>
        </Link>
      </section>

      <CtaBand title={tHome("close.title")} text={tHome("close.text")} cta={tCta("demo")} images={CLOSE_STRIP[category]} />
    </>
  );
}

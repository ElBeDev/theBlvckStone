import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/metadata";
import { CtaBand } from "@/components/v4/CtaBand";
import { PageHero } from "@/components/v4/PageHero";
import { SectionHead } from "@/components/v4/SectionHead";
import { v4 } from "@/components/v4/media";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("pages.casosDeExito");
  return {
    ...pageMetadata({ locale, path: "/casos-de-exito", title: t("title"), description: t("description") }),
    robots: { index: false, follow: true },
  };
}

// The place for installed projects, held open until the client delivers real,
// authorized cases with their numbers. Nothing is invented: the page shows
// what each case will carry, as empty frames marked pending.
export default async function CasosDeExitoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, tCta, tHome] = await Promise.all([
    getTranslations("pages.casosDeExito"),
    getTranslations("cta"),
    getTranslations("home"),
  ]);
  const fields = t.raw("fields") as string[];

  return (
    <>
      <PageHero kicker={t("kicker")} title={t("title")} text={t("description")} image={v4("nave-oscura")} />

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <SectionHead title={t("fieldsLead")} size="md" />
        <ul className="mt-12 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
          {fields.map((field, i) => (
            <li key={field} className="flex min-h-[16rem] flex-col justify-between bg-black-base p-7 md:p-9">
              <span className="v-mono text-accent">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p className="v-title text-2xl md:text-3xl">{field}</p>
                <p className="v-mono mt-4 text-ink-2">{t("pendingLabel")}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand
        title={tHome("close.title")}
        text={t("closeText")}
        cta={tCta("demo")}
        images={[v4("solar-instalacion"), v4("bess-gabinetes"), v4("soldadura-mascara")]}
      />
    </>
  );
}

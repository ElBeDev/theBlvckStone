import { getTranslations } from "next-intl/server";
import { PageHero } from "@/components/v4/PageHero";

type LegalSection = { heading: string; body: string };

export async function LegalPage({
  doc,
}: {
  doc: "privacidad" | "terminos" | "cookies";
}) {
  const t = await getTranslations("pages.legal");
  const sections = t.raw(`${doc}.sections`) as LegalSection[];

  return (
    <>
      <PageHero kicker={t("kicker")} title={t(`${doc}.title`)}>
        <p className="v-mono mt-6 text-ink-2">
          {t("updated")} · {t("draftNotice")}
        </p>
      </PageHero>
      <ol className="mx-auto max-w-7xl border-t border-rule px-5 pb-24 md:px-8 md:pb-32">
        {sections.map((section, i) => (
          <li key={section.heading} className="grid gap-4 border-b border-rule py-10 md:grid-cols-12 md:gap-8">
            <span className="v-mono text-accent md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
            <h2 className="v-title text-2xl md:col-span-4 lg:text-[1.75rem]">{section.heading}</h2>
            <p className="v-body max-w-[60ch] text-lg text-ink-1 md:col-span-7">{section.body}</p>
          </li>
        ))}
      </ol>
    </>
  );
}

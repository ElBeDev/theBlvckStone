import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/metadata";
import { AboutSplit } from "@/components/v4/AboutSplit";
import { ContactBlock } from "@/components/v4/ContactBlock";
import { PageHero } from "@/components/v4/PageHero";
import { PillarTabs, type Pillar } from "@/components/v4/PillarTabs";
import { SectionHead } from "@/components/v4/SectionHead";
import { StickySteps } from "@/components/v4/StickySteps";
import { Button } from "@/components/v4/Button";
import { v4 } from "@/components/v4/media";

type Member = { name: string; role: string };
type Step = { title: string; text: string };

const STEP_PHOTOS = ["tablero-medicion", "firma-oscura", "tecnico-tablero", "bess-pasillo"];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("pages.nosotros");
  return pageMetadata({ locale, path: "/nosotros", title: t("title"), description: t("description") });
}

export default async function NosotrosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, tVoid, tCta, tHome] = await Promise.all([
    getTranslations("pages.nosotros"),
    getTranslations("void"),
    getTranslations("cta"),
    getTranslations("home"),
  ]);
  const story = t.raw("story") as string[];
  const team = t.raw("team") as Member[];
  const certifications = t.raw("certifications") as string[];
  const steps = (tVoid.raw("process") as Step[]).map((s, i) => ({ ...s, image: v4(STEP_PHOTOS[i]) }));

  return (
    <>
      <PageHero kicker={t("kicker")} title={t("title")} text={t("description")} image={v4("fabrica-bn")} />

      <AboutSplit
        kicker={t("storyKicker")}
        title={tHome("about.title")}
        lead={story[0]}
        text={`${story[1]} ${story[2]}`}
        bullets={tVoid.raw("commitments") as string[]}
      />

      <PillarTabs
        image={v4("acero-bn")}
        items={tHome.raw("pillars.items") as Pillar[]}
        header={<SectionHead kicker={tHome("pillars.kicker")} title={tHome("pillars.title")} text={tHome("pillars.text")} align="center" />}
      />

      <section id="proceso" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 md:px-8 md:py-32">
        <SectionHead kicker={tHome("steps.kicker")} title={tHome("steps.title")} />
        <div className="mt-10 md:mt-4">
          <StickySteps items={steps} label={tHome("steps.label")} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <SectionHead kicker={t("certKicker")} title={t("certificationsTitle")} size="md" />
        <ul className="mt-12 grid grid-cols-2 border-l border-t border-rule sm:grid-cols-3 lg:grid-cols-5">
          {certifications.map((mark) => (
            <li key={mark} className="flex aspect-[3/2] items-center justify-center border-b border-r border-rule p-4">
              <span className="v-display whitespace-nowrap text-3xl md:text-4xl lg:text-[2.75rem]">{mark}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <SectionHead kicker={t("teamKicker")} title={t("teamTitle")} size="md" />
        <ul className="mt-12 grid gap-px border border-rule bg-rule md:grid-cols-2">
          {team.map((m, i) => (
            <li key={m.name} className="bg-black-base p-8 md:p-12">
              <p className="v-mono text-accent">{String(i + 1).padStart(2, "0")}</p>
              <p className="v-display mt-6 text-5xl md:text-6xl">{m.name}</p>
              <p className="v-mono mt-4 text-ink-1">{m.role}</p>
            </li>
          ))}
        </ul>
        <div className="mt-12">
          <Button label={tCta("demo")} />
        </div>
      </section>

      <ContactBlock
        kicker={tHome("contact.kicker")}
        title={tHome("contact.title")}
        text={tHome("contact.text")}
        emailLabel={tHome("contact.emailLabel")}
        cta={tCta("demo")}
        images={[v4("ingeniero-casco"), v4("soldador-viga"), v4("tablero-interruptores")]}
      />
    </>
  );
}

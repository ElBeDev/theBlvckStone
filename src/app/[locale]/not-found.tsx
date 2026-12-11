import { useTranslations } from "next-intl";
import { Button } from "@/components/v4/Button";
import { Display } from "@/components/v4/Display";
import { Kicker } from "@/components/v4/Kicker";
import { Photo } from "@/components/v4/Photo";
import { v4 } from "@/components/v4/media";

export default function LocaleNotFound() {
  const t = useTranslations("pages.notFound");
  const tCta = useTranslations("cta");

  return (
    <section className="relative isolate overflow-hidden">
      <Photo src={v4("nave-oscura")} plane />
      <div className="mx-auto flex min-h-[90svh] max-w-7xl flex-col items-center justify-center px-5 pb-24 pt-36 text-center md:px-8">
        <Kicker className="mb-7">404</Kicker>
        <Display text={t("title")} as="h1" size="xl" measure={16} className="mx-auto" />
        <p className="v-body mx-auto mt-8 max-w-[46ch] text-lg text-ink-1 md:text-xl">{t("description")}</p>
        <div className="mt-12">
          <Button href="/" label={tCta("backHome")} />
        </div>
      </div>
    </section>
  );
}

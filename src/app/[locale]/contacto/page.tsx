import { getTranslations, setRequestLocale } from "next-intl/server";
import { db } from "@/db";
import { siteSettings } from "@/db/schema";
import { CONTACT_DEFAULTS, telHref } from "@/lib/contact";
import { pageMetadata } from "@/lib/metadata";
import { ContactForm } from "@/components/ContactForm";
import { Display } from "@/components/v4/Display";
import { Kicker } from "@/components/v4/Kicker";
import { Photo } from "@/components/v4/Photo";
import { v4 } from "@/components/v4/media";

export const dynamic = "force-dynamic";

// An address may break after the @, never at the hyphen in the domain.
function BreakAtAt({ value }: { value: string }) {
  const at = value.indexOf("@");
  if (at === -1) return value;
  return (
    <>
      {value.slice(0, at + 1)}
      <wbr />
      <span className="whitespace-nowrap">{value.slice(at + 1)}</span>
    </>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("pages.contacto");
  return pageMetadata({ locale, path: "/contacto", title: t("title"), description: t("description") });
}

export default async function ContactoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, rows] = await Promise.all([
    getTranslations("pages.contacto"),
    db ? db.select().from(siteSettings) : Promise.resolve([]),
  ]);
  const values = { ...CONTACT_DEFAULTS, ...Object.fromEntries(rows.map((row) => [row.key, row.value])) };

  const contacts = [
    { label: "Karla Arizmendi", value: values.contact_phone_karla, href: telHref(values.contact_phone_karla) },
    { label: "Juan Carlos Meza", value: values.contact_phone_juan_carlos, href: telHref(values.contact_phone_juan_carlos) },
    { label: t("emailLabel"), value: values.contact_email, href: `mailto:${values.contact_email}` },
  ];

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-36 md:px-8 md:pb-32 md:pt-44">
      <Kicker className="mb-7">{t("kicker")}</Kicker>
      <Display text={t("title")} as="h1" size="xl" measure={16} />
      <p className="v-body mt-8 max-w-[50ch] text-lg leading-relaxed text-ink-1 md:text-xl">{t("description")}</p>

      <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-16">
        <section className="border border-rule p-6 sm:p-10 lg:col-span-7">
          <Kicker className="mb-10">{t("formKicker")}</Kicker>
          <ContactForm />
        </section>
        <aside className="lg:col-span-5">
          <Kicker className="mb-8">{t("directKicker")}</Kicker>
          <ul className="border-t border-rule">
            {contacts.map((item) => (
              <li key={item.label} className="border-b border-rule py-6">
                <p className="v-mono text-ink-2">{item.label}</p>
                <a href={item.href} className="mt-2 block text-2xl font-bold hover:text-signal md:text-[1.75rem]">
                  <BreakAtAt value={item.value} />
                </a>
              </li>
            ))}
            <li className="border-b border-rule py-6">
              <p className="v-mono text-ink-2">{t("officesLabel")}</p>
              <p className="v-title mt-2 text-2xl md:text-[1.75rem]">{t("offices")}</p>
              <p className="mt-1 text-base text-ink-1">{t("logistics")}</p>
            </li>
          </ul>
          <Photo src={v4("tecnico-careta")} sizes="(min-width: 1024px) 35vw, 100vw" className="mt-10 aspect-[4/3]" />
        </aside>
      </div>
    </div>
  );
}

import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { desc, eq } from "drizzle-orm";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { db } from "@/db";
import { posts } from "@/db/schema";
import { Link } from "@/i18n/navigation";
import { siteImage } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/v4/PageHero";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("pages.blog");
  return pageMetadata({ locale, path: "/blog", title: t("title"), description: t("description") });
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("pages.blog");
  const items = db
    ? await db.select().from(posts).where(eq(posts.locale, locale)).orderBy(desc(posts.publishedAt))
    : [];
  const dateFormat = new Intl.DateTimeFormat(locale === "es" ? "es-MX" : "en-US", { day: "numeric", month: "long", year: "numeric" });

  return (
    <>
      <PageHero kicker={t("kicker")} title={t("title")} text={t("description")}>
        <p className="v-mono mt-6 text-ink-2">{t("demoNotice")}</p>
      </PageHero>
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8 md:pb-32">
        {items.length === 0 ? (
          <p className="text-xl text-ink-1">{t("empty")}</p>
        ) : (
          <ul className="grid gap-px border border-rule bg-rule md:grid-cols-2 lg:grid-cols-3">
            {items.map((post) => (
              <li key={post.id} className="bg-black-base">
                <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col">
                  <div className="wash relative aspect-[16/10]">
                    <Image src={siteImage(`post-${post.slug}`)} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                  </div>
                  <div className="flex flex-1 flex-col p-7 md:p-8">
                    <p className="v-mono text-ink-2">
                      {dateFormat.format(post.publishedAt)} · {t("demoTag")}
                    </p>
                    <h2 className="v-title mt-4 text-2xl group-hover:text-signal md:text-[1.75rem]">{post.title}</h2>
                    {post.excerpt && <p className="v-body mt-4 text-base text-ink-1">{post.excerpt}</p>}
                    <ArrowUpRight size={22} weight="bold" className="mt-auto self-end pt-6 text-ink-2 group-hover:text-signal" aria-hidden="true" />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

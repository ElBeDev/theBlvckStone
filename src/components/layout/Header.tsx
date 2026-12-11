"use client";

import { useEffect, useState } from "react";
import { ArrowRight, X } from "@phosphor-icons/react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { PRODUCT_CATEGORIES } from "@/lib/product-categories";
import { CONTACT_DEFAULTS, telHref } from "@/lib/contact";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { LogoMark } from "./LogoMark";

// Fixed masthead: menu and two entries at the left, the mark at the centre,
// language and the action at the right. Transparent over the hero, solid once
// the page scrolls. The menu opens a full-screen index in the display voice.
export function Header() {
  const t = useTranslations("nav");
  const tCta = useTranslations("cta");
  const tLines = useTranslations("lines");
  const tFooter = useTranslations("footer");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const quick = [
    { href: "/productos", label: t("productos") },
    { href: "/soluciones", label: t("soluciones") },
  ] as const;

  const index = [
    { href: "/", label: t("home") },
    { href: "/productos", label: t("productos") },
    { href: "/soluciones", label: t("soluciones") },
    { href: "/nosotros", label: t("nosotros") },
    { href: "/casos-de-exito", label: t("casosDeExito") },
    { href: "/blog", label: t("blog") },
    { href: "/contacto", label: t("contacto") },
  ];

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const close = () => setOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          solid || open ? "border-b border-rule bg-black-base/85 backdrop-blur-md" : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto grid h-[4.5rem] max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-5 md:h-20 md:px-8">
          <div className="flex items-center gap-7">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? t("close") : t("menu")}
              className="flex h-11 w-11 -translate-x-2.5 flex-col items-center justify-center gap-[7px]"
            >
              {open ? (
                <X size={24} weight="bold" />
              ) : (
                <>
                  <span className="block h-[2px] w-6 bg-ink-0" />
                  <span className="block h-[2px] w-6 bg-ink-0" />
                </>
              )}
            </button>
            <nav className="hidden items-center gap-7 lg:flex" aria-label={t("menu")}>
              {quick.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  data-depth={isActive(link.href) ? 0 : 1}
                  className="text-[0.9375rem] font-extrabold uppercase tracking-[0.02em] [font-variation-settings:'wdth'_75] hover:text-ink-0"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <Link href="/" onClick={close} className="flex items-center gap-2.5" aria-label="The Blvck Stone">
            <LogoMark className="h-8 w-8 md:h-9 md:w-9" />
            <span className="v-title hidden text-[1.0625rem] tracking-[0.04em] sm:inline">THE BLVCK STONE</span>
          </Link>

          <div className="flex items-center justify-end gap-6">
            <div className="hidden md:block">
              <LocaleSwitcher />
            </div>
            <Link
              href="/contacto"
              onClick={close}
              className="hidden items-center gap-2 bg-signal px-4 py-2.5 text-[0.875rem] font-extrabold uppercase tracking-[0.02em] text-petrol transition-colors [font-variation-settings:'wdth'_75] hover:bg-ivory lg:inline-flex"
            >
              {tCta("demo")}
            </Link>
          </div>
        </div>
      </header>

      <div
        id="site-menu"
        hidden={!open}
        className="fixed inset-0 z-30 overflow-y-auto bg-black-base pt-[4.5rem] md:pt-20"
      >
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-12 md:px-8 md:py-16 lg:grid-cols-12">
          <nav className="lg:col-span-7" aria-label={tFooter("menuTitle")}>
            <ul>
              {index.map((link, i) => (
                <li key={link.href} className="border-b border-rule first:border-t">
                  <Link
                    href={link.href}
                    onClick={close}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className="group flex items-baseline gap-5 py-3 md:py-4"
                  >
                    <span className="v-mono text-ink-2">{String(i + 1).padStart(2, "0")}</span>
                    <span
                      data-depth={isActive(link.href) ? 0 : 1}
                      className="v-display text-[2.5rem] group-hover:text-ink-0 sm:text-6xl md:text-7xl"
                    >
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-col gap-10 lg:col-span-4 lg:col-start-9">
            <div>
              <p className="v-mono text-ink-2">{t("productos")}</p>
              <ul className="mt-4 space-y-2">
                {PRODUCT_CATEGORIES.map((c) => (
                  <li key={c.value}>
                    <Link href={`/productos/${c.value}`} onClick={close} className="v-title text-xl text-ink-1 hover:text-ink-0">
                      {tLines(`${c.value}.short`)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="v-mono text-ink-2">{tFooter("callUs")}</p>
              <a href={telHref(CONTACT_DEFAULTS.contact_phone_karla)} className="v-title mt-3 block text-xl hover:text-signal">
                {CONTACT_DEFAULTS.contact_phone_karla}
              </a>
              <a href={`mailto:${CONTACT_DEFAULTS.contact_email}`} className="mt-2 block text-base text-ink-1 underline hover:text-ink-0">
                {CONTACT_DEFAULTS.contact_email}
              </a>
            </div>
            <LocaleSwitcher />
            <Link
              href="/contacto"
              onClick={close}
              className="inline-flex w-fit items-center gap-3 bg-signal px-6 py-4 text-base font-extrabold uppercase text-petrol [font-variation-settings:'wdth'_75]"
            >
              {tCta("demo")}
              <ArrowRight size={18} weight="bold" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CONTACT_DEFAULTS, telHref } from "@/lib/contact";
import { PRODUCT_CATEGORIES } from "@/lib/product-categories";
import { Logo } from "@/components/brand/Logo";

// The last screen: the index in the display voice at the centre, phone and
// email at either side, the mark enormous and faint behind, legal at the foot.
export function Footer() {
  const tNav = useTranslations("nav");
  const tFooter = useTranslations("footer");
  const tLines = useTranslations("lines");
  const year = new Date().getFullYear();

  const index = [
    { href: "/productos", label: tNav("productos") },
    { href: "/soluciones", label: tNav("soluciones") },
    { href: "/nosotros", label: tNav("nosotros") },
    { href: "/contacto", label: tNav("contacto") },
  ];
  const legal = [
    { href: "/legal/aviso-de-privacidad", label: tFooter("avisoDePrivacidad") },
    { href: "/legal/terminos", label: tFooter("terminos") },
    { href: "/legal/cookies", label: tFooter("cookies") },
  ];

  return (
    <footer className="relative isolate overflow-hidden border-t border-rule">
      <div className="pointer-events-none absolute -left-[12vw] -top-[6vw] -z-10 w-[62vw] max-w-[56rem] opacity-[0.07]" aria-hidden="true">
        <Logo variant="icon" title={null} colors={{ top: "#f5f8f7", bottom: "#f5f8f7", text: "#f5f8f7" }} className="h-auto w-full" />
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-10 pt-24 md:px-8 md:pt-32">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_auto_1fr]">
          <div className="order-2 text-center lg:order-1">
            <p className="v-mono text-ink-2">{tFooter("callUs")}</p>
            <a href={telHref(CONTACT_DEFAULTS.contact_phone_karla)} className="v-title mt-2 block text-xl hover:text-signal">
              {CONTACT_DEFAULTS.contact_phone_karla}
            </a>
          </div>
          <nav className="order-1 lg:order-2" aria-label={tFooter("menuTitle")}>
            <ul className="text-center">
              {index.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="v-display block py-1 text-[3.25rem] text-ink-0 transition-colors hover:text-signal sm:text-7xl lg:text-[5.5rem]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="order-3 text-center">
            <p className="v-mono text-ink-2">{tFooter("writeUs")}</p>
            <a href={`mailto:${CONTACT_DEFAULTS.contact_email}`} className="mt-2 block text-lg font-bold hover:text-signal">
              {CONTACT_DEFAULTS.contact_email}
            </a>
          </div>
        </div>

        <ul className="mt-20 flex flex-wrap justify-center gap-x-8 gap-y-3 border-t border-rule pt-10">
          {PRODUCT_CATEGORIES.map((c) => (
            <li key={c.value}>
              <Link href={`/productos/${c.value}`} className="v-mono text-ink-1 hover:text-ink-0">
                {tLines(`${c.value}.short`)}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/casos-de-exito" className="v-mono text-ink-1 hover:text-ink-0">
              {tNav("casosDeExito")}
            </Link>
          </li>
          <li>
            <Link href="/blog" className="v-mono text-ink-1 hover:text-ink-0">
              {tNav("blog")}
            </Link>
          </li>
        </ul>

        <div className="mt-10 grid items-center gap-6 border-t border-rule pt-8 text-sm md:grid-cols-[1fr_auto_1fr]">
          <p className="text-ink-2">
            © {year} The Blvck Stone. <span className="block sm:inline">{tFooter("offices")}</span>
          </p>
          <Link href="/" className="flex items-center justify-start gap-2.5 md:justify-center" aria-label="The Blvck Stone">
            <Logo variant="horizontal" title={null} className="h-10 w-auto" />
          </Link>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 md:justify-end">
            {legal.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-ink-1 hover:text-ink-0">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

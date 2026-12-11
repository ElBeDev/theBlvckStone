import { CONTACT_DEFAULTS, telHref } from "@/lib/contact";
import { Button } from "./Button";
import { Display } from "./Display";
import { Kicker } from "./Kicker";
import { Photo } from "./Photo";

// An inset carbon panel: who to call, how to write, the action, and a strip
// of photos along its foot.
export function ContactBlock({
  kicker,
  title,
  text,
  emailLabel,
  cta,
  images,
}: {
  kicker: string;
  title: string;
  text: string;
  emailLabel: string;
  cta: string;
  images: string[];
}) {
  const people = [
    { name: "Karla Arizmendi", role: "Strategy & Growth Director", phone: CONTACT_DEFAULTS.contact_phone_karla },
    { name: "Juan Carlos Meza", role: "Business Development Director", phone: CONTACT_DEFAULTS.contact_phone_juan_carlos },
  ];
  const email = CONTACT_DEFAULTS.contact_email;
  return (
    <section className="px-3 py-12 md:px-6 md:py-20">
      <div className="mx-auto max-w-[88rem] bg-panel">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-20 md:px-8 md:pb-20 md:pt-28">
          <div className="flex flex-col items-center text-center">
            <Kicker className="mb-7">{kicker}</Kicker>
            <Display text={title} size="lg" measure={16} className="mx-auto" />
            <p className="v-body mx-auto mt-7 max-w-[46ch] text-lg text-ink-1">{text}</p>
          </div>
          <div className="mt-14 grid gap-px border border-rule bg-rule sm:grid-cols-3">
            {people.map((p) => (
              <a key={p.name} href={telHref(p.phone)} className="group bg-panel p-6 transition-colors hover:bg-black-base md:p-8">
                <span className="v-mono block text-ink-2">{p.name}</span>
                <span className="v-title mt-3 block text-xl group-hover:text-signal md:text-2xl">{p.phone}</span>
                <span className="mt-1 block text-sm text-ink-2">{p.role}</span>
              </a>
            ))}
            <a href={`mailto:${email}`} className="group bg-panel p-6 transition-colors hover:bg-black-base md:p-8">
              <span className="v-mono block text-ink-2">{emailLabel}</span>
              <span className="mt-3 block break-words text-lg font-bold group-hover:text-signal md:text-xl">{email}</span>
            </a>
          </div>
          <div className="mt-12 flex justify-center">
            <Button label={cta} />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 px-2 pb-2">
          {images.slice(0, 3).map((src) => (
            <Photo key={src} src={src} sizes="33vw" className="aspect-[4/3] md:aspect-[16/10]" />
          ))}
        </div>
      </div>
    </section>
  );
}

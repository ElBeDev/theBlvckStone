import { Button } from "./Button";
import { Display } from "./Display";
import { Kicker } from "./Kicker";
import { Photo } from "./Photo";

// The closing ask: centred title, one sentence, the amber action, and an
// optional strip of photos under it.
export function CtaBand({
  kicker,
  title,
  text,
  cta,
  href = "/contacto",
  images = [],
}: {
  kicker?: string;
  title: string;
  text: string;
  cta: string;
  href?: string;
  images?: string[];
}) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-40">
      <div className="flex flex-col items-center text-center">
        {kicker && <Kicker className="mb-7">{kicker}</Kicker>}
        <Display text={title} size="lg" measure={16} className="mx-auto" />
        <p className="v-body mx-auto mt-7 max-w-[46ch] text-lg leading-relaxed text-ink-1 md:text-xl">{text}</p>
        <div className="mt-10">
          <Button href={href} label={cta} />
        </div>
      </div>
      {images.length > 0 && (
        <div className="mt-20 grid grid-cols-12 gap-3 md:mt-28">
          {images.slice(0, 3).map((src, i) => (
            <Photo
              key={src}
              src={src}
              sizes="(min-width: 768px) 50vw, 100vw"
              className={`aspect-[4/3] md:aspect-auto md:h-[26rem] ${i === 1 ? "col-span-12 md:col-span-6" : "col-span-6 md:col-span-3"} ${i === 1 ? "order-first md:order-none" : ""}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}

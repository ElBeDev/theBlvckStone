import { Display } from "./Display";
import { Kicker } from "./Kicker";
import { Photo } from "./Photo";

// Interior pages open on a full-bleed photo with the page title at the bottom
// left; without a photo, the title sits on the ground under the header.
export function PageHero({
  kicker,
  title,
  text,
  image,
  children,
  tall = true,
}: {
  kicker?: string;
  title: string;
  text?: string;
  image?: string;
  children?: React.ReactNode;
  tall?: boolean;
}) {
  return (
    <section className="relative isolate overflow-hidden">
      {image && <Photo src={image} plane priority />}
      <div
        className={`mx-auto flex max-w-7xl flex-col justify-end px-5 pb-16 pt-36 md:px-8 md:pb-24 md:pt-44 ${
          image && tall ? "min-h-[86svh]" : ""
        }`}
      >
        {kicker && <Kicker className="mb-7">{kicker}</Kicker>}
        <Display text={title} as="h1" size="xl" measure={16} />
        {text && <p className="v-body mt-8 max-w-[50ch] text-lg leading-relaxed text-ink-1 md:text-xl">{text}</p>}
        {children}
      </div>
    </section>
  );
}

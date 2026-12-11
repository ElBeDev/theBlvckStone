import { Photo } from "./Photo";

// A photo carrying chips on its lower edge, beside the section's text.
export function SplitFeature({
  image,
  chips,
  children,
  reverse = false,
}: {
  image: string;
  chips: string[];
  children: React.ReactNode;
  reverse?: boolean;
}) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
      <div className="grid items-center gap-12 md:grid-cols-12 md:gap-10 lg:gap-16">
        <div className={`relative md:col-span-6 ${reverse ? "md:order-last md:col-start-7" : ""}`}>
          <Photo src={image} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[4/5] sm:aspect-[4/3] md:aspect-[4/5]" />
          <ul className="absolute inset-x-0 bottom-0 z-10 flex flex-wrap gap-2 p-5 md:p-7">
            {chips.map((chip) => (
              <li key={chip} className="v-mono border border-ink-3 bg-black-base/50 px-3 py-2 text-ink-0 backdrop-blur-sm">
                {chip}
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-6 lg:col-span-5 lg:col-start-8">{children}</div>
      </div>
    </section>
  );
}

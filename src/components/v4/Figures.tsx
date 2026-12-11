import { fit } from "./fit";

export type Figure = { value: string; text: string; basis: string };

// Giant figures in columns between hairlines: the number, the sentence it
// stands for, and the basis of the calculation in mono.
export function Figures({ items }: { items: Figure[] }) {
  const cols = items.length >= 3 ? "lg:grid-cols-3" : "lg:grid-cols-2";
  return (
    <ul className={`grid border-t border-rule ${cols}`}>
      {items.map((item, i) => (
        <li
          key={item.value}
          className={`flex flex-col border-b border-rule py-10 lg:border-b-0 lg:py-12 ${i > 0 ? "lg:border-l lg:pl-10" : ""} ${i < items.length - 1 ? "lg:pr-10" : ""}`}
        >
          <div className="cq w-full">
            <p
              style={fit(item.value)}
              className="v-num fit text-ink-0 [--cap:4rem] sm:[--cap:5rem] md:[--cap:5.5rem] lg:[--cap:5rem] xl:[--cap:6rem]"
            >
              {item.value}
            </p>
          </div>
          <p className="v-title mt-6 max-w-[24ch] text-xl md:text-2xl">{item.text}</p>
          <p className="v-mono mt-6 max-w-[52ch] normal-case tracking-[0.02em] text-ink-2 lg:mt-auto lg:pt-8">{item.basis}</p>
        </li>
      ))}
    </ul>
  );
}

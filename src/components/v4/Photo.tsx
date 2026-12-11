import Image from "next/image";

// A photo washed in Petróleo. `plane` puts it behind text, full bleed, with a
// fade into the ground; otherwise it fills its parent box in the page.
export function Photo({
  src,
  alt = "",
  plane = false,
  dim = false,
  priority = false,
  sizes = "100vw",
  className = "",
  imgClassName = "",
}: {
  src: string;
  alt?: string;
  plane?: boolean;
  dim?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
  imgClassName?: string;
}) {
  return (
    <div
      className={`wash ${plane ? "wash-plane absolute inset-0 -z-10" : ""} ${dim ? "wash-dim" : ""} ${className}`}
      aria-hidden={alt === "" ? "true" : undefined}
    >
      <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className={`object-cover ${imgClassName}`} />
    </div>
  );
}

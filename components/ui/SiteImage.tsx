
import Image from "next/image";

const variants = {
  hero: {
    box: "aspect-[4/5] rounded-xl border border-[#C5A16D] p-1 shadow-lg",
    sizes: "(min-width: 768px) 440px, 100vw",
    fit: "object-top"
  },
  card: {
    box: "aspect-[4/5] rounded-lg",
    sizes: "(min-width: 1200px) 370px, (min-width: 768px) 33vw, 50vw",
    fit: ""
  },
  split: {
    box: "aspect-[3/5] rounded-lg",
    sizes: "(min-width: 768px) 280px, 50vw",
    fit: ""
  },
  thumb: {
    box: "size-24",
    sizes: "96px",
    fit: "mix-blend-multiply"
  },
};

type Props = {
  src: string;
  alt: string;
  variant: keyof typeof variants;
  className?: string;
};

export function SiteImage({
  src,
  alt,
  variant,
  className = ""
}: Props) {
  const v = variants[variant];

  return (
    <div className={`relative overflow-hidden ${v.box} ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={v.sizes}
        className={`object-cover ${v.fit}`}
        {...(variant === "hero"
          ? { fetchPriority: "high", loading: "eager" }
          : {})}
      />
    </div>
  );
}

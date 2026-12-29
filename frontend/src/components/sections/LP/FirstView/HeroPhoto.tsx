// components/sections/FirstView/HeroPhoto.tsx
import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  caption: string;
  label: string;
};

export function HeroPhoto({ src, alt, caption, label }: Props) {
  return (
    <figure className="flex w-full flex-col gap-3 lg:w-[680px] lg:shrink-0">
      <div className="relative h-[300px] w-full overflow-hidden rounded-[24px] sm:h-[400px] lg:h-[482px]">
        <Image src={src} alt={alt} fill priority sizes="(min-width: 1024px) 680px, 100vw" className="object-cover" />
      </div>
      <figcaption className="flex items-start justify-between text-[13px] font-medium leading-5 text-[#535466]">
        <span>{caption}</span>
        <span className="text-[11px] font-bold text-[#253bd0]">{label}</span>
      </figcaption>
    </figure>
  );
}
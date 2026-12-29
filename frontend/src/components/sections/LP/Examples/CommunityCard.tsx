// components/sections/Community/CommunityCard.tsx
import Image from "next/image";

type Props = {
  image: string;
  genre: string;
  genreClassName: string;
  title: string;
  lines: string[];
  meta: string;
};

export function CommunityCard({ image, genre, genreClassName, title, lines, meta }: Props) {
  return (
    <li className="flex flex-1 flex-col overflow-hidden rounded-[20px] border border-[#dfdcd2] bg-white">
      <div className="relative h-[214px] w-full">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 1024px) 417px, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col items-start gap-[13px] px-[22px] pb-[22px] pt-5">
        <span
          className={`rounded-[40px] px-[11px] py-[5px] text-[12px] font-bold leading-[18px] text-[#161933] ${genreClassName}`}
        >
          {genre}
        </span>
        <h3 className="text-[23px] font-bold leading-[34px] text-[#161933]">{title}</h3>
        <p className="text-[14px] font-normal leading-[24px] text-[#535466]">
          {lines.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </p>
        <p className="pt-[6px] text-[13px] font-medium leading-[22px] text-[#535466]">{meta}</p>
      </div>
    </li>
  );
}
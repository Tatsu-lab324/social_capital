// components/sections/Challenge/ChallengeItem.tsx
type Props = {
  number: string;
  title: string;
  description: string;
};

export function ChallengeItem({ number, title, description }: Props) {
  return (
    <li className="flex items-start gap-[22px] border-b border-[#dfdcd2] py-[18px]">
      <span className="font-[family-name:var(--font-inter)] text-[15px] font-bold leading-[26px] text-[#253bd0]">
        {number}
      </span>
      <div className="flex flex-1 flex-col gap-[3px]">
        <h3 className="text-[19px] font-bold leading-[28px] text-[#161933]">{title}</h3>
        <p className="text-[14px] font-normal leading-[24px] text-[#535466]">{description}</p>
      </div>
    </li>
  );
}
// components/sections/Features/FeatureCard.tsx
type Props = {
  badge: string;
  badgeClassName: string;
  title: string;
  description: string;
};

export function FeatureCard({ badge, badgeClassName, title, description }: Props) {
  return (
    <li className="flex min-h-[212px] flex-1 flex-col items-start gap-[14px] rounded-[20px] border border-[#dfdcd2] bg-white px-6 py-[26px]">
      <span
        className={`rounded-[40px] px-3 py-[5px] text-[12px] font-bold leading-[18px] text-[#161933] ${badgeClassName}`}
      >
        {badge}
      </span>
      <h3 className="text-[22px] font-bold leading-[32px] text-[#161933]">{title}</h3>
      <p className="text-[15px] font-normal leading-[26px] text-[#535466]">{description}</p>
    </li>
  );
}
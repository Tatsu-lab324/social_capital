// components/sections/HowItWorks/StepCard.tsx
type Props = {
  number: string;
  title: string;
  lines: string[];
};

export function StepCard({ number, title, lines }: Props) {
  return (
    <li className="flex flex-1 flex-col items-start gap-[14px] rounded-[18px] bg-white p-[26px]">
      <span className="font-[family-name:var(--font-inter)] text-[29px] font-extrabold leading-[38px] text-[#253bd0]">
        {number}
      </span>
      <h3 className="text-[21px] font-bold leading-[32px] text-[#161933]">{title}</h3>
      <p className="text-[14px] font-normal leading-[25px] text-[#535466]">
        {lines.map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </p>
    </li>
  );
}
// components/sections/Faq/FaqItem.tsx
type Props = {
  question: string;
  answer: string;
};

export function FaqItem({ question, answer }: Props) {
  return (
    <div className="flex flex-col gap-2 border-b border-[#dfdcd2] py-[21px]">
      <dt className="text-[17px] font-bold leading-[28px] text-[#161933]">{question}</dt>
      <dd className="text-[14px] font-normal leading-[26px] text-[#535466]">{answer}</dd>
    </div>
  );
}
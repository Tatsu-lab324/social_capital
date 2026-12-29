// components/sections/FirstView/MainMessage.tsx
import { Button } from "@/components/ui/Button";

export function MainMessage() {
  return (
    <div className="flex w-full flex-col items-start gap-6 lg:w-[568px] lg:shrink-0">
      <p className="text-[12px] font-bold leading-[18px] tracking-[2px] text-[#253bd0]">
        FIND YOUR PLACE
      </p>
      <h1 className="text-[44px] font-black leading-[1.27] sm:text-[56px] lg:text-[66px] lg:leading-[84px]">
        <span className="block text-[#161933]">好きが合うと、</span>
        <span className="block text-[#253bd0]">話がはずむ。</span>
      </h1>
      <p className="text-[18px] font-medium leading-[33px] text-[#535466]">
        読書、ゲーム、週末の散歩。<br />
        同じ趣味の仲間を見つけて、最大4人で<br />
        好きなことを語ったり、一緒に楽しんだり。
      </p>
      <Button href="/signup" icon="↗">無料で登録</Button>
    </div>
  );
}
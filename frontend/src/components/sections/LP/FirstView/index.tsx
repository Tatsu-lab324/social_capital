// components/sections/FirstView/index.tsx
import { MainMessage } from "./MainMessage";
import { HeroPhoto } from "./HeroPhoto";

export function FirstView() {
  return (
    <section className="bg-[#FBF9F3]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-12 px-6 pb-[68px] pt-[54px] lg:flex-row lg:px-[72px]">
        <MainMessage />
        <HeroPhoto
          src="/images/hero.png"
          alt="趣味を持ち寄る4人"
          caption="同じ「好き」から、会話がはじまる。"
          label="COMMUNITY LIFE"
        />
      </div>
    </section>
  );
}
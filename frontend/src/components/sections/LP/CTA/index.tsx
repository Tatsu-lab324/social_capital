// components/sections/Cta/index.tsx
import { SignupForm } from "./SignupForm";

export function CTA() {
  return (
    <div className="bg-[#faf8f1]">
      <section className="mx-auto w-full max-w-[1440px] px-6 py-12 lg:px-[72px] lg:py-[66px]">
        <div className="flex flex-col items-start gap-10 rounded-[28px] bg-[#253bd0] px-6 py-10 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-[54px] lg:py-[46px]">
          <div className="flex w-full flex-col items-start gap-[10px] lg:w-[570px] lg:shrink-0">
            <p className="font-[family-name:var(--font-inter)] text-[12px] font-bold leading-[18px] tracking-[2px] text-[#ececff]">
              07 / START HERE
            </p>
            <h2 className="text-[28px] font-black leading-[1.5] text-white lg:text-[37px] lg:leading-[55px]">
              次の週末、
              <br />
              同じ趣味の仲間と。
            </h2>
            <p className="text-[15px] font-normal leading-[27px] text-white">
              メールアドレスを入力して、無料登録を始めましょう。
            </p>
          </div>

          <SignupForm />
        </div>
      </section>
    </div>
  );
}
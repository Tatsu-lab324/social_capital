// components/sections/Pricing/index.tsx
export function Pricing() {
  return (
    <div className="bg-[#FBF9F3] scroll-mt-19" id="pricing">
      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-6 py-16 lg:flex-row lg:items-center lg:gap-24 lg:px-[72px] lg:py-[94px]">
        <div className="flex w-full flex-col items-start gap-[18px] lg:w-[542px] lg:shrink-0">
          <p className="font-[family-name:var(--font-inter)] text-[12px] font-bold leading-[18px] tracking-[2px] text-[#253bd0]">
            05 / PRICING
          </p>
          <h2 className="text-[32px] font-black leading-[1.4] text-[#161933] lg:text-[42px] lg:leading-[58px]">
            料金・プラン
          </h2>
          <p className="text-[16px] font-normal leading-[30px] text-[#535466]">
            まずは無料でアカウントを作成できます。
          </p>
        </div>

        <div className="flex w-full flex-col items-start gap-5 rounded-[24px] bg-[#171b3a] px-[37px] py-[31px] lg:flex-1">
          <p className="text-[14px] font-bold leading-[22px] text-[#dedeff]">有料プラン</p>
          <p className="flex items-baseline gap-[9px] text-white">
            <span className="text-[16px] font-bold leading-6">月額</span>
            <span className="font-[family-name:var(--font-inter)] text-[48px] font-extrabold leading-[1.13] lg:text-[60px] lg:leading-[68px]">
              500
            </span>
            <span className="text-[19px] font-bold leading-[26px]">円〜</span>
          </p>
        </div>
      </section>
    </div>
  );
}
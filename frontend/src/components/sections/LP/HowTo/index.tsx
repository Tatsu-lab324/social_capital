// components/sections/HowItWorks/index.tsx
import { StepCard } from "./StepCard";

const steps = [
  {
    title: "アカウントをつくる",
    lines: ["メールアドレスで登録。", "確認メールのリンクから手続きを進めます。"],
  },
  {
    title: "趣味で探す",
    lines: ["気になるテーマを選んで、", "集まりの内容や雰囲気をチェック。"],
  },
  {
    title: "集まりに参加する",
    lines: ["気になるコミュニティに参加。", "自分で新しい集まりをつくることもできます。"],
  },
];

export function HowTo() {
  return (
    <div className="bg-[#eaeaff] scroll-mt-19" id="how-to">
      <section className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[38px] px-6 pb-12 pt-12 lg:px-[72px] lg:pb-20 lg:pt-[74px]">
        <div className="flex flex-col gap-3">
          <p className="font-[family-name:var(--font-inter)] text-[12px] font-bold leading-[18px] tracking-[2px] text-[#253bd0]">
            03 / HOW IT WORKS
          </p>
          <h2 className="text-[28px] font-black leading-[1.45] text-[#161933] lg:text-[40px] lg:leading-[58px]">
            参加は、3ステップ。
          </h2>
          <p className="text-[16px] font-normal leading-[29px] text-[#535466]">
            参加したい集まりがあれば、メールアドレスから登録を始められます。
          </p>
        </div>

        <ol className="flex w-full flex-col gap-[22px] lg:flex-row">
          {steps.map((step, i) => (
            <StepCard
              key={step.title}
              number={String(i + 1).padStart(2, "0")}
              {...step}
            />
          ))}
        </ol>
      </section>
    </div>
  );
}
// components/sections/Features/index.tsx
import { FeatureCard } from "./FeatureCard";

const features = [
  {
    badge: "最大4人",
    badgeClassName: "bg-[#eaeaff]",
    title: "一人ずつ、話せる距離",
    description: "少人数だから、初対面でも話に入りやすく、気になったことをじっくり話せます。",
  },
  {
    badge: "趣味で探す",
    badgeClassName: "bg-[#f8e9dc]",
    title: "最初のひと言が見つかる",
    description: "同じテーマに興味がある人同士。最近読んだ本や、お気に入りの一杯が会話のきっかけになります。",
  },
  {
    badge: "自分で作る",
    badgeClassName: "bg-[#e4f0e6]",
    title: "好きなことを、集まりに",
    description: "ぴったりの集まりがなくても大丈夫。登録後は、趣味ごとにコミュニティをいくつでも作れます。",
  },
];

export function Reasons() {
  return (
    <div className="bg-[#faf8f1]">
      <section className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[30px] px-6 pb-12 pt-12 lg:px-[72px] lg:pb-20 lg:pt-[76px]">
        <div className="flex w-full flex-col gap-[10px]">
          <p className="font-[family-name:var(--font-inter)] text-[12px] font-bold leading-[18px] tracking-[2px] text-[#253bd0]">
            02 / WHY XOCIALCAPITAL
          </p>
          <h2 className="text-[28px] font-black leading-[1.45] text-[#161933] lg:text-[40px] lg:leading-[58px]">
            同じ「好き」から、無理なくつながる。
          </h2>
          <p className="text-[16px] font-normal leading-[28px] text-[#535466]">
            XocialCapitalは、趣味を通じて少人数で集まれるコミュニティプラットフォームです。
          </p>
        </div>

        <ul className="flex w-full flex-col gap-[22px] lg:flex-row">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </ul>
      </section>
    </div>
  );
}
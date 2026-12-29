// components/sections/Challenge/index.tsx
import { ChallengeItem } from "./ChallengeItem";

const items = [
  {
    title: "趣味の話をできる相手が近くにいない",
    description: "好きな作品や最近の発見を、誰かと分かち合いたい。",
  },
  {
    title: "大人数の集まりは、会話に入りづらい",
    description: "人数が多いと、話しかけるタイミングがつかめない。",
  },
  {
    title: "週末に趣味を楽しむきっかけがない",
    description: "一人でも楽しいけれど、たまには誰かと出かけたい。",
  },
];

export function Challenge() {
  return (
    <section className="bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-6 py-12 lg:flex-row lg:items-center lg:gap-14 lg:p-[72px]">
        <div className="flex w-full flex-col gap-3 lg:w-[384px] lg:shrink-0">
          <p className="font-[family-name:var(--font-inter)] text-[12px] font-bold leading-[18px] tracking-[2px] text-[#253bd0]">
            01 / THE CHALLENGE
          </p>
          <h2 className="text-[32px] font-black leading-[1.4] text-[#161933] lg:text-[40px] lg:leading-[56px]">
            こんなこと、
            <br />
            ありませんか？
          </h2>
          <p className="text-[15px] font-normal leading-[27px] text-[#535466]">
            趣味を一緒に楽しみたい。
            <br />
            でも、仲間を見つけるのは意外と難しい。
          </p>
        </div>

        <ul className="flex-1 border-t border-[#dfdcd2]">
          {items.map((item, i) => (
            <ChallengeItem
              key={item.title}
              number={String(i + 1).padStart(2, "0")}
              {...item}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
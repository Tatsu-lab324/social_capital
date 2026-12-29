// components/sections/Community/index.tsx
import { CommunityCard } from "./CommunityCard";

const communities = [
  {
    image: "/images/LP/Examples/reading.png",
    genre: "読書",
    genreClassName: "bg-[#eaeaff]",
    title: "夜ふかし読書会",
    lines: ["それぞれの一冊を持ち寄って、", "心に残った一文を話す夜。"],
    meta: "オンライン ／ 最大4人",
  },
  {
    image: "/images/LP/Examples/coffee.png",
    genre: "コーヒー",
    genreClassName: "bg-[#f8e9dc]",
    title: "週末のコーヒー部",
    lines: ["好きな豆や道具の話をしながら、", "週末に一杯を楽しむ集まり。"],
    meta: "対面 ／ 最大4人",
  },
  {
    image: "/images/LP/Examples/walk.png",
    genre: "散歩・写真",
    genreClassName: "bg-[#e4f0e6]",
    title: "まち歩きとフィルム",
    lines: ["路地や喫茶店をめぐって、", "見つけた風景を写真に残す。"],
    meta: "対面 ／ 最大4人",
  },
];

export function Examples() {
  return (
    <div className="bg-white scroll-mt-19" id="community">
      <section className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[34px] px-6 pb-16 lg:px-[72px] lg:pb-[92px]">
        <hr className="w-full border-t border-[#dfdcd2]" />

        <div className="flex flex-col gap-[10px] pt-8 lg:pt-[52px]">
          <p className="font-[family-name:var(--font-inter)] text-[12px] font-bold leading-[18px] tracking-[2px] text-[#253bd0]">
            04 / COMMUNITY IN PRACTICE
          </p>
          <h2 className="text-[28px] font-black leading-[1.45] text-[#161933] lg:text-[40px] lg:leading-[58px]">
            どんな集まりができる？
          </h2>
          <p className="text-[16px] font-normal leading-[26px] text-[#535466]">
            読書やコーヒー、街歩き。最大4人で楽しめる集まりの例をご紹介します。
          </p>
        </div>

        <ul className="flex w-full flex-col gap-[22px] lg:flex-row">
          {communities.map((c) => (
            <CommunityCard key={c.title} {...c} />
          ))}
        </ul>

        <p className="text-[12px] font-normal leading-[19px] text-[#535466]">
          ※ 写真と活動内容は利用イメージです。実際の開催実績ではありません。
        </p>
      </section>
    </div>
  );
}
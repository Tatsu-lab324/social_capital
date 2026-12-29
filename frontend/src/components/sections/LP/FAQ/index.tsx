// components/sections/Faq/index.tsx
import { FaqItem } from "./FaqItem";

const faqs = [
  {
    question: "1つのコミュニティには何人まで参加できますか？",
    answer: "コミュニティの定員は最大4人です。",
  },
  {
    question: "自分でコミュニティを作れますか？",
    answer: "はい。登録後は、趣味やテーマごとにいくつでも作れます。",
  },
  {
    question: "新規登録には何が必要ですか？",
    answer: "メールアドレスが必要です。届いた確認メールのリンクから登録を進めてください。",
  },
  {
    question: "アカウントの登録に料金はかかりますか？",
    answer: "いいえ。アカウント登録は無料です。有料プランは月額500円からです。",
  },
];

export function FAQ() {
  return (
    <div className="bg-white scroll-mt-19" id="faq">
      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-6 py-16 lg:flex-row lg:items-start lg:gap-[72px] lg:px-[72px] lg:py-[86px]">
        <div className="flex w-full flex-col items-start gap-3 lg:w-[454px] lg:shrink-0">
          <p className="font-[family-name:var(--font-inter)] text-[12px] font-bold leading-[18px] tracking-[2px] text-[#253bd0]">
            06 / FAQ
          </p>
          <h2 className="text-[28px] font-black leading-[1.45] text-[#161933] lg:text-[40px] lg:leading-[58px]">
            よくある質問
          </h2>
          <p className="text-[15px] font-normal leading-[28px] text-[#535466]">
            登録前に気になることをまとめました。
          </p>
        </div>

        <dl className="w-full border-t border-[#dfdcd2] lg:flex-1">
          {faqs.map((faq) => (
            <FaqItem key={faq.question} {...faq} />
          ))}
        </dl>
      </section>
    </div>
  );
}
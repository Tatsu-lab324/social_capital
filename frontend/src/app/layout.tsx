import type { Metadata } from "next";
import "./globals.css";
import { Inter, Noto_Sans_JP } from "next/font/google";
import Header from "@/components/layouts/Header";
import Footer from "@/components/layouts/Footer";

export const metadata: Metadata = {
  title: "XocialCapital",
  description: "好きな趣味でつながれる小規模なコミュニティプラットフォームです。",
};

// <html className={`${inter.variable} ${noto.variable}`}> のように付与し、
// body に font-[family-name:var(--font-noto)] を指定
const inter = Inter({ subsets: ["latin"], weight: ["700"], variable: "--font-inter" });
const noto = Noto_Sans_JP({ subsets: ["latin"], weight: ["500", "700", "900"], variable: "--font-noto" });

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ja"
      className={`${inter.variable} ${noto.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-(family-name:--font-noto)">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

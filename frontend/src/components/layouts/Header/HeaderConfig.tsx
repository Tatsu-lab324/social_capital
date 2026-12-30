// components/layouts/headerConfig.ts
import { HeaderAction, NavItem } from "@/app/types/Header";

// LP
export const landingNavItems: NavItem[] = [
  { label: "始め方", href: "/#how-to" },
  { label: "コミュニティ例", href: "/#community" },
  { label: "料金", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
];

export const guestActions: HeaderAction[] = [
  { label: "ログイン", href: "/login" },
  { label: "無料で登録", href: "/signup", variant: "primary" },
];

export const signupHeaderActions: HeaderAction[] = [
  { label: "← トップページへ戻る", href: "/", variant: "link" },
];

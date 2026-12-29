import Image from "next/image";
import { FirstView } from "@/components/sections/LP/FirstView";
import { Challenge } from "@/components/sections/LP/Challenge";
import { Reasons } from "@/components/sections/LP/Reasons";
import { HowTo } from "@/components/sections/LP/HowTo";
import { Examples } from "@/components/sections/LP/Examples";
import { Pricing } from "@/components/sections/LP/Pricing";
import { FAQ } from "@/components/sections/LP/FAQ";
import { CTA } from "@/components/sections/LP/CTA";
export default function Home() {
  return (
    <div>
      <FirstView />
      <Challenge />
      <Reasons />
      <HowTo />
      <Examples />
      <Pricing />
      <FAQ />
      <CTA />
    </div>
  );
}

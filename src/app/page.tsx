import type { Metadata } from "next";
import { FactoryHome } from "@/components/home/factory-home";
import { HomeFooter } from "@/components/home/home-footer";
import { StickyCta } from "@/components/sticky-cta";
import { localizedAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "GRIMM PUMP | Fire Pump Systems for Global Projects",
  description:
    "Review GRIMM fire pump systems by duty point, drive, water source and project documentation requirements.",
  alternates: localizedAlternates("/"),
};

// This unprefixed URL always renders in English. Localized pages retain
// their request-derived language and direction in the root layout.
export const dynamic = "force-static";
export const revalidate = 3600;

export default function Home() {
  return (
    <div className="home-editorial home-factory-reference">
      <FactoryHome />
      <HomeFooter />
      <StickyCta />
    </div>
  );
}

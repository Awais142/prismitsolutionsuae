import Pricing from "@/components/sections/Pricing";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing Plans | PrismIT Solutions Dubai",
  description:
    "Transparent web development pricing in AED for Dubai and UAE businesses. Rolling monthly plans with zero hidden fees.",
};

export default function PricingPage() {
  return (
    <div className="pt-28 pb-16">
      <Pricing />
      <FAQ />
      <CTA />
    </div>
  );
}

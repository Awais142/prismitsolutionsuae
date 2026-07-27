import Services from "@/components/sections/Services";
import CTA from "@/components/sections/CTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | PrismIT Solutions Dubai",
  description:
    "Explore our full suite of web development services in Dubai: WordPress, WooCommerce, Shopify, Custom Next.js apps, SEO, and Analytics.",
};

export default function ServicesPage() {
  return (
    <div className="pt-28 pb-16">
      <Services />
      <CTA />
    </div>
  );
}

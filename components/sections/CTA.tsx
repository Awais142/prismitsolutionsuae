"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import { SITE } from "@/lib/constants";
import { fadeUpVariants } from "@/lib/utils";

export default function CTA() {
  const whatsappUrl = `https://wa.me/${SITE.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
    "Hi PrismIT Solutions! I want to start a web development project for my UAE business."
  )}`;

  return (
    <section id="cta" className="section-padding relative w-full overflow-hidden">
      {/* Background gradient mesh */}
      <div className="absolute inset-0 bg-gradient-to-r from-teal-dark/20 via-emerald/10 to-transparent pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-emerald/10 blur-[120px] pointer-events-none" />

      <div className="container-custom relative">
        <motion.div
          className="glass-card-glow relative overflow-hidden p-8 sm:p-12 md:p-16 text-center border-emerald/30"
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Subtle glow orb inside card */}
          <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-teal/20 blur-[80px] pointer-events-none" />

          <div className="relative z-10 mx-auto w-full max-w-3xl">
            <span className="mb-4 inline-block rounded-full border border-border-strong bg-surface/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-emerald">
              Ready to Grow?
            </span>

            <h2 className="mb-6 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl font-heading">
              Let&apos;s Build Something Extraordinary for Your Business
            </h2>

            <p className="mb-10 text-lg leading-relaxed text-text-body">
              Whether you need a brand-new website, an e-commerce upgrade, or a custom web app, our Dubai team is ready to launch in 72 hours.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
              <MagneticButton
                href="/contact"
                className="bg-gradient-to-r from-teal-dark to-emerald px-8 py-3.5 text-base text-white"
              >
                Start Your Project
                <ArrowRight size={18} />
              </MagneticButton>

              <MagneticButton
                href={whatsappUrl}
                className="border border-[#25D366]/40 bg-[#25D366]/10 px-8 py-3.5 text-base text-white hover:bg-[#25D366]/20"
              >
                <MessageCircle size={18} className="text-[#25D366]" />
                WhatsApp Us
              </MagneticButton>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { SITE, TRUST_BADGES } from "@/lib/constants";
import CTA from "@/components/sections/CTA";
import { CheckCircle2, ShieldCheck, Zap, HeartHandshake } from "lucide-react";

const VALUES = [
  {
    icon: Zap,
    title: "Speed & Execution",
    description:
      "We launch websites in 72 hours without compromising on design, security, or performance.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent AED Pricing",
    description:
      "No hidden setup fees, surprise charges, or long lock-in contracts. Clear rolling monthly pricing.",
  },
  {
    icon: HeartHandshake,
    title: "Local UAE Support",
    description:
      "Dubai-based team available on WhatsApp and phone during UAE business hours.",
  },
  {
    icon: CheckCircle2,
    title: "Quality First",
    description:
      "Clean code, modern design, top-tier SEO practices, and seamless responsive performance.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          className="container-narrow mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 inline-block rounded-full border border-border-strong bg-surface/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-teal">
            About Us
          </span>
          <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl font-heading">
            Empowering UAE Businesses Through Digital Excellence
          </h1>
          <p className="text-lg leading-relaxed text-text-muted">
            {SITE.name} is a Dubai-based web development studio dedicated to helping local startups, SMEs, and brands establish a premium, high-converting digital presence.
          </p>
        </motion.div>

        {/* Values Grid */}
        <div className="mb-20 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                className="glass-card p-6 text-center sm:p-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-teal/20 to-emerald/10 text-teal">
                  <Icon size={28} />
                </div>
                <h3 className="mb-3 text-lg font-bold text-white font-heading">
                  {item.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Trust items */}
        <div className="rounded-2xl border border-glass-border bg-surface/30 p-8 text-center backdrop-blur-md sm:p-12 mb-16">
          <h2 className="mb-6 text-2xl font-bold text-white font-heading">
            Why UAE Companies Trust Us
          </h2>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {TRUST_BADGES.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-teal/30 bg-teal/5 px-5 py-2 text-sm font-semibold text-teal"
              >
                ✓ {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
      <CTA />
    </div>
  );
}

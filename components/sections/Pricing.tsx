"use client";

import { motion } from "framer-motion";
import { Check, Star, ArrowRight } from "lucide-react";
import { PRICING_PLANS, PRICING_NOTE } from "@/lib/constants";
import { fadeUpVariants, staggerContainer } from "@/lib/utils";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Pricing() {
  return (
    <section id="pricing" className="section-padding relative w-full overflow-hidden">
      {/* Background glow accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container-custom relative">
        {/* Section Heading */}
        <motion.div
          className="container-narrow mb-16 text-center"
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <span className="mb-4 inline-block rounded-full border border-border-strong bg-surface/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-teal">
            Transparent Pricing
          </span>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl font-heading">
            Simple AED Plans, Zero Hidden Fees
          </h2>
          <p className="text-lg leading-relaxed text-text-muted">
            Flexible rolling monthly plans tailored for UAE businesses. Upgrade or cancel anytime.
          </p>
        </motion.div>

        {/* Pricing Cards Grid */}
        <motion.div
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 items-stretch"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {PRICING_PLANS.map((plan) => (
            <motion.div
              key={plan.id}
              className={`relative flex flex-col justify-between p-6 sm:p-8 rounded-2xl transition-all duration-500 ${
                plan.popular
                  ? "glass-card-glow lg:-translate-y-4 border-emerald/40"
                  : "glass-card hover:border-border-strong"
              }`}
              variants={fadeUpVariants}
              whileHover={{ y: plan.popular ? -20 : -6 }}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-teal-dark to-emerald px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-lg flex items-center gap-1">
                  <Star size={12} className="fill-white" />
                  Most Popular
                </div>
              )}

              <div>
                {/* Header */}
                <div className="mb-6">
                  <span className="text-3xl mb-2 block">{plan.emoji}</span>
                  <h3 className="text-xl font-bold text-white font-heading">
                    {plan.name}
                  </h3>
                  <p className="mt-1 text-xs text-text-subtle">{plan.target}</p>
                </div>

                {/* Price */}
                <div className="mb-6 border-b border-border pb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-white font-heading sm:text-4xl">
                      {plan.price}
                    </span>
                  </div>
                  <span className="text-xs text-text-muted">{plan.priceNote}</span>
                </div>

                {/* Features */}
                <ul className="mb-8 space-y-3 text-sm text-text-body">
                  {plan.features.map((feature, i) => {
                    const isHeader = feature.endsWith(":");
                    if (isHeader) {
                      return (
                        <li key={i} className="pt-2 text-xs font-semibold uppercase tracking-wider text-teal">
                          {feature}
                        </li>
                      );
                    }
                    return (
                      <li key={i} className="flex items-start gap-2.5">
                        <Check size={16} className="mt-0.5 shrink-0 text-emerald" />
                        <span className="leading-tight">{feature}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* CTA Button */}
              <div>
                <MagneticButton
                  href="/contact"
                  className={`w-full py-3 text-sm ${
                    plan.popular
                      ? "bg-gradient-to-r from-teal-dark to-emerald text-white"
                      : "border border-border-strong bg-surface/50 text-white hover:bg-white/10"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight size={16} />
                </MagneticButton>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Pricing Note */}
        <motion.p
          className="mt-12 text-center text-xs text-text-subtle"
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {PRICING_NOTE}
        </motion.p>
      </div>
    </section>
  );
}

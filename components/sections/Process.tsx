"use client";

import { motion } from "framer-motion";
import { MousePointerClick, Send, Rocket, LucideIcon } from "lucide-react";
import { PROCESS_STEPS } from "@/lib/constants";
import { fadeUpVariants, staggerContainer } from "@/lib/utils";

const ICON_MAP: Record<string, LucideIcon> = {
  MousePointerClick,
  Send,
  Rocket,
};

export default function Process() {
  return (
    <section id="process" className="section-padding relative w-full overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/30 to-transparent pointer-events-none" />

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
            How It Works
          </span>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl font-heading">
            Three Steps to Launch
          </h2>
          <p className="text-lg leading-relaxed text-text-muted">
            A simple, transparent process from plan selection to going live.
          </p>
        </motion.div>

        {/* Steps Grid */}
        <motion.div
          className="grid grid-cols-1 gap-8 md:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {PROCESS_STEPS.map((step, index) => {
            const Icon = ICON_MAP[step.icon] || Rocket;

            return (
              <motion.div
                key={step.step}
                className="glass-card relative p-8 text-center transition-all duration-500 hover:border-border-strong"
                variants={fadeUpVariants}
                whileHover={{ y: -4 }}
              >
                {/* Step number + line connector */}
                <div className="relative mb-6 flex flex-col items-center">
                  {/* Step number badge */}
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-dark to-emerald shadow-lg shadow-teal/20">
                    <Icon size={28} className="text-white" />
                  </div>

                  {/* Step number */}
                  <span className="mt-3 text-xs font-bold uppercase tracking-widest text-teal">
                    Step {step.step}
                  </span>
                </div>

                {/* Connecting line (desktop only) */}
                {index < PROCESS_STEPS.length - 1 && (
                  <div className="absolute right-0 top-1/2 hidden h-px w-8 -translate-y-1/2 translate-x-full bg-gradient-to-r from-teal/40 to-transparent md:block" />
                )}

                {/* Content */}
                <h3 className="mb-3 text-xl font-bold text-white font-heading">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-text-muted">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

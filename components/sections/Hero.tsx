"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { TRUST_BADGES } from "@/lib/constants";
import MagneticButton from "@/components/ui/MagneticButton";

// Lazy-load the 3D scene — ssr: false is valid here because this is a Client Component
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 z-0" aria-hidden="true" />
  ),
});

// ──────────────────────────────────────────────
// Headline words for staggered text reveal
// ──────────────────────────────────────────────

const HEADLINE_WORDS = [
  "We",
  "Build",
  "Digital",
  "Experiences",
  "That",
  "Drive",
  "Growth",
];

const wordVariants = {
  hidden: { opacity: 0, y: 50, rotateX: -40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      delay: 0.3 + i * 0.08,
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  }),
};

const fadeUpVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay,
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  }),
};

// ──────────────────────────────────────────────
// Hero Section
// ──────────────────────────────────────────────

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden pt-20 pb-16"
    >
      {/* Background layers */}
      <div className="hero-gradient-mesh noise-overlay" />
      <HeroScene />

      {/* Content */}
      <div className="container-custom relative z-10 text-center flex flex-col items-center justify-center pt-16">
        {/* Trust badges strip */}
        <motion.div
          className="mb-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
          initial="hidden"
          animate="visible"
          custom={0.15}
          variants={fadeUpVariant}
        >
          {TRUST_BADGES.map((badge, i) => (
            <span
              key={badge}
              className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-text-muted"
            >
              {i > 0 && (
                <span className="hidden h-1 w-1 rounded-full bg-teal/60 sm:block" />
              )}
              {badge}
            </span>
          ))}
        </motion.div>

        {/* Headline with staggered word reveal */}
        <h1 className="mb-6 flex flex-wrap justify-center text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl font-heading">
          {HEADLINE_WORDS.map((word, i) => (
            <motion.span
              key={`${word}-${i}`}
              className={`inline-block mr-2 sm:mr-3.5 ${
                word === "Digital" || word === "Experiences"
                  ? "gradient-text"
                  : ""
              }`}
              initial="hidden"
              animate="visible"
              custom={i}
              variants={wordVariants}
              style={{ perspective: "600px" }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Subtitle */}
        <motion.p
          className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-text-body sm:text-xl"
          initial="hidden"
          animate="visible"
          custom={1.0}
          variants={fadeUpVariant}
        >
          Dubai&apos;s premium web development studio. High-performance
          websites, e-commerce stores, and custom applications — launched fast,
          priced transparently in AED.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="mb-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6"
          initial="hidden"
          animate="visible"
          custom={1.2}
          variants={fadeUpVariant}
        >
          <MagneticButton
            href="/pricing"
            className="bg-gradient-to-r from-teal-dark to-emerald px-8 py-3.5 text-base text-white"
          >
            View Plans
            <ArrowRight size={18} />
          </MagneticButton>
          <MagneticButton
            href="/contact"
            className="border border-border-strong bg-transparent px-8 py-3.5 text-base text-white hover:bg-white/5"
          >
            Contact Us
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll cue positioned independently at section bottom */}
      <motion.div
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <div className="scroll-cue flex flex-col items-center gap-1.5 text-text-subtle">
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <ChevronDown size={18} />
        </div>
      </motion.div>
    </section>
  );
}

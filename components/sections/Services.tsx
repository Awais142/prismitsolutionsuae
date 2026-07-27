"use client";

import { motion } from "framer-motion";
import {
  Globe,
  ShoppingCart,
  Code2,
  Mail,
  Search,
  BarChart3,
  LucideIcon,
} from "lucide-react";
import { SERVICES } from "@/lib/constants";
import type { Service } from "@/lib/constants";
import { staggerContainer, fadeUpVariants } from "@/lib/utils";

// ──────────────────────────────────────────────
// Icon mapper
// ──────────────────────────────────────────────

const ICON_MAP: Record<string, LucideIcon> = {
  Globe,
  ShoppingCart,
  Code2,
  Mail,
  Search,
  BarChart3,
};

// ──────────────────────────────────────────────
// Section Heading (reusable)
// ──────────────────────────────────────────────

function SectionHeading({
  badge,
  title,
  description,
}: {
  badge: string;
  title: string;
  description?: string;
}) {
  return (
    <motion.div
      className="container-narrow mb-16 text-center"
      variants={fadeUpVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      <span className="mb-4 inline-block rounded-full border border-border-strong bg-surface/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-teal">
        {badge}
      </span>
      <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl font-heading">
        {title}
      </h2>
      {description && (
        <p className="text-lg leading-relaxed text-text-muted">{description}</p>
      )}
    </motion.div>
  );
}

// ──────────────────────────────────────────────
// Service Card
// ──────────────────────────────────────────────

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = ICON_MAP[service.icon] || Globe;
  const isOdd = index % 2 !== 0;

  return (
    <motion.div
      className="glass-card group relative overflow-hidden p-6 transition-all duration-500 hover:border-border-strong sm:p-8"
      variants={{
        hidden: {
          opacity: 0,
          y: 30,
          scale: 0.98,
        },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            duration: 0.6,
            ease: [0.25, 0.46, 0.45, 0.94] as const,
          },
        },
      }}
      whileHover={{ y: -4 }}
    >
      {/* Hover glow */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-teal/5 to-emerald/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative z-10">
        {/* Icon */}
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal/20 to-emerald/10 text-teal transition-colors duration-300 group-hover:from-teal/30 group-hover:to-emerald/20">
          <Icon size={24} />
        </div>

        {/* Title */}
        <h3 className="mb-3 text-xl font-bold text-white font-heading">
          {service.title}
        </h3>

        {/* Description */}
        <p className="mb-5 text-sm leading-relaxed text-text-muted">
          {service.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-surface/50 px-3 py-1 text-xs font-medium text-text-subtle transition-colors group-hover:border-border-strong group-hover:text-teal"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ──────────────────────────────────────────────
// Services Section
// ──────────────────────────────────────────────

export default function Services() {
  return (
    <section id="services" className="section-padding relative w-full overflow-hidden">
      <div className="container-custom">
        <SectionHeading
          badge="What We Do"
          title="Services Built for the UAE Market"
          description="From business websites to custom applications — everything your Dubai business needs to thrive online."
        />

        <motion.div
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { PORTFOLIO_PROJECTS } from "@/lib/constants";
import CTA from "@/components/sections/CTA";

export default function PortfolioPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="container-custom">
        <motion.div
          className="container-narrow mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 inline-block rounded-full border border-border-strong bg-surface/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-teal">
            Our Work
          </span>
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl font-heading">
            Featured Projects
          </h1>
          <p className="text-lg leading-relaxed text-text-muted">
            A showcase of high-performance websites, e-commerce stores, and custom web applications we&apos;ve built for UAE businesses.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              className="glass-card group relative overflow-hidden p-6 transition-all duration-500 hover:border-border-strong sm:p-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="rounded-full bg-teal/10 px-3 py-1 text-xs font-semibold text-teal">
                  {project.category}
                </span>
              </div>
              <h3 className="mb-3 text-xl font-bold text-white font-heading">
                {project.title}
              </h3>
              <p className="mb-6 text-sm leading-relaxed text-text-muted">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border bg-surface/50 px-3 py-1 text-xs font-medium text-text-subtle"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <CTA />
    </div>
  );
}

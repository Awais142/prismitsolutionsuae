"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";
import { fadeUpVariants, staggerContainer } from "@/lib/utils";

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding relative w-full overflow-hidden">
      <div className="container-custom">
        {/* Section Heading */}
        <motion.div
          className="container-narrow mb-16 text-center"
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <span className="mb-4 inline-block rounded-full border border-border-strong bg-surface/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-teal">
            Client Success
          </span>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl font-heading">
            Trusted by UAE Businesses
          </h2>
          <p className="text-lg leading-relaxed text-text-muted">
            Here is what local brands and companies across Dubai & the Emirates have to say.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {TESTIMONIALS.map((item, index) => (
            <motion.div
              key={item.id}
              className="glass-card relative p-6 sm:p-8 transition-all duration-500 hover:border-border-strong flex flex-col justify-between"
              variants={{
                hidden: { opacity: 0, y: 30, scale: 0.98 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    duration: 0.5,
                    delay: index * 0.1,
                    ease: [0.25, 0.46, 0.45, 0.94] as const,
                  },
                },
              }}
              whileHover={{ y: -4 }}
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 text-teal/10" size={48} />

              <div>
                {/* Rating Stars */}
                <div className="mb-4 flex items-center gap-1">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-emerald text-emerald"
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="mb-6 text-sm leading-relaxed text-text-body italic sm:text-base">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="border-t border-border/60 pt-4 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-teal-dark to-emerald flex items-center justify-center text-white font-bold text-sm">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white font-heading">
                    {item.name}
                  </h4>
                  <p className="text-xs text-text-subtle">
                    {item.role}, <span className="text-teal">{item.company}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

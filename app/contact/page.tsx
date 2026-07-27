"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SITE } from "@/lib/constants";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    plan: "basic",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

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
            Get In Touch
          </span>
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl font-heading">
            Let&apos;s Build Something Great Together
          </h1>
          <p className="text-lg leading-relaxed text-text-muted">
            Have a question or ready to start your project? Reach out to our Dubai team today.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Contact Details */}
          <motion.div
            className="lg:col-span-5 space-y-6"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card p-8">
              <h3 className="mb-6 text-xl font-bold text-white font-heading">
                Contact Information
              </h3>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-teal">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-text-subtle">
                      Email Us
                    </span>
                    <p className="text-sm font-medium text-white">
                      <a href={`mailto:${SITE.email}`} className="hover:text-teal">
                        {SITE.email}
                      </a>
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-teal">
                    <Phone size={20} />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-text-subtle">
                      WhatsApp / Phone
                    </span>
                    <p className="text-sm font-medium text-white">
                      <a
                        href={`https://wa.me/${SITE.whatsapp.replace(/\+/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-teal"
                      >
                        {SITE.whatsappDisplay}
                      </a>
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-teal">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-text-subtle">
                      Location
                    </span>
                    <p className="text-sm font-medium text-white">
                      {SITE.location}
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card p-8 sm:p-10">
              {submitted ? (
                <div className="py-12 text-center">
                  <CheckCircle size={56} className="mx-auto mb-4 text-emerald" />
                  <h3 className="mb-2 text-2xl font-bold text-white font-heading">
                    Thank You!
                  </h3>
                  <p className="text-text-muted">
                    We have received your request and will get back to you within 2 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-white">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ahmed Al Mansoori"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-white placeholder-text-subtle focus:border-teal focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-white">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="ahmed@example.ae"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-white placeholder-text-subtle focus:border-teal focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-white">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        placeholder="+971 50 000 0000"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-white placeholder-text-subtle focus:border-teal focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-white">
                      Select Plan / Service
                    </label>
                    <select
                      value={formData.plan}
                      onChange={(e) =>
                        setFormData({ ...formData, plan: e.target.value })
                      }
                      className="w-full rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-white focus:border-teal focus:outline-none"
                    >
                      <option value="basic" className="bg-bg text-white">Basic Website (500 AED/mo)</option>
                      <option value="ecommerce-starter" className="bg-bg text-white">Ecommerce Starter (750 AED/mo)</option>
                      <option value="ecommerce-growth" className="bg-bg text-white">Ecommerce Growth (1,750 AED/mo)</option>
                      <option value="custom" className="bg-bg text-white">Custom Development</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-white">
                      Message / Project Details
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell us about your business and goals..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-white placeholder-text-subtle focus:border-teal focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-dark to-emerald px-8 py-3.5 text-base font-semibold text-white transition-all hover:shadow-lg hover:shadow-teal/25"
                  >
                    Send Message
                    <Send size={18} />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

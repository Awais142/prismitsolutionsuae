import Link from "next/link";
import { SITE, NAV_LINKS, SERVICES } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border bg-bg-elevated w-full">
      {/* Gradient top border accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal/50 to-transparent" />

      <div className="container-custom">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 gap-10 py-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-0.5 mb-4">
              <span className="text-xl font-extrabold tracking-tight text-white font-heading">
                PRISMIT
              </span>
              <span className="text-xl font-extrabold tracking-tight text-teal font-heading">
                SOLUTIONS
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-text-muted max-w-xs">
              Dubai-based web development studio crafting premium websites and
              digital experiences for UAE businesses.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-muted transition-colors duration-300 hover:text-teal"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="space-y-3">
              {SERVICES.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    href="/services"
                    className="text-sm text-text-muted transition-colors duration-300 hover:text-teal"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-sm text-text-muted transition-colors duration-300 hover:text-teal"
                >
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${SITE.whatsapp.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-muted transition-colors duration-300 hover:text-teal"
                >
                  {SITE.whatsappDisplay}
                </a>
              </li>
              <li className="text-sm text-text-muted">{SITE.location}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-border py-6 sm:flex-row">
          <p className="text-xs text-text-subtle">
            &copy; {currentYear} PrismIT Solutions. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/pricing"
              className="text-xs text-text-subtle transition-colors hover:text-teal"
            >
              Pricing
            </Link>
            <Link
              href="/contact"
              className="text-xs text-text-subtle transition-colors hover:text-teal"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

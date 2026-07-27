// ──────────────────────────────────────────────
// PrismIT Solutions UAE — Site Constants
// ──────────────────────────────────────────────

export const SITE = {
  name: "PrismIT Solutions",
  domain: "prismitsolutions.ae",
  tagline: "Premium Digital Solutions for the UAE Market",
  description:
    "Dubai-based web development studio crafting high-performance websites, e-commerce stores, and custom applications for UAE businesses.",
  whatsapp: "+971501234567",
  whatsappDisplay: "+971 50 123 4567",
  email: "hello@prismitsolutions.ae",
  location: "Dubai, UAE",
} as const;

export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const TRUST_BADGES = [
  "SSL Secured",
  "UAE-Based Support",
  "72hr Launch",
  "Clear AED Pricing",
] as const;

// ──────────────────────────────────────────────
// Services
// ──────────────────────────────────────────────

export interface Service {
  id: string;
  icon: string; // lucide icon name
  title: string;
  description: string;
  tags: string[];
}

export const SERVICES: Service[] = [
  {
    id: "wordpress",
    icon: "Globe",
    title: "WordPress Websites",
    description:
      "Modern, responsive business websites built on WordPress — fast, secure, and easy to manage. Perfect for UAE service businesses, personal brands, and local companies.",
    tags: ["Custom Design", "SEO-Ready", "Speed Optimised"],
  },
  {
    id: "ecommerce",
    icon: "ShoppingCart",
    title: "WooCommerce & Shopify Stores",
    description:
      "Full-featured e-commerce stores. We handle product setup, payments, shipping, and conversion-focused layouts built to sell.",
    tags: ["WooCommerce", "Shopify", "Checkout Optimisation"],
  },
  {
    id: "custom-dev",
    icon: "Code2",
    title: "Custom Development",
    description:
      "Bespoke web applications, dashboards, API integrations, and automations built with Next.js or React.",
    tags: ["Next.js/React", "APIs & Integrations", "Custom Dashboards"],
  },
  {
    id: "email-marketing",
    icon: "Mail",
    title: "Email Marketing",
    description:
      "High-converting email campaigns and automated flows built in Klaviyo or Mailchimp.",
    tags: ["Klaviyo", "Mailchimp", "Automated Flows"],
  },
  {
    id: "seo",
    icon: "Search",
    title: "SEO Optimisation",
    description:
      "On-page SEO, technical audits, Google Business setup, and structured data for UAE-based businesses.",
    tags: ["Technical SEO", "Local SEO", "Google Business"],
  },
  {
    id: "analytics",
    icon: "BarChart3",
    title: "Analytics & Tracking",
    description:
      "GA4 setup, conversion tracking, and full analytics dashboards so you know exactly how your site performs.",
    tags: ["GA4 Setup", "Conversion Tracking", "Vercel Analytics"],
  },
];

// ──────────────────────────────────────────────
// Pricing Plans (UAE — AED)
// ──────────────────────────────────────────────

export interface PricingPlan {
  id: string;
  emoji: string;
  name: string;
  price: string;
  priceNote: string;
  target: string;
  features: string[];
  popular: boolean;
  cta: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "basic",
    emoji: "💻",
    name: "Basic Website Plan",
    price: "500 AED",
    priceNote: "/ Month (+ 5% VAT)",
    target: "Small businesses, consultants, local brands.",
    features: [
      "1–4 Pages (Home, About, Services, Contact)",
      "WhatsApp & Email Integration",
      "Hosting & SSL Included",
      "Responsive Design (mobile & tablet)",
      "Monthly Updates & Support",
    ],
    popular: false,
    cta: "Get Started",
  },
  {
    id: "ecommerce-starter",
    emoji: "🛒",
    name: "Ecommerce Starter Plan",
    price: "750 AED",
    priceNote: "/ Month (+ 5% VAT)",
    target: "Small–medium online stores.",
    features: [
      "Everything in Basic Plan, plus:",
      "Shopify / WooCommerce Setup",
      "Up to 50 Product Listings",
      "Monthly Product Updates",
      "Basic SEO",
      "Priority Support",
    ],
    popular: true,
    cta: "Get Started",
  },
  {
    id: "ecommerce-growth",
    emoji: "📈",
    name: "Ecommerce Growth Plan",
    price: "1,750 AED",
    priceNote: "/ Month (+ 5% VAT)",
    target: "Scaling online stores.",
    features: [
      "Everything in Starter Plan, plus:",
      "Unlimited Products",
      "SEO Strategy",
      "Competitor Analysis",
      "GA4 Setup & Dashboard",
      "Advanced SEO",
      "Dedicated Support",
    ],
    popular: false,
    cta: "Get Started",
  },
  {
    id: "custom",
    emoji: "🛠️",
    name: "Custom Plan",
    price: "Bespoke",
    priceNote: "Pricing",
    target: "Complex applications / enterprises.",
    features: [
      "Tailored to Exact Requirements",
      "Custom Page Count & Functionality",
      "API & CRM Integrations",
      "Bespoke Design & Animations",
      "Dedicated Account Manager",
      "Flexible SLA & Delivery Timeline",
    ],
    popular: false,
    cta: "Contact Us",
  },
];

export const PRICING_NOTE =
  "All prices exclude 5% VAT. Plans are rolling monthly — no minimum commitment.";

// ──────────────────────────────────────────────
// Process Steps
// ──────────────────────────────────────────────

export interface ProcessStep {
  step: number;
  icon: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    icon: "MousePointerClick",
    title: "Choose Your Plan",
    description:
      "Select the plan that matches your business goals. Transparent AED pricing, no setup fees.",
  },
  {
    step: 2,
    icon: "Send",
    title: "Send Domain & Content",
    description:
      "Share your domain, logo, brand assets, images, and text. No content yet? We'll help you write it.",
  },
  {
    step: 3,
    icon: "Rocket",
    title: "Go Live Fast",
    description:
      "We design, build, secure, and launch your site — fully live and indexed by Google.",
  },
];

// ──────────────────────────────────────────────
// Testimonials (UAE placeholders — swap later)
// ──────────────────────────────────────────────

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number; // out of 5
}

// PLACEHOLDER: Replace these with real client testimonials
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Ahmed Al Rashid",
    role: "Founder",
    company: "Dubai Marina Fitness Studio",
    quote:
      "PrismIT transformed our online presence. Our bookings increased by 300% within the first month of launching our new website. The team understood exactly what our Dubai audience needed.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Fatima Hassan",
    role: "Managing Director",
    company: "Al Barsha Consultancy",
    quote:
      "Professional, fast, and they truly understand the UAE market. Our site was live in under 72 hours and the SEO results have been outstanding. Highly recommended.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Omar Khalil",
    role: "E-commerce Manager",
    company: "Sharjah Boutique",
    quote:
      "Our Shopify store went from zero to 200+ orders in the first quarter. PrismIT's attention to detail on the checkout flow and mobile experience made all the difference.",
    rating: 5,
  },
  {
    id: "t4",
    name: "Layla Mahmoud",
    role: "CEO",
    company: "JBR Properties Group",
    quote:
      "The custom dashboard they built for our property listings is exceptional. Fast, intuitive, and our agents love using it. Best investment we've made this year.",
    rating: 5,
  },
];

// ──────────────────────────────────────────────
// FAQ (UAE-adapted)
// ──────────────────────────────────────────────

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "How quickly can my website go live?",
    answer:
      "Most websites are designed, built, and launched within 72 hours of receiving your content and brand assets. Complex custom projects may take longer — we'll agree a timeline upfront.",
  },
  {
    question: "Are prices in AED? Is VAT included?",
    answer:
      "All prices are listed in AED. VAT at 5% is charged separately on top of the listed price, in line with UAE tax regulations. You'll receive a proper tax invoice each month.",
  },
  {
    question: "Do I need to provide my own hosting and domain?",
    answer:
      "Hosting and SSL are included in all our plans at no extra cost. If you already have a domain, we'll connect it for you. If not, we can help you register one.",
  },
  {
    question: "Can I upgrade or downgrade my plan later?",
    answer:
      "Absolutely. All plans are rolling monthly with no minimum commitment. You can upgrade, downgrade, or cancel at any time with 30 days notice.",
  },
  {
    question: "Do you support businesses outside Dubai?",
    answer:
      "Yes — we work with businesses across the UAE including Abu Dhabi, Sharjah, Ajman, and the Northern Emirates. We also serve international clients looking to establish a digital presence in the UAE market.",
  },
  {
    question: "What if I don't have content or images ready?",
    answer:
      "No problem. We can help with copywriting, source professional stock imagery, and guide you through the content process. Just share your business details and we'll handle the rest.",
  },
  {
    question: "How do I communicate with the team?",
    answer:
      "We're available via WhatsApp, email, and video call during UAE business hours (Sunday–Thursday). Most clients prefer WhatsApp for quick updates — we respond within the hour.",
  },
  {
    question: "Will my site be mobile-friendly?",
    answer:
      "Every site we build is fully responsive and optimised for mobile, tablet, and desktop. We test across all major devices and browsers before launch.",
  },
];

// ──────────────────────────────────────────────
// Portfolio (placeholders)
// ──────────────────────────────────────────────

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
}

// PLACEHOLDER: Replace with real portfolio projects
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "p1",
    title: "Dubai Marina Fitness",
    category: "WordPress",
    description:
      "A high-performance fitness studio website with class booking integration and member portal.",
    tags: ["WordPress", "Booking System", "Responsive"],
  },
  {
    id: "p2",
    title: "Gulf Spice Market",
    category: "E-commerce",
    description:
      "Premium Shopify store for artisan spice blends, featuring subscription boxes and UAE-wide delivery.",
    tags: ["Shopify", "Subscriptions", "Payment Gateway"],
  },
  {
    id: "p3",
    title: "Al Barsha Legal",
    category: "WordPress",
    description:
      "Professional consultancy website with multi-language support and appointment scheduling.",
    tags: ["WordPress", "Multilingual", "SEO"],
  },
  {
    id: "p4",
    title: "JBR Luxury Rentals",
    category: "Custom Development",
    description:
      "Custom property listing platform with advanced search, virtual tours, and lead management dashboard.",
    tags: ["Next.js", "Dashboard", "API Integration"],
  },
  {
    id: "p5",
    title: "Sharjah Artisan Collective",
    category: "E-commerce",
    description:
      "WooCommerce marketplace connecting local artisans with buyers across the GCC region.",
    tags: ["WooCommerce", "Marketplace", "Multi-vendor"],
  },
  {
    id: "p6",
    title: "Desert Safari Adventures",
    category: "WordPress",
    description:
      "Tourism booking site with real-time availability, WhatsApp integration, and multi-currency support.",
    tags: ["WordPress", "Booking", "Multi-currency"],
  },
];

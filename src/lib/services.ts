import type { EnquiryStatus, ServiceCategory } from "./types";

export const WEBSITE_CATEGORIES: ServiceCategory[] = [
  {
    id: "business-website",
    serviceType: "website",
    name: "Business Website",
    shortName: "Business",
    description:
      "Want to bring your business online? We can create a professional website to introduce your business and help customers contact you.",
    suitableFor: "Shops, local businesses, clinics, offices, and service providers",
    ctaLabel: "Get This Website",
  },
  {
    id: "ecommerce-website",
    serviceType: "website",
    name: "E-commerce Website",
    shortName: "Online Store",
    description:
      "Sell your products directly online with easy product browsing, a shopping cart, and simple order management.",
    suitableFor: "Retail shops, clothing brands, wholesalers, and home businesses",
    ctaLabel: "Get This Website",
  },
  {
    id: "portfolio-website",
    serviceType: "website",
    name: "Portfolio Website",
    shortName: "Portfolio",
    description:
      "Showcase your best work clearly so new clients can see what you do and reach out with confidence.",
    suitableFor: "Photographers, designers, architects, freelancers, and artists",
    ctaLabel: "Get This Website",
  },
  {
    id: "personal-website",
    serviceType: "website",
    name: "Personal Website",
    shortName: "Personal",
    description:
      "Build a clean personal space online to share your story, skills, achievements, and contact details.",
    suitableFor: "Professionals, coaches, consultants, teachers, and creators",
    ctaLabel: "Get This Website",
  },
  {
    id: "school-college-website",
    serviceType: "website",
    name: "School & College Website",
    shortName: "Education",
    description:
      "Give students and parents one clear place for admissions, courses, notices, events, and contact information.",
    suitableFor: "Schools, colleges, coaching centers, and training institutes",
    ctaLabel: "Get This Website",
  },
  {
    id: "custom-website",
    serviceType: "website",
    name: "Custom Website",
    shortName: "Custom",
    description:
      "Have a unique idea that does not fit a standard category? Tell us what you need and we will design it around you.",
    suitableFor: "Startups, organizations, and special business requirements",
    ctaLabel: "Get This Website",
  },
];

export const APP_CATEGORIES: ServiceCategory[] = [
  {
    id: "business-app",
    serviceType: "app",
    name: "Business App",
    shortName: "Business",
    description:
      "Make it easier for customers to stay connected with your business, check updates, and reach you right from their phone.",
    suitableFor: "Growing businesses, service teams, dealers, and customer networks",
    ctaLabel: "Build My App",
  },
  {
    id: "shopping-app",
    serviceType: "app",
    name: "Shopping App",
    shortName: "Shopping",
    description:
      "Let customers browse your products, place orders in a few taps, and return easily to buy again.",
    suitableFor: "Stores, boutiques, grocery shops, and direct-to-customer brands",
    ctaLabel: "Build My App",
  },
  {
    id: "education-app",
    serviceType: "app",
    name: "Education App",
    shortName: "Education",
    description:
      "Share lessons, study material, announcements, and schedules in a simple app students enjoy using.",
    suitableFor: "Tutors, coaching classes, schools, and learning platforms",
    ctaLabel: "Build My App",
  },
  {
    id: "booking-app",
    serviceType: "app",
    name: "Booking App",
    shortName: "Booking",
    description:
      "Help customers book appointments, slots, or visits effortlessly without long back-and-forth phone calls.",
    suitableFor: "Salons, clinics, fitness studios, consultants, and event venues",
    ctaLabel: "Build My App",
  },
  {
    id: "delivery-app",
    serviceType: "app",
    name: "Delivery App",
    shortName: "Delivery",
    description:
      "Accept orders smoothly, share order status updates, and organize local deliveries from one simple app.",
    suitableFor: "Restaurants, bakeries, pharmacies, water & grocery delivery services",
    ctaLabel: "Build My App",
  },
  {
    id: "custom-mobile-app",
    serviceType: "app",
    name: "Custom Mobile App",
    shortName: "Custom",
    description:
      "Have a fresh mobile app idea? We listen first, keep things simple, and turn your concept into a real app.",
    suitableFor: "Founders, entrepreneurs, and businesses with unique workflows",
    ctaLabel: "Build My App",
  },
];

export const ALL_CATEGORIES: ServiceCategory[] = [
  ...WEBSITE_CATEGORIES,
  ...APP_CATEGORIES,
];

export function findCategoryById(id: string | null | undefined): ServiceCategory | undefined {
  if (!id) return undefined;
  return ALL_CATEGORIES.find((cat) => cat.id === id || cat.name.toLowerCase() === id.toLowerCase());
}

export const BUDGET_OPTIONS = [
  { id: "under-15k", label: "Under ₹15,000", note: "Simple starter website" },
  { id: "15k-35k", label: "₹15,000 – ₹35,000", note: "Standard business website" },
  { id: "35k-75k", label: "₹35,000 – ₹75,000", note: "Online store or starter app" },
  { id: "75k-150k", label: "₹75,000 – ₹1,50,000", note: "Custom website or mobile app" },
  { id: "150k-plus", label: "₹1,50,000+", note: "Full custom platform or app" },
  { id: "unsure", label: "Not sure yet", note: "Help me choose a fair budget" },
] as const;

export const TIMELINE_OPTIONS = [
  "As soon as possible (2–4 weeks)",
  "Within 1–2 months",
  "Within 3 months",
  "Flexible / Just exploring",
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Choose Your Service",
    description: "Select Website Development or App Development.",
  },
  {
    step: "02",
    title: "Tell Us Your Idea",
    description:
      "Share your requirements through our simple form or chat assistant.",
  },
  {
    step: "03",
    title: "Let's Build It",
    description:
      "Our team discusses your project and starts the development process after approval.",
  },
] as const;

export const WHY_CHOOSE_US = [
  {
    icon: "message",
    title: "Easy Communication",
    description:
      "We speak in plain, simple language and keep you updated at every step.",
  },
  {
    icon: "palette",
    title: "Custom Design",
    description:
      "Every website and app is shaped around your brand, customers, and goals.",
  },
  {
    icon: "smartphone",
    title: "Mobile-Friendly Development",
    description:
      "Your website and app look clean and work smoothly on every phone and screen.",
  },
  {
    icon: "life-buoy",
    title: "Support After Delivery",
    description:
      "We stay available after launch to help with questions, updates, and fixes.",
  },
] as const;

export const STATUS_META: Record<
  EnquiryStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  new: {
    label: "New",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
    dotClass: "bg-blue-600",
  },
  contacted: {
    label: "Contacted",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
    dotClass: "bg-amber-500",
  },
  in_progress: {
    label: "In Progress",
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
    dotClass: "bg-indigo-600",
  },
  completed: {
    label: "Completed",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dotClass: "bg-emerald-600",
  },
};

export interface FAQItem {
  id: string;
  label: string;
  answer: string;
}

export const CHATBOT_FAQS: FAQItem[] = [
  {
    id: "website-dev",
    label: "Website development",
    answer:
      "We build clean, mobile-friendly websites for businesses, online stores, portfolios, personal brands, schools, colleges, and custom ideas. Every website is designed to be easy for your customers to read and contact you.",
  },
  {
    id: "app-dev",
    label: "App development",
    answer:
      "We turn business ideas into simple, easy-to-use mobile applications — including business apps, shopping apps, education apps, booking apps, delivery apps, and custom apps.",
  },
  {
    id: "process",
    label: "Project process",
    answer:
      "Our process has 3 simple steps:\n1. You choose Website or App Development.\n2. You share your idea using our form or this chat.\n3. Our team reviews it with you, confirms the plan and cost, and begins building once you approve.",
  },
  {
    id: "cost",
    label: "Estimated project costs",
    answer:
      "Cost depends on what you need:\n• Simple starter website: around ₹10,000 – ₹25,000\n• Business or portfolio website: around ₹15,000 – ₹40,000\n• Online store (E-commerce): around ₹35,000 – ₹85,000\n• Mobile app: typically starts around ₹45,000 – ₹1,50,000+\nThese are general guides — we share an exact quote after understanding your idea.",
  },
  {
    id: "timeline",
    label: "Delivery timelines",
    answer:
      "Typical timelines:\n• Business, portfolio, or personal website: 1–3 weeks\n• E-commerce or school/college website: 3–6 weeks\n• Mobile app: 4–10 weeks depending on features\nWe confirm your exact schedule before starting.",
  },
  {
    id: "support",
    label: "Maintenance and support",
    answer:
      "Yes! We provide support after delivery to help with small updates, guidance, bug fixes, and keeping your website or app running smoothly. We can discuss a simple support plan that suits you.",
  },
];

import Link from "next/link";
import {
  ArrowRight,
  LifeBuoy,
  MessageCircle,
  Palette,
  Smartphone,
} from "lucide-react";
import {
  MobileAppHeroIllustration,
  WebsiteHeroIllustration,
} from "@/components/illustrations/HeroServiceIllustrations";
import { ContactSection } from "@/components/ContactSection";
import { HOW_IT_WORKS_STEPS, WHY_CHOOSE_US } from "@/lib/services";
import { BRAND } from "@/lib/site-config";

function BenefitIcon({ icon }: { icon: string }) {
  switch (icon) {
    case "message":
      return <MessageCircle className="h-6 w-6 text-[#2563EB]" />;
    case "palette":
      return <Palette className="h-6 w-6 text-[#2563EB]" />;
    case "smartphone":
      return <Smartphone className="h-6 w-6 text-[#2563EB]" />;
    default:
      return <LifeBuoy className="h-6 w-6 text-[#2563EB]" />;
  }
}

export default function HomePage() {
  return (
    <>
      {/* HERO — Focused strictly on the TWO main services */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F5F8FC] via-[#F8FAFF] to-white pb-16 pt-12 sm:pb-24 sm:pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="bm-fade-up mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[#14213D] sm:text-5xl sm:leading-[1.12]">
              {BRAND.heroHeading}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#4B5563] sm:mt-5 sm:text-xl">
              {BRAND.heroSubheading}
            </p>
          </div>

          {/* ONLY TWO LARGE PRIMARY SERVICE CARDS */}
          <div className="bm-fade-up-delay mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14 lg:gap-8">
            {/* CARD 1: Website Development */}
            <Link
              href="/websites"
              className="group flex flex-col justify-between rounded-3xl border border-[#DCE6F5] bg-white p-6 shadow-[0_8px_30px_rgba(20,33,61,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#2563EB]/40 hover:shadow-[0_18px_45px_rgba(37,99,235,0.12)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] sm:p-8"
            >
              <div>
                <div className="flex items-center justify-center rounded-2xl bg-[#F5F8FC] p-4 transition-colors group-hover:bg-[#EFF6FF]">
                  <div className="transition-transform duration-300 group-hover:scale-[1.03]">
                    <WebsiteHeroIllustration />
                  </div>
                </div>

                <h2 className="mt-7 text-2xl font-bold tracking-tight text-[#14213D] sm:text-3xl">
                  Website Development
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#4B5563] sm:text-lg">
                  Get a beautiful, professional website for your business, shop,
                  brand, or personal work.
                </p>
              </div>

              <div className="mt-7">
                <span className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#2563EB] px-6 text-base font-semibold text-white shadow-sm transition-colors group-hover:bg-[#1D4ED8] sm:w-auto">
                  Explore Website Services
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>

            {/* CARD 2: Mobile App Development */}
            <Link
              href="/apps"
              className="group flex flex-col justify-between rounded-3xl border border-[#DCE6F5] bg-white p-6 shadow-[0_8px_30px_rgba(20,33,61,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#2563EB]/40 hover:shadow-[0_18px_45px_rgba(37,99,235,0.12)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] sm:p-8"
            >
              <div>
                <div className="flex items-center justify-center rounded-2xl bg-[#F5F8FC] p-4 transition-colors group-hover:bg-[#EFF6FF]">
                  <div className="transition-transform duration-300 group-hover:scale-[1.03]">
                    <MobileAppHeroIllustration />
                  </div>
                </div>

                <h2 className="mt-7 text-2xl font-bold tracking-tight text-[#14213D] sm:text-3xl">
                  Mobile App Development
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#4B5563] sm:text-lg">
                  Turn your business idea into an easy-to-use mobile application.
                </p>
              </div>

              <div className="mt-7">
                <span className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#14213D] px-6 text-base font-semibold text-white shadow-sm transition-colors group-hover:bg-[#2563EB] sm:w-auto">
                  Explore App Services
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS — 3 Simple Steps */}
      <section
        className="border-t border-[#EDF2F8] bg-white py-16 sm:py-24"
        aria-labelledby="how-it-works-heading"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full bg-[#EFF6FF] px-3.5 py-1 text-xs font-semibold text-[#2563EB]">
              How It Works
            </span>
            <h2
              id="how-it-works-heading"
              className="mt-4 text-3xl font-bold tracking-tight text-[#14213D] sm:text-4xl"
            >
              Three Simple Steps
            </h2>
            <p className="mt-3 text-base text-[#5B6676] sm:text-lg">
              No confusing jargon or complicated process — just a clear path from
              idea to launch.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-3xl border border-[#E6ECF5] bg-[#F5F8FC] p-7 transition-colors hover:border-[#BFDBFE] hover:bg-white hover:shadow-sm"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#14213D] text-base font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-5 text-xl font-bold text-[#14213D]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-[#4B5563]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US — 4 Honest Benefits */}
      <section
        className="border-t border-[#EDF2F8] bg-white py-16 sm:py-24"
        aria-labelledby="why-choose-us-heading"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full bg-[#EFF6FF] px-3.5 py-1 text-xs font-semibold text-[#2563EB]">
              Why Choose Us
            </span>
            <h2
              id="why-choose-us-heading"
              className="mt-4 text-3xl font-bold tracking-tight text-[#14213D] sm:text-4xl"
            >
              Built For Everyday Businesses
            </h2>
            <p className="mt-3 text-base text-[#5B6676] sm:text-lg">
              We focus on clear communication, thoughtful design, and dependable
              support.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-3xl border border-[#E6ECF5] bg-white p-6 shadow-[0_4px_20px_rgba(20,33,61,0.03)] transition-all hover:-translate-y-0.5 hover:border-[#BFDBFE] hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF6FF]">
                  <BenefitIcon icon={benefit.icon} />
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#14213D]">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5B6676]">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SIMPLE CONTACT SECTION */}
      <ContactSection />
    </>
  );
}

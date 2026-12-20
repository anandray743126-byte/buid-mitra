import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Users } from "lucide-react";
import { CategoryIllustration } from "@/components/illustrations/CategoryIllustrations";
import { WEBSITE_CATEGORIES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Website Development",
  description:
    "Explore simple, professional website categories — business websites, online stores, portfolios, personal sites, school websites, and custom websites.",
};

export default function WebsitesPage() {
  return (
    <div className="bg-gradient-to-b from-[#F5F8FC] to-white pb-20 pt-10 sm:pb-24 sm:pt-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <div className="mt-6 max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-[#DBEAFE] px-3.5 py-1 text-xs font-semibold text-[#1D4ED8]">
            Website Development
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#14213D] sm:text-5xl">
            Choose The Website You Need
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#4B5563] sm:text-lg">
            Pick the option that sounds closest to your idea. You can always
            share extra details in the next step.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WEBSITE_CATEGORIES.map((category) => (
            <article
              key={category.id}
              className="group flex flex-col justify-between rounded-3xl border border-[#DCE6F5] bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-lg sm:p-6"
            >
              <div>
                <div className="overflow-hidden rounded-2xl">
                  <div className="transition-transform duration-300 group-hover:scale-[1.03]">
                    <CategoryIllustration categoryId={category.id} />
                  </div>
                </div>

                <h2 className="mt-5 text-xl font-bold text-[#14213D]">
                  {category.name}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                  {category.description}
                </p>

                <div className="mt-4 flex items-start gap-2 rounded-xl bg-[#F5F8FC] p-3">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                  <p className="text-xs leading-relaxed text-[#475569]">
                    <span className="font-semibold text-[#14213D]">Best for: </span>
                    {category.suitableFor}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <Link
                  href={`/start?service=website&category=${category.id}`}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#1D4ED8]"
                >
                  {category.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Helpful switch link */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-3xl border border-[#DCE6F5] bg-[#F5F8FC] p-6 text-center sm:flex-row sm:p-8 sm:text-left">
          <div>
            <h2 className="text-lg font-bold text-[#14213D]">
              Looking for a mobile app instead?
            </h2>
            <p className="mt-1 text-sm text-[#5B6676]">
              Explore our simple mobile app development options.
            </p>
          </div>
          <Link
            href="/apps"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#14213D] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
          >
            Explore App Services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

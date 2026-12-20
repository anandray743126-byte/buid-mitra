import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How BuildMitra handles and protects your enquiry information.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>

      <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-[#14213D] sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-3 text-sm text-[#64748B]">Last updated: December 2026</p>

      <div className="mt-8 space-y-6 text-base leading-relaxed text-[#374151]">
        <section>
          <h2 className="text-xl font-bold text-[#14213D]">
            1. Information We Collect
          </h2>
          <p className="mt-2">
            When you submit a project enquiry, use our contact form, or send a
            request through the BuildMitra Assistant, we collect only the details
            you choose to share — such as your name, phone number, email address,
            project type, approximate budget, and project description.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#14213D]">
            2. How We Use Your Information
          </h2>
          <p className="mt-2">
            We use your information strictly to understand your project idea,
            respond to your enquiry, prepare estimates, and communicate with you
            about your website or mobile app project. We do not sell or rent your
            personal information to third parties.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#14213D]">
            3. Data Storage & Protection
          </h2>
          <p className="mt-2">
            Project enquiries are stored securely and are only accessible to
            authorized BuildMitra administrators for follow-up and project
            planning.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#14213D]">
            4. Your Choices
          </h2>
          <p className="mt-2">
            If you would like us to update or delete an enquiry you submitted,
            please reach out through our{" "}
            <Link href="/contact" className="font-semibold text-[#2563EB] hover:underline">
              Contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Simple terms for using the BuildMitra website and enquiry services.",
};

export default function TermsPage() {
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
        Terms &amp; Conditions
      </h1>
      <p className="mt-3 text-sm text-[#64748B]">Last updated: December 2026</p>

      <div className="mt-8 space-y-6 text-base leading-relaxed text-[#374151]">
        <section>
          <h2 className="text-xl font-bold text-[#14213D]">
            1. Submitting an Enquiry
          </h2>
          <p className="mt-2">
            Sending a project request through our form, contact section, or
            automated chat assistant does not create a binding contract or
            payment obligation. It simply allows our team to review your idea and
            discuss a clear plan with you.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#14213D]">
            2. Estimates &amp; Timelines
          </h2>
          <p className="mt-2">
            Any price ranges or delivery timelines shared by the automated
            BuildMitra Assistant are general estimates only. Final scope, pricing,
            and delivery schedules are confirmed in writing after our team
            discusses your exact requirements with you.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#14213D]">
            3. Automated Assistant Notice
          </h2>
          <p className="mt-2">
            The BuildMitra Assistant is an automated guide designed to help you
            quickly choose a service and submit your requirements. You can choose
            to contact a human team member at any time.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#14213D]">
            4. Contact Us
          </h2>
          <p className="mt-2">
            If you have any questions about these terms, please visit our{" "}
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

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProjectEnquiryForm } from "@/components/ProjectEnquiryForm";

export const metadata: Metadata = {
  title: "Start Your Project",
  description:
    "Tell BuildMitra about your website or mobile app idea in a few simple steps.",
};

interface StartPageProps {
  searchParams: Promise<{
    service?: string;
    category?: string;
  }>;
}

export default async function StartProjectPage({ searchParams }: StartPageProps) {
  const params = await searchParams;

  return (
    <div className="bg-gradient-to-b from-[#F5F8FC] to-white pb-20 pt-10 sm:pb-24 sm:pt-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href={params.service === "app" ? "/apps" : params.service === "website" ? "/websites" : "/"}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Link>

        <div className="mx-auto mt-5 max-w-2xl text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#14213D] sm:text-4xl">
            Tell Us About Your Project
          </h1>
          <p className="mt-3 text-base text-[#5B6676] sm:text-lg">
            Answer a few quick questions — it takes less than 2 minutes.
          </p>
        </div>

        <div className="mt-8 sm:mt-10">
          <ProjectEnquiryForm
            initialService={params.service}
            initialCategory={params.category}
          />
        </div>
      </div>
    </div>
  );
}

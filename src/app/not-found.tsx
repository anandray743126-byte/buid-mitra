import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 py-16 text-center">
      <p className="text-sm font-semibold text-[#2563EB]">Page not found</p>
      <h1 className="mt-2 text-3xl font-extrabold text-[#14213D]">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-3 text-base text-[#5B6676]">
        Let&apos;s take you back to the BuildMitra homepage where you can choose
        a website or mobile app service.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#2563EB] px-6 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>
    </div>
  );
}

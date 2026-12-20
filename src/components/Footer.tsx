import Link from "next/link";
import { BRAND } from "@/lib/site-config";
import { BrandLogo } from "./BrandLogo";

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/websites", label: "Website Development" },
  { href: "/apps", label: "App Development" },
  { href: "/contact", label: "Contact Us" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
];

export function Footer() {
  return (
    <footer className="border-t border-[#E6ECF5] bg-[#14213D] text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-xs">
            <BrandLogo tone="light" />
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {BRAND.tagline}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-3"
          >
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-200 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-sm text-slate-300 sm:flex-row sm:items-center">
          <p>© {BRAND.name}. All Rights Reserved.</p>
          <p className="text-xs text-slate-400">
            Simple websites & mobile apps built with care.
          </p>
        </div>
      </div>
    </footer>
  );
}

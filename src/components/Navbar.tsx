"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { BrandLogo } from "./BrandLogo";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/websites", label: "Website Development" },
  { href: "/apps", label: "App Development" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6ECF5] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          onClick={() => setMobileOpen(false)}
        >
          <BrandLogo />
        </Link>

        {/* Simple desktop menu */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#EFF6FF] text-[#2563EB]"
                    : "text-[#374151] hover:bg-[#F5F8FC] hover:text-[#14213D]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/start"
            className="ml-3 inline-flex items-center justify-center rounded-full bg-[#14213D] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#2563EB]"
          >
            Start Project
          </Link>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] text-[#14213D] transition-colors hover:bg-[#F5F8FC] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <nav
          className="border-t border-[#E6ECF5] bg-white px-4 pb-5 pt-3 shadow-lg md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[48px] items-center rounded-xl px-4 text-base font-medium transition-colors ${
                    active
                      ? "bg-[#EFF6FF] text-[#2563EB]"
                      : "text-[#1F2937] hover:bg-[#F5F8FC]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/start"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex min-h-[50px] items-center justify-center rounded-xl bg-[#2563EB] px-5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#1D4ED8]"
            >
              Start Your Project
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

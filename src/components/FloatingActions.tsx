"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Bot, MessageCircle, X } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/site-config";
import { ChatAssistant } from "./ChatAssistant";

export function FloatingActions() {
  const pathname = usePathname();
  const [chatOpen, setChatOpen] = useState(false);

  // Hide customer floating widgets inside the protected admin dashboard
  if (pathname.startsWith("/admin")) {
    return null;
  }

  const whatsappUrl = getWhatsAppUrl(
    "Hi BuildMitra! I would like to discuss a website or mobile app project."
  );

  return (
    <>
      <ChatAssistant open={chatOpen} onClose={() => setChatOpen(false)} />

      {/* Bottom-right floating stack */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-5 sm:right-5">
        {/* WhatsApp button */}
        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact BuildMitra on WhatsApp"
            title="Chat on WhatsApp"
            className="flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
          >
            <MessageCircle className="h-6 w-6" />
          </a>
        ) : (
          <a
            href="/contact"
            aria-label="WhatsApp contact (configure number in environment variables)"
            title="Contact Us (WhatsApp number not configured yet)"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-emerald-200 bg-white text-emerald-600 shadow-md transition-transform hover:scale-105 hover:bg-emerald-50"
          >
            <MessageCircle className="h-5 w-5" />
          </a>
        )}

        {/* BuildMitra Assistant button */}
        <button
          type="button"
          onClick={() => setChatOpen((prev) => !prev)}
          aria-expanded={chatOpen}
          aria-label={chatOpen ? "Close BuildMitra Assistant" : "Open BuildMitra Assistant"}
          className="inline-flex h-14 items-center gap-2.5 rounded-full bg-[#14213D] px-5 text-sm font-semibold text-white shadow-xl transition-all hover:-translate-y-0.5 hover:bg-[#2563EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
        >
          {chatOpen ? (
            <>
              <X className="h-5 w-5" />
              <span className="hidden sm:inline">Close</span>
            </>
          ) : (
            <>
              <Bot className="h-5 w-5 text-[#93C5FD]" />
              <span>Chat With Us</span>
            </>
          )}
        </button>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with BuildMitra to discuss your website or mobile app idea.",
};

export default function ContactPage() {
  return (
    <div className="min-h-[75vh] bg-[#F5F8FC] pt-4">
      <ContactSection />
    </div>
  );
}

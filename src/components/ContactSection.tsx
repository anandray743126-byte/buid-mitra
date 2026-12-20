"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  AlertCircle,
  Mail,
  MessageCircle,
  Send,
  Loader2,
} from "lucide-react";
import {
  getContactEmail,
  getMailtoUrl,
  getWhatsAppUrl,
} from "@/lib/site-config";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const whatsappUrl = getWhatsAppUrl(
    "Hi BuildMitra! I would like to ask about starting a website or mobile app."
  );
  const contactEmail = getContactEmail();
  const mailtoUrl = getMailtoUrl("New Project Enquiry — BuildMitra");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (!email.trim() && !phone.trim()) {
      setError("Please enter your phone number or email address so we can contact you.");
      return;
    }
    if (message.trim().length < 5) {
      setError("Please write a short message about your project.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "contact",
          serviceType: "general",
          category: "General Enquiry",
          projectName: "",
          description: message.trim(),
          budget: "",
          timeline: "",
          customerName: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        referenceCode?: string;
      };

      if (!res.ok || !data.referenceCode) {
        setError(
          data.error ??
            "We could not send your enquiry right now. Please try again in a moment."
        );
        return;
      }

      setSubmittedRef(data.referenceCode);
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      setError(
        "Unable to connect right now. Please check your internet connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="bg-[#F5F8FC] py-16 sm:py-24"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left column */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center rounded-full bg-[#DBEAFE] px-3.5 py-1 text-xs font-semibold text-[#1D4ED8]">
              Contact Us
            </span>
            <h2
              id="contact-heading"
              className="mt-4 text-3xl font-bold tracking-tight text-[#14213D] sm:text-4xl"
            >
              Ready To Start Your Project?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B5563] sm:text-lg">
              Tell us what you have in mind. We will help you take the next step.
            </p>

            <div className="mt-8 space-y-3.5">
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[60px] items-center gap-4 rounded-2xl border border-[#D8E5F6] bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#25D366]/60 hover:shadow-md"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-[#14213D]">
                      Chat on WhatsApp
                    </span>
                    <span className="block text-xs text-[#5B6676]">
                      Quick direct conversation with our team
                    </span>
                  </span>
                </a>
              ) : (
                <div className="flex items-start gap-4 rounded-2xl border border-dashed border-[#CBD5E1] bg-white/80 p-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#14213D]">
                      WhatsApp Direct Chat
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#5B6676]">
                      Direct WhatsApp chat will appear here once the business
                      number is configured. Please use the enquiry form or our
                      BuildMitra Assistant for now.
                    </p>
                  </div>
                </div>
              )}

              {mailtoUrl && contactEmail ? (
                <a
                  href={mailtoUrl}
                  className="flex min-h-[60px] items-center gap-4 rounded-2xl border border-[#D8E5F6] bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:shadow-md"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-[#14213D]">
                      Email Us
                    </span>
                    <span className="block truncate text-xs text-[#5B6676]">
                      {contactEmail}
                    </span>
                  </span>
                </a>
              ) : (
                <div className="flex items-start gap-4 rounded-2xl border border-dashed border-[#CBD5E1] bg-white/80 p-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#14213D]">
                      Email Support
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#5B6676]">
                      Send your message through this form and our team will get
                      back to you directly.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right column — simple form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
              {submittedRef ? (
                <div className="py-6 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-4 text-2xl font-bold text-[#14213D]">
                    Enquiry Saved Successfully!
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-base text-[#4B5563]">
                    Thank you for reaching out. Our team has received your
                    message and will contact you shortly.
                  </p>
                  <p className="mt-4 inline-flex items-center rounded-full bg-[#F5F8FC] px-4 py-1.5 text-sm font-semibold text-[#14213D]">
                    Reference ID: {submittedRef}
                  </p>
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-[#CBD5E1] px-6 text-sm font-semibold text-[#14213D] transition-colors hover:bg-[#F5F8FC]"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-sm font-semibold text-[#14213D]"
                    >
                      Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      autoComplete="name"
                      required
                      className="min-h-[48px] w-full rounded-xl border border-[#CBD5E1] bg-white px-4 text-base text-[#1F2937] placeholder:text-slate-400 transition-colors focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-sm font-semibold text-[#14213D]"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        autoComplete="email"
                        className="min-h-[48px] w-full rounded-xl border border-[#CBD5E1] bg-white px-4 text-base text-[#1F2937] placeholder:text-slate-400 transition-colors focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="mb-1.5 block text-sm font-semibold text-[#14213D]"
                      >
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Your phone or WhatsApp number"
                        autoComplete="tel"
                        className="min-h-[48px] w-full rounded-xl border border-[#CBD5E1] bg-white px-4 text-base text-[#1F2937] placeholder:text-slate-400 transition-colors focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-sm font-semibold text-[#14213D]"
                    >
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us briefly about the website or mobile app you need..."
                      required
                      className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-base text-[#1F2937] placeholder:text-slate-400 transition-colors focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                    />
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 text-base font-semibold text-white shadow-sm transition-all hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Sending Enquiry...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Enquiry
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs text-[#64748B]">
                    Please share at least a phone number or email address so we
                    can reply.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

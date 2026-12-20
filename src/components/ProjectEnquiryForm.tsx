"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Globe,
  Loader2,
  Pencil,
  Smartphone,
} from "lucide-react";
import {
  APP_CATEGORIES,
  BUDGET_OPTIONS,
  findCategoryById,
  TIMELINE_OPTIONS,
  WEBSITE_CATEGORIES,
} from "@/lib/services";

interface ProjectEnquiryFormProps {
  initialService?: string;
  initialCategory?: string;
}

const TOTAL_STEPS = 6;

const STEP_LABELS = [
  "What to build",
  "Project name",
  "Your idea",
  "Budget",
  "Contact info",
  "Review & send",
];

export function ProjectEnquiryForm({
  initialService,
  initialCategory,
}: ProjectEnquiryFormProps) {
  const matchedCat = findCategoryById(initialCategory);
  const resolvedService: "website" | "app" =
    matchedCat?.serviceType ??
    (initialService === "app" ? "app" : "website");

  const [step, setStep] = useState<number>(matchedCat ? 2 : 1);
  const [serviceType, setServiceType] = useState<"website" | "app">(resolvedService);
  const [category, setCategory] = useState<string>(
    matchedCat?.name ??
      (resolvedService === "app" ? APP_CATEGORIES[0].name : WEBSITE_CATEGORIES[0].name)
  );
  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState<string>("");
  const [timeline, setTimeline] = useState<string>("");
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const categories =
    serviceType === "website" ? WEBSITE_CATEGORIES : APP_CATEGORIES;

  function handleSelectService(next: "website" | "app") {
    setServiceType(next);
    const list = next === "website" ? WEBSITE_CATEGORIES : APP_CATEGORIES;
    if (!list.some((c) => c.name === category)) {
      setCategory(list[0].name);
    }
    setError(null);
  }

  function validateStep(current: number): string | null {
    if (current === 1) {
      if (!category) return "Please choose the type of website or app you need.";
    }
    if (current === 2) {
      if (projectName.trim().length > 150) {
        return "Project name is a bit too long. Please shorten it slightly.";
      }
    }
    if (current === 3) {
      if (description.trim().length < 5) {
        return "Please write a short sentence explaining what you need.";
      }
    }
    if (current === 4) {
      if (!budget) return "Please pick an approximate budget (or choose \"Not sure yet\").";
    }
    if (current === 5) {
      if (customerName.trim().length < 2) {
        return "Please enter your name so our team knows who to contact.";
      }
      const hasPhone = phone.trim().replace(/\D/g, "").length >= 7;
      const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
      if (!phone.trim() && !email.trim()) {
        return "Please enter your phone number or email address.";
      }
      if (phone.trim() && !hasPhone) {
        return "Please enter a valid phone number (at least 7 digits).";
      }
      if (email.trim() && !hasEmail) {
        return "Please enter a valid email address (for example: name@example.com).";
      }
    }
    return null;
  }

  function handleNext() {
    const validationError = validateStep(step);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    setStep((s) => Math.min(TOTAL_STEPS, s + 1));
  }

  function handleBack() {
    setError(null);
    setStep((s) => Math.max(1, s - 1));
  }

  async function handleSubmit() {
    // Re-validate required steps before sending
    for (const checkStep of [1, 3, 4, 5]) {
      const msg = validateStep(checkStep);
      if (msg) {
        setStep(checkStep);
        setError(msg);
        return;
      }
    }

    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "form",
          serviceType,
          category,
          projectName: projectName.trim(),
          description: description.trim(),
          budget,
          timeline,
          customerName: customerName.trim(),
          phone: phone.trim(),
          email: email.trim(),
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        referenceCode?: string;
      };

      if (!res.ok || !data.referenceCode) {
        setError(
          data.error ??
            "We could not save your project request right now. Please try again in a moment."
        );
        return;
      }

      setSubmittedRef(data.referenceCode);
    } catch {
      setError(
        "Unable to reach the server. Please check your internet connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedRef) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-[#E2E8F0] bg-white p-8 text-center shadow-sm sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h2 className="mt-5 text-2xl font-bold text-[#14213D] sm:text-3xl">
          Project Request Received!
        </h2>
        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-[#4B5563]">
          Thank you, <span className="font-semibold text-[#14213D]">{customerName}</span>.
          We have saved your request for a{" "}
          <span className="font-semibold text-[#14213D]">{category}</span>. Our team
          will review your idea and contact you soon.
        </p>

        <div className="mt-6 inline-flex flex-col items-center gap-1 rounded-2xl border border-[#DCE6F5] bg-[#F5F8FC] px-6 py-4">
          <span className="text-xs font-medium uppercase tracking-wider text-[#64748B]">
            Your Reference ID
          </span>
          <span className="text-xl font-bold tracking-wide text-[#14213D]">
            {submittedRef}
          </span>
        </div>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#14213D] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
          >
            Back to Home
          </Link>
          <button
            type="button"
            onClick={() => {
              setSubmittedRef(null);
              setStep(1);
              setProjectName("");
              setDescription("");
              setBudget("");
              setTimeline("");
              setCustomerName("");
              setPhone("");
              setEmail("");
              setError(null);
            }}
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#CBD5E1] px-6 text-sm font-semibold text-[#14213D] transition-colors hover:bg-[#F5F8FC]"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  const progressPct = Math.round((step / TOTAL_STEPS) * 100);

  return (
    <div className="mx-auto max-w-2xl rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-10">
      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-[#2563EB]">
            Step {step} of {TOTAL_STEPS}
          </span>
          <span className="text-[#5B6676]">{STEP_LABELS[step - 1]}</span>
        </div>
        <div
          className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[#E6ECF5]"
          role="progressbar"
          aria-valuenow={step}
          aria-valuemin={1}
          aria-valuemax={TOTAL_STEPS}
        >
          <div
            className="h-full rounded-full bg-[#2563EB] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Step 1 */}
      {step === 1 && (
        <div className="bm-fade-up">
          <h2 className="text-2xl font-bold text-[#14213D]">
            What would you like to build?
          </h2>
          <p className="mt-2 text-base text-[#5B6676]">
            First choose whether you need a website or a mobile app, then pick a
            category.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => handleSelectService("website")}
              className={`flex min-h-[68px] items-center gap-3.5 rounded-2xl border-2 p-4 text-left transition-all ${
                serviceType === "website"
                  ? "border-[#2563EB] bg-[#EFF6FF]"
                  : "border-[#E2E8F0] bg-white hover:border-[#BFDBFE]"
              }`}
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                  serviceType === "website"
                    ? "bg-[#2563EB] text-white"
                    : "bg-[#F5F8FC] text-[#14213D]"
                }`}
              >
                <Globe className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-semibold text-[#14213D]">Website</span>
                <span className="block text-xs text-[#5B6676]">
                  Works on phone & computer
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectService("app")}
              className={`flex min-h-[68px] items-center gap-3.5 rounded-2xl border-2 p-4 text-left transition-all ${
                serviceType === "app"
                  ? "border-[#2563EB] bg-[#EFF6FF]"
                  : "border-[#E2E8F0] bg-white hover:border-[#BFDBFE]"
              }`}
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                  serviceType === "app"
                    ? "bg-[#2563EB] text-white"
                    : "bg-[#F5F8FC] text-[#14213D]"
                }`}
              >
                <Smartphone className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-semibold text-[#14213D]">
                  Mobile App
                </span>
                <span className="block text-xs text-[#5B6676]">
                  Easy-to-use phone application
                </span>
              </span>
            </button>
          </div>

          <p className="mt-6 text-sm font-semibold text-[#14213D]">
            Choose a category:
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {categories.map((cat) => {
              const selected = category === cat.name;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setCategory(cat.name);
                    setError(null);
                  }}
                  className={`flex min-h-[48px] items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition-all ${
                    selected
                      ? "border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]"
                      : "border-[#E2E8F0] bg-white text-[#1F2937] hover:border-[#93C5FD]"
                  }`}
                >
                  <span>{cat.name}</span>
                  {selected && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2563EB]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <div className="bm-fade-up">
          <h2 className="text-2xl font-bold text-[#14213D]">
            What is your business or project name?
          </h2>
          <p className="mt-2 text-base text-[#5B6676]">
            If you haven&apos;t chosen a name yet, you can leave this blank and
            continue.
          </p>

          <div className="mt-6">
            <label
              htmlFor="project-name-input"
              className="mb-1.5 block text-sm font-semibold text-[#14213D]"
            >
              Business / Project Name{" "}
              <span className="font-normal text-[#64748B]">(Optional)</span>
            </label>
            <input
              id="project-name-input"
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="e.g., Sunrise Bakery, Sharma Dental Clinic"
              className="min-h-[52px] w-full rounded-xl border border-[#CBD5E1] bg-white px-4 text-base text-[#1F2937] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
            />
          </div>
        </div>
      )}

      {/* Step 3 */}
      {step === 3 && (
        <div className="bm-fade-up">
          <h2 className="text-2xl font-bold text-[#14213D]">
            Briefly describe what you need.
          </h2>
          <p className="mt-2 text-base text-[#5B6676]">
            No technical terms needed — just explain in simple words what you
            would like your {serviceType === "website" ? "website" : "mobile app"}{" "}
            to do.
          </p>

          <div className="mt-6">
            <label
              htmlFor="project-description-input"
              className="mb-1.5 block text-sm font-semibold text-[#14213D]"
            >
              Tell us about your idea <span className="text-red-500">*</span>
            </label>
            <textarea
              id="project-description-input"
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="For example: I run a local clothing shop and want customers to see our collections, prices, and send orders on WhatsApp..."
              className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-base text-[#1F2937] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
            />
          </div>
        </div>
      )}

      {/* Step 4 */}
      {step === 4 && (
        <div className="bm-fade-up">
          <h2 className="text-2xl font-bold text-[#14213D]">
            What is your approximate budget?
          </h2>
          <p className="mt-2 text-base text-[#5B6676]">
            This helps us suggest the right solution. Not sure? Just choose
            &ldquo;Not sure yet&rdquo;.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {BUDGET_OPTIONS.map((option) => {
              const selected = budget === option.label;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => {
                    setBudget(option.label);
                    setError(null);
                  }}
                  className={`flex min-h-[64px] flex-col items-start justify-center rounded-xl border-2 px-4 py-3 text-left transition-all ${
                    selected
                      ? "border-[#2563EB] bg-[#EFF6FF]"
                      : "border-[#E2E8F0] bg-white hover:border-[#BFDBFE]"
                  }`}
                >
                  <span className="text-base font-semibold text-[#14213D]">
                    {option.label}
                  </span>
                  <span className="mt-0.5 text-xs text-[#5B6676]">
                    {option.note}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6">
            <label
              htmlFor="project-timeline-select"
              className="mb-1.5 block text-sm font-semibold text-[#14213D]"
            >
              Preferred Timeline{" "}
              <span className="font-normal text-[#64748B]">(Optional)</span>
            </label>
            <select
              id="project-timeline-select"
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              className="min-h-[48px] w-full rounded-xl border border-[#CBD5E1] bg-white px-4 text-base text-[#1F2937] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
            >
              <option value="">Choose an option</option>
              {TIMELINE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Step 5 */}
      {step === 5 && (
        <div className="bm-fade-up">
          <h2 className="text-2xl font-bold text-[#14213D]">
            Your name and contact information
          </h2>
          <p className="mt-2 text-base text-[#5B6676]">
            Please share a phone number or email address so our team can reach
            you.
          </p>

          <div className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="customer-name-input"
                className="mb-1.5 block text-sm font-semibold text-[#14213D]"
              >
                Your Full Name <span className="text-red-500">*</span>
              </label>
              <input
                id="customer-name-input"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Enter your name"
                autoComplete="name"
                className="min-h-[50px] w-full rounded-xl border border-[#CBD5E1] bg-white px-4 text-base text-[#1F2937] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
              />
            </div>

            <div>
              <label
                htmlFor="customer-phone-input"
                className="mb-1.5 block text-sm font-semibold text-[#14213D]"
              >
                Phone / WhatsApp Number
              </label>
              <input
                id="customer-phone-input"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g., +91 98765 43210"
                autoComplete="tel"
                className="min-h-[50px] w-full rounded-xl border border-[#CBD5E1] bg-white px-4 text-base text-[#1F2937] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
              />
            </div>

            <div>
              <label
                htmlFor="customer-email-input"
                className="mb-1.5 block text-sm font-semibold text-[#14213D]"
              >
                Email Address
              </label>
              <input
                id="customer-email-input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g., you@example.com"
                autoComplete="email"
                className="min-h-[50px] w-full rounded-xl border border-[#CBD5E1] bg-white px-4 text-base text-[#1F2937] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
              />
            </div>
          </div>
        </div>
      )}

      {/* Step 6: Review & Submit */}
      {step === 6 && (
        <div className="bm-fade-up">
          <h2 className="text-2xl font-bold text-[#14213D]">
            Submit Project Request
          </h2>
          <p className="mt-2 text-base text-[#5B6676]">
            Please review your answers. You can click Edit on any item to make a
            change.
          </p>

          <dl className="mt-6 divide-y divide-[#E6ECF5] rounded-2xl border border-[#E2E8F0] bg-[#F5F8FC]">
            {[
              {
                label: "Service & Category",
                value: `${
                  serviceType === "website"
                    ? "Website Development"
                    : "Mobile App Development"
                } — ${category}`,
                editStep: 1,
              },
              {
                label: "Business / Project Name",
                value: projectName.trim() || "Not decided yet",
                editStep: 2,
              },
              {
                label: "What you need",
                value: description.trim(),
                editStep: 3,
              },
              {
                label: "Approximate Budget",
                value: timeline ? `${budget} • ${timeline}` : budget,
                editStep: 4,
              },
              {
                label: "Your Contact Details",
                value: [customerName.trim(), phone.trim(), email.trim()]
                  .filter(Boolean)
                  .join(" • "),
                editStep: 5,
              },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-start justify-between gap-4 px-5 py-4"
              >
                <div className="min-w-0">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                    {row.label}
                  </dt>
                  <dd className="mt-1 break-words text-sm font-medium text-[#14213D] sm:text-base">
                    {row.value}
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setError(null);
                    setStep(row.editStep);
                  }}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#2563EB] transition-colors hover:bg-white"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </button>
              </div>
            ))}
          </dl>
        </div>
      )}

      {/* Friendly validation/error alert */}
      {error && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="mt-8 flex items-center justify-between gap-3 border-t border-[#E6ECF5] pt-6">
        {step > 1 ? (
          <button
            type="button"
            onClick={handleBack}
            disabled={submitting}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] px-5 text-sm font-semibold text-[#14213D] transition-colors hover:bg-[#F5F8FC] disabled:opacity-60"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
        ) : (
          <span />
        )}

        {step < TOTAL_STEPS ? (
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1D4ED8]"
          >
            Continue
            <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={submitting}
            className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#14213D] px-7 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#2563EB] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                Submit Project Request
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

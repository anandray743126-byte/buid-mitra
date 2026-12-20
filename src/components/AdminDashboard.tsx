"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  ClipboardList,
  Clock,
  Globe,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MessageSquare,
  Phone,
  RefreshCw,
  Search,
  ShieldAlert,
  Smartphone,
  Trash2,
  X,
} from "lucide-react";
import { STATUS_META } from "@/lib/services";
import type { EnquiryRecord, EnquiryStatus } from "@/lib/types";
import { BrandLogo } from "./BrandLogo";

const ALL_STATUSES: EnquiryStatus[] = [
  "new",
  "contacted",
  "in_progress",
  "completed",
];

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function AdminDashboard() {
  const [loadingSession, setLoadingSession] = useState(true);
  const [configured, setConfigured] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);

  // Login form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginBusy, setLoginBusy] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Enquiries state
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [storageMode, setStorageMode] = useState<"supabase" | "local" | null>(null);
  const [loadingList, setLoadingList] = useState(false);
  const [listError, setListError] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<EnquiryStatus | "all">("all");
  const [search, setSearch] = useState("");

  // Selected enquiry detail state
  const [selected, setSelected] = useState<EnquiryRecord | null>(null);
  const [notesDraft, setNotesDraft] = useState("");
  const [savingId, setSavingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 3000);
  }

  const fetchEnquiries = useCallback(async () => {
    setLoadingList(true);
    setListError(null);
    try {
      const res = await fetch("/api/admin/enquiries", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = (await res.json().catch(() => ({}))) as {
        enquiries?: EnquiryRecord[];
        storage?: "supabase" | "local";
        error?: string;
      };
      if (!res.ok) {
        setListError(data.error ?? "Could not load enquiries.");
        return;
      }
      setEnquiries(data.enquiries ?? []);
      setStorageMode(data.storage ?? null);
    } catch {
      setListError("Network error while loading enquiries.");
    } finally {
      setLoadingList(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function checkSession() {
      try {
        const res = await fetch("/api/admin/session", { cache: "no-store" });
        const data = (await res.json().catch(() => ({}))) as {
          configured?: boolean;
          authenticated?: boolean;
          email?: string | null;
        };
        if (!active) return;
        setConfigured(Boolean(data.configured));
        setAuthenticated(Boolean(data.authenticated));
        setAdminEmail(data.email ?? null);
        if (data.authenticated) {
          void fetchEnquiries();
        }
      } catch {
        if (!active) return;
        setListError("Could not verify session status.");
      } finally {
        if (active) setLoadingSession(false);
      }
    }
    void checkSession();
    return () => {
      active = false;
    };
  }, [fetchEnquiries]);

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoginError(null);
    setLoginBusy(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        authenticated?: boolean;
        error?: string;
      };
      if (!res.ok || !data.authenticated) {
        setLoginError(data.error ?? "Login failed. Please check your details.");
        return;
      }
      setAuthenticated(true);
      setAdminEmail(email.trim().toLowerCase());
      setPassword("");
      await fetchEnquiries();
    } catch {
      setLoginError("Could not reach the server. Please try again.");
    } finally {
      setLoginBusy(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setAdminEmail(null);
    setEnquiries([]);
    setSelected(null);
  }

  async function handleUpdateEnquiry(
    id: string,
    updates: { status?: EnquiryStatus; adminNotes?: string }
  ) {
    setSavingId(id);
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      const data = (await res.json().catch(() => ({}))) as {
        enquiry?: EnquiryRecord;
        error?: string;
      };
      if (!res.ok || !data.enquiry) {
        showToast(data.error ?? "Failed to update enquiry.");
        return;
      }
      const updated = data.enquiry;
      setEnquiries((prev) => prev.map((r) => (r.id === id ? updated : r)));
      if (selected?.id === id) {
        setSelected(updated);
      }
      showToast("Enquiry updated.");
    } catch {
      showToast("Could not update enquiry right now.");
    } finally {
      setSavingId(null);
    }
  }

  async function handleDelete(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this enquiry?"
    );
    if (!confirmed) return;

    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, { method: "DELETE" });
      if (!res.ok) {
        showToast("Could not delete enquiry.");
        return;
      }
      setEnquiries((prev) => prev.filter((r) => r.id !== id));
      if (selected?.id === id) setSelected(null);
      showToast("Enquiry deleted.");
    } catch {
      showToast("Network error while deleting enquiry.");
    } finally {
      setDeletingId(null);
    }
  }

  const filtered = enquiries.filter((item) => {
    const statusOk = filterStatus === "all" || item.status === filterStatus;
    const q = search.trim().toLowerCase();
    const queryOk =
      !q ||
      item.customerName.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.projectName.toLowerCase().includes(q) ||
      item.referenceCode.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q) ||
      item.phone.toLowerCase().includes(q);
    return statusOk && queryOk;
  });

  const counts = {
    all: enquiries.length,
    new: enquiries.filter((e) => e.status === "new").length,
    contacted: enquiries.filter((e) => e.status === "contacted").length,
    in_progress: enquiries.filter((e) => e.status === "in_progress").length,
    completed: enquiries.filter((e) => e.status === "completed").length,
  };

  if (loadingSession) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="inline-flex items-center gap-3 text-sm font-medium text-[#5B6676]">
          <Loader2 className="h-5 w-5 animate-spin text-[#2563EB]" />
          Checking admin session...
        </div>
      </div>
    );
  }

  if (!configured) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16">
        <div className="rounded-3xl border border-amber-200 bg-amber-50 p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-[#14213D]">
            Admin Setup Required
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
            For security, admin access has no default password. Please set these
            environment variables in <code className="rounded bg-white px-1.5 py-0.5">.env.local</code>{" "}
            or your Vercel project settings:
          </p>
          <ul className="mt-4 space-y-1.5 rounded-2xl bg-white p-4 text-left font-mono text-xs text-[#14213D]">
            <li>ADMIN_EMAIL</li>
            <li>ADMIN_PASSWORD</li>
            <li>ADMIN_SESSION_SECRET (16+ chars)</li>
          </ul>
          <Link
            href="/"
            className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#14213D] px-5 text-sm font-semibold text-white hover:bg-[#2563EB]"
          >
            Return to Website
          </Link>
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center bg-[#F5F8FC] px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-[#E2E8F0] bg-white p-8 shadow-sm">
          <div className="flex flex-col items-center text-center">
            <BrandLogo />
            <div className="mt-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#2563EB]">
              <Lock className="h-5 w-5" />
            </div>
            <h1 className="mt-3 text-2xl font-bold text-[#14213D]">
              Admin Sign In
            </h1>
            <p className="mt-1 text-sm text-[#5B6676]">
              Sign in to view and manage incoming project enquiries.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-sm font-semibold text-[#14213D]"
              >
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="username"
                className="min-h-[48px] w-full rounded-xl border border-[#CBD5E1] px-4 text-sm text-[#1F2937] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-sm font-semibold text-[#14213D]"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                className="min-h-[48px] w-full rounded-xl border border-[#CBD5E1] px-4 text-sm text-[#1F2937] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
              />
            </div>

            {loginError && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loginBusy}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#14213D] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB] disabled:opacity-60"
            >
              {loginBusy ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[85vh] bg-[#F5F8FC] pb-16">
      {/* Admin Top Bar */}
      <div className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <h1 className="text-xl font-bold text-[#14213D] sm:text-2xl">
              Project Enquiries
            </h1>
            <p className="mt-0.5 text-xs text-[#5B6676]">
              Signed in as {adminEmail}
              {storageMode && (
                <>
                  {" "}
                  • Storage:{" "}
                  <span className="font-semibold">
                    {storageMode === "supabase" ? "Supabase" : "Local Dev File"}
                  </span>
                </>
              )}
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void fetchEnquiries()}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-sm font-medium text-[#14213D] hover:bg-[#F5F8FC]"
            >
              <RefreshCw className={`h-4 w-4 ${loadingList ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#14213D] px-4 text-sm font-medium text-white hover:bg-[#2563EB]"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
        {/* Status summary cards */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {[
            { key: "all" as const, label: "All Enquiries", count: counts.all },
            { key: "new" as const, label: "New", count: counts.new },
            { key: "contacted" as const, label: "Contacted", count: counts.contacted },
            { key: "in_progress" as const, label: "In Progress", count: counts.in_progress },
            { key: "completed" as const, label: "Completed", count: counts.completed },
          ].map((stat) => {
            const active = filterStatus === stat.key;
            return (
              <button
                key={stat.key}
                type="button"
                onClick={() => setFilterStatus(stat.key)}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  active
                    ? "border-[#2563EB] bg-[#EFF6FF] shadow-xs"
                    : "border-[#E2E8F0] bg-white hover:border-[#BFDBFE]"
                }`}
              >
                <p className="text-xs font-medium text-[#5B6676]">{stat.label}</p>
                <p className="mt-1 text-2xl font-bold text-[#14213D]">{stat.count}</p>
              </button>
            );
          })}
        </div>

        {/* Search */}
        <div className="relative mt-5">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, category, project, phone, email, or reference ID..."
            className="min-h-[46px] w-full rounded-xl border border-[#CBD5E1] bg-white pl-10 pr-4 text-sm text-[#1F2937] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
          />
        </div>

        {listError && (
          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{listError}</span>
          </div>
        )}

        {/* List */}
        {loadingList && enquiries.length === 0 ? (
          <div className="mt-10 flex items-center justify-center py-12 text-sm text-[#5B6676]">
            <Loader2 className="mr-2 h-5 w-5 animate-spin text-[#2563EB]" />
            Loading enquiries...
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-6 rounded-3xl border border-dashed border-[#CBD5E1] bg-white px-6 py-14 text-center">
            <ClipboardList className="mx-auto h-10 w-10 text-slate-300" />
            <h2 className="mt-3 text-lg font-semibold text-[#14213D]">
              No enquiries found
            </h2>
            <p className="mt-1 text-sm text-[#5B6676]">
              {enquiries.length === 0
                ? "New customer project requests submitted via the form, chatbot, or contact page will appear here."
                : "Try clearing your search or status filter."}
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-3">
            {filtered.map((item) => {
              const meta = STATUS_META[item.status];
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs transition-all hover:border-[#BFDBFE]"
                >
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-[#F5F8FC] px-2 py-0.5 font-mono text-xs font-semibold text-[#14213D]">
                          {item.referenceCode}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${meta.badgeClass}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`} />
                          {meta.label}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F8FC] px-2.5 py-0.5 text-xs font-medium text-[#475569]">
                          {item.serviceType === "website" ? (
                            <Globe className="h-3 w-3 text-[#2563EB]" />
                          ) : item.serviceType === "app" ? (
                            <Smartphone className="h-3 w-3 text-[#2563EB]" />
                          ) : (
                            <MessageSquare className="h-3 w-3 text-[#2563EB]" />
                          )}
                          {item.category}
                        </span>
                        <span className="text-xs capitalize text-[#64748B]">
                          via {item.source}
                        </span>
                      </div>

                      <h3 className="mt-2.5 text-lg font-bold text-[#14213D]">
                        {item.customerName}
                        {item.projectName ? (
                          <span className="font-normal text-[#5B6676]">
                            {" "}
                            — {item.projectName}
                          </span>
                        ) : null}
                      </h3>

                      <p className="mt-1.5 line-clamp-2 text-sm text-[#4B5563]">
                        {item.description}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-[#5B6676]">
                        {item.phone && (
                          <span className="inline-flex items-center gap-1.5">
                            <Phone className="h-3.5 w-3.5 text-[#2563EB]" />
                            {item.phone}
                          </span>
                        )}
                        {item.email && (
                          <span className="inline-flex items-center gap-1.5">
                            <Mail className="h-3.5 w-3.5 text-[#2563EB]" />
                            {item.email}
                          </span>
                        )}
                        {item.budget && (
                          <span className="font-semibold text-[#14213D]">
                            Budget: {item.budget}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {formatDate(item.createdAt)}
                        </span>
                      </div>
                    </div>

                    {/* Quick status & details controls */}
                    <div className="flex flex-wrap items-center gap-2 md:flex-col md:items-end">
                      <select
                        aria-label={`Change status for ${item.customerName}`}
                        value={item.status}
                        disabled={savingId === item.id}
                        onChange={(e) =>
                          void handleUpdateEnquiry(item.id, {
                            status: e.target.value as EnquiryStatus,
                          })
                        }
                        className="min-h-[38px] rounded-xl border border-[#CBD5E1] bg-white px-3 text-xs font-semibold text-[#14213D] focus:border-[#2563EB] focus:outline-none"
                      >
                        {ALL_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {STATUS_META[st].label}
                          </option>
                        ))}
                      </select>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSelected(item);
                            setNotesDraft(item.adminNotes);
                          }}
                          className="min-h-[38px] rounded-xl bg-[#EFF6FF] px-3.5 text-xs font-semibold text-[#1D4ED8] hover:bg-[#DBEAFE]"
                        >
                          View Details
                        </button>
                        <button
                          type="button"
                          disabled={deletingId === item.id}
                          onClick={() => void handleDelete(item.id)}
                          aria-label={`Delete enquiry from ${item.customerName}`}
                          className="flex h-[38px] w-[38px] items-center justify-center rounded-xl border border-red-100 text-red-500 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Details modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Enquiry details"
        >
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-semibold text-[#2563EB]">
                  {selected.referenceCode}
                </span>
                <h2 className="mt-1 text-2xl font-bold text-[#14213D]">
                  {selected.customerName}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close details"
                className="flex h-9 w-9 items-center justify-center rounded-xl text-[#64748B] hover:bg-[#F5F8FC]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <dl className="mt-5 space-y-3 rounded-2xl bg-[#F5F8FC] p-4 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[#5B6676]">Service</dt>
                <dd className="font-semibold text-[#14213D] capitalize">
                  {selected.serviceType} — {selected.category}
                </dd>
              </div>
              {selected.projectName && (
                <div className="flex justify-between gap-4">
                  <dt className="text-[#5B6676]">Project Name</dt>
                  <dd className="font-semibold text-[#14213D]">
                    {selected.projectName}
                  </dd>
                </div>
              )}
              {selected.budget && (
                <div className="flex justify-between gap-4">
                  <dt className="text-[#5B6676]">Budget</dt>
                  <dd className="font-semibold text-[#14213D]">{selected.budget}</dd>
                </div>
              )}
              {selected.timeline && (
                <div className="flex justify-between gap-4">
                  <dt className="text-[#5B6676]">Timeline</dt>
                  <dd className="font-semibold text-[#14213D]">{selected.timeline}</dd>
                </div>
              )}
              {selected.phone && (
                <div className="flex justify-between gap-4">
                  <dt className="text-[#5B6676]">Phone</dt>
                  <dd className="font-semibold text-[#14213D]">{selected.phone}</dd>
                </div>
              )}
              {selected.email && (
                <div className="flex justify-between gap-4">
                  <dt className="text-[#5B6676]">Email</dt>
                  <dd className="font-semibold text-[#14213D]">{selected.email}</dd>
                </div>
              )}
            </dl>

            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                Customer Requirements
              </p>
              <p className="mt-1.5 whitespace-pre-line rounded-2xl border border-[#E2E8F0] bg-white p-4 text-sm leading-relaxed text-[#1F2937]">
                {selected.description}
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4">
              <div>
                <label
                  htmlFor="detail-status"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#64748B]"
                >
                  Status
                </label>
                <select
                  id="detail-status"
                  value={selected.status}
                  onChange={(e) =>
                    void handleUpdateEnquiry(selected.id, {
                      status: e.target.value as EnquiryStatus,
                    })
                  }
                  className="min-h-[44px] w-full rounded-xl border border-[#CBD5E1] px-3.5 text-sm font-semibold text-[#14213D] focus:border-[#2563EB] focus:outline-none"
                >
                  {ALL_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {STATUS_META[st].label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="detail-notes"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#64748B]"
                >
                  Internal Notes
                </label>
                <textarea
                  id="detail-notes"
                  rows={3}
                  value={notesDraft}
                  onChange={(e) => setNotesDraft(e.target.value)}
                  placeholder="Write follow-up notes for your team..."
                  className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#2563EB] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="min-h-[44px] rounded-xl border border-[#CBD5E1] px-5 text-sm font-semibold text-[#14213D] hover:bg-[#F5F8FC]"
              >
                Close
              </button>
              <button
                type="button"
                disabled={savingId === selected.id}
                onClick={() =>
                  void handleUpdateEnquiry(selected.id, { adminNotes: notesDraft })
                }
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#2563EB] px-5 text-sm font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-60"
              >
                {savingId === selected.id ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <CheckCircle2 className="h-4 w-4" />
                )}
                Save Notes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Simple toast notification */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#14213D] px-5 py-2.5 text-sm font-medium text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}

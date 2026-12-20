import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { CreateEnquiryInput, EnquiryRecord, EnquiryStatus } from "./types";

const LOCAL_STORE_PATH = path.join(process.cwd(), "data", "enquiries.json");

export class StorageUnavailableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "StorageUnavailableError";
  }
}

function getSupabaseAdmin(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
      process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  );
}

function generateReferenceCode(): string {
  const random = crypto.randomBytes(3).toString("hex").toUpperCase();
  const year = new Date().getFullYear().toString().slice(-2);
  return `BM-${year}-${random}`;
}

interface SupabaseEnquiryRow {
  id: string;
  reference_code: string;
  source: "form" | "chatbot" | "contact";
  service_type: "website" | "app" | "general";
  category: string;
  project_name: string;
  description: string;
  budget: string;
  timeline: string;
  customer_name: string;
  email: string;
  phone: string;
  status: EnquiryStatus;
  admin_notes: string;
  created_at: string;
  updated_at: string;
}

function mapRow(row: SupabaseEnquiryRow): EnquiryRecord {
  return {
    id: row.id,
    referenceCode: row.reference_code,
    source: row.source,
    serviceType: row.service_type,
    category: row.category,
    projectName: row.project_name ?? "",
    description: row.description,
    budget: row.budget ?? "",
    timeline: row.timeline ?? "",
    customerName: row.customer_name,
    email: row.email ?? "",
    phone: row.phone ?? "",
    status: row.status,
    adminNotes: row.admin_notes ?? "",
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

async function readLocalEnquiries(): Promise<EnquiryRecord[]> {
  try {
    const raw = await fs.readFile(LOCAL_STORE_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as EnquiryRecord[]) : [];
  } catch (err: unknown) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === "ENOENT") return [];
    throw new StorageUnavailableError(
      "Could not read local enquiry storage. Please configure Supabase."
    );
  }
}

async function writeLocalEnquiries(records: EnquiryRecord[]): Promise<void> {
  if (process.env.VERCEL === "1") {
    throw new StorageUnavailableError(
      "Enquiry storage is not configured yet. Please set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY."
    );
  }
  try {
    await fs.mkdir(path.dirname(LOCAL_STORE_PATH), { recursive: true });
    await fs.writeFile(LOCAL_STORE_PATH, JSON.stringify(records, null, 2), "utf8");
  } catch {
    throw new StorageUnavailableError(
      "Could not save your enquiry right now because storage is not writable. Please configure Supabase."
    );
  }
}

export async function createEnquiry(
  input: CreateEnquiryInput
): Promise<{ record: EnquiryRecord; storage: "supabase" | "local" }> {
  const referenceCode = generateReferenceCode();
  const supabase = getSupabaseAdmin();

  if (supabase) {
    const { data, error } = await supabase
      .from("enquiries")
      .insert({
        reference_code: referenceCode,
        source: input.source,
        service_type: input.serviceType,
        category: input.category,
        project_name: input.projectName ?? "",
        description: input.description,
        budget: input.budget ?? "",
        timeline: input.timeline ?? "",
        customer_name: input.customerName,
        email: input.email ?? "",
        phone: input.phone ?? "",
        status: "new",
        admin_notes: "",
      })
      .select("*")
      .single();

    if (error || !data) {
      throw new StorageUnavailableError(
        `Could not save your enquiry to the database: ${error?.message ?? "Unknown error"}`
      );
    }

    return { record: mapRow(data as SupabaseEnquiryRow), storage: "supabase" };
  }

  // Fallback to local JSON file only outside Vercel serverless environments
  if (process.env.VERCEL === "1") {
    throw new StorageUnavailableError(
      "Enquiry database is not connected yet. Please configure Supabase environment variables to receive enquiries."
    );
  }

  const now = new Date().toISOString();
  const record: EnquiryRecord = {
    id: crypto.randomUUID(),
    referenceCode,
    source: input.source,
    serviceType: input.serviceType,
    category: input.category,
    projectName: input.projectName ?? "",
    description: input.description,
    budget: input.budget ?? "",
    timeline: input.timeline ?? "",
    customerName: input.customerName,
    email: input.email ?? "",
    phone: input.phone ?? "",
    status: "new",
    adminNotes: "",
    createdAt: now,
    updatedAt: now,
  };

  const existing = await readLocalEnquiries();
  existing.unshift(record);
  await writeLocalEnquiries(existing);

  return { record, storage: "local" };
}

export async function listEnquiries(): Promise<{
  records: EnquiryRecord[];
  storage: "supabase" | "local";
}> {
  const supabase = getSupabaseAdmin();

  if (supabase) {
    const { data, error } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      throw new StorageUnavailableError(
        `Could not load enquiries from Supabase: ${error.message}`
      );
    }

    return {
      records: (data ?? []).map((row) => mapRow(row as SupabaseEnquiryRow)),
      storage: "supabase",
    };
  }

  const records = await readLocalEnquiries();
  return { records, storage: "local" };
}

export async function updateEnquiry(
  id: string,
  updates: { status?: EnquiryStatus; adminNotes?: string }
): Promise<EnquiryRecord | null> {
  const supabase = getSupabaseAdmin();

  if (supabase) {
    const patch: Record<string, unknown> = {};
    if (updates.status !== undefined) patch.status = updates.status;
    if (updates.adminNotes !== undefined) patch.admin_notes = updates.adminNotes;

    const { data, error } = await supabase
      .from("enquiries")
      .update(patch)
      .eq("id", id)
      .select("*")
      .single();

    if (error) {
      if (error.code === "PGRST116") return null;
      throw new StorageUnavailableError(
        `Could not update enquiry: ${error.message}`
      );
    }

    return data ? mapRow(data as SupabaseEnquiryRow) : null;
  }

  const records = await readLocalEnquiries();
  const idx = records.findIndex((r) => r.id === id);
  if (idx === -1) return null;

  const updated: EnquiryRecord = {
    ...records[idx],
    status: updates.status ?? records[idx].status,
    adminNotes:
      updates.adminNotes !== undefined ? updates.adminNotes : records[idx].adminNotes,
    updatedAt: new Date().toISOString(),
  };
  records[idx] = updated;
  await writeLocalEnquiries(records);
  return updated;
}

export async function deleteEnquiry(id: string): Promise<boolean> {
  const supabase = getSupabaseAdmin();

  if (supabase) {
    const { error, count } = await supabase
      .from("enquiries")
      .delete({ count: "exact" })
      .eq("id", id);

    if (error) {
      throw new StorageUnavailableError(
        `Could not delete enquiry: ${error.message}`
      );
    }

    return (count ?? 0) > 0;
  }

  const records = await readLocalEnquiries();
  const next = records.filter((r) => r.id !== id);
  if (next.length === records.length) return false;
  await writeLocalEnquiries(next);
  return true;
}

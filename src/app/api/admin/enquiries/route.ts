import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { listEnquiries, StorageUnavailableError } from "@/lib/enquiry-store";

export const runtime = "nodejs";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { records, storage } = await listEnquiries();
    return NextResponse.json({ enquiries: records, storage });
  } catch (err) {
    if (err instanceof StorageUnavailableError) {
      return NextResponse.json({ error: err.message }, { status: 503 });
    }
    console.error("Failed to list enquiries:", err);
    return NextResponse.json(
      { error: "Could not load enquiries right now." },
      { status: 500 }
    );
  }
}

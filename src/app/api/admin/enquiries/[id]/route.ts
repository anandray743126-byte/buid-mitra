import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import {
  deleteEnquiry,
  StorageUnavailableError,
  updateEnquiry,
} from "@/lib/enquiry-store";
import { updateEnquirySchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  if (!id) {
    return NextResponse.json({ error: "Missing enquiry ID." }, { status: 400 });
  }

  const body = await req.json().catch(() => null);
  const parsed = updateEnquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid update data." },
      { status: 400 }
    );
  }

  try {
    const updated = await updateEnquiry(id, parsed.data);
    if (!updated) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }
    return NextResponse.json({ enquiry: updated });
  } catch (err) {
    if (err instanceof StorageUnavailableError) {
      return NextResponse.json({ error: err.message }, { status: 503 });
    }
    console.error("Failed to update enquiry:", err);
    return NextResponse.json(
      { error: "Could not update enquiry." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  if (!id) {
    return NextResponse.json({ error: "Missing enquiry ID." }, { status: 400 });
  }

  try {
    const deleted = await deleteEnquiry(id);
    if (!deleted) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }
    return NextResponse.json({ deleted: true });
  } catch (err) {
    if (err instanceof StorageUnavailableError) {
      return NextResponse.json({ error: err.message }, { status: 503 });
    }
    console.error("Failed to delete enquiry:", err);
    return NextResponse.json(
      { error: "Could not delete enquiry." },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { createEnquiry, StorageUnavailableError } from "@/lib/enquiry-store";
import { createEnquirySchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid request data. Please try submitting again." },
        { status: 400 }
      );
    }

    const parsed = createEnquirySchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          error: firstIssue?.message ?? "Please check the required fields and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { record, storage } = await createEnquiry(parsed.data);

    return NextResponse.json(
      {
        id: record.id,
        referenceCode: record.referenceCode,
        createdAt: record.createdAt,
        storage,
      },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof StorageUnavailableError) {
      return NextResponse.json({ error: err.message }, { status: 503 });
    }
    console.error("Failed to create enquiry:", err);
    return NextResponse.json(
      {
        error:
          "We could not save your request right now. Please try again in a moment or contact us directly.",
      },
      { status: 500 }
    );
  }
}

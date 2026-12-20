import { NextResponse } from "next/server";
import { getAdminSession, isAdminConfigured } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET() {
  const configured = isAdminConfigured();
  const session = configured ? await getAdminSession() : null;
  return NextResponse.json({
    configured,
    authenticated: Boolean(session),
    email: session?.email ?? null,
  });
}

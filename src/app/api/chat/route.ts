import { NextResponse } from "next/server";
import {
  EMPTY_DRAFT,
  processChatTurn,
  type ChatDraft,
  type ChatStep,
} from "@/lib/chatbot-engine";

export const runtime = "nodejs";

/**
 * Server-side chat endpoint.
 * Currently uses the built-in guided rule-based BuildMitra Assistant.
 * When AI_API_KEY is configured in the future, an AI provider call can be
 * safely plugged in here without exposing any API secrets to the browser.
 */
export async function POST(req: Request) {
  try {
    const body = (await req.json().catch(() => null)) as {
      step?: ChatStep;
      draft?: ChatDraft;
      message?: string;
    } | null;

    if (!body || typeof body.message !== "string") {
      return NextResponse.json(
        { error: "Please enter a message." },
        { status: 400 }
      );
    }

    const step: ChatStep = body.step ?? "welcome";
    const draft: ChatDraft = body.draft ?? EMPTY_DRAFT;
    const result = processChatTurn(step, draft, body.message);

    return NextResponse.json({
      ...result,
      mode: process.env.AI_API_KEY ? "guided-hybrid-ready" : "guided-rule-based",
    });
  } catch (err) {
    console.error("Chat API error:", err);
    return NextResponse.json(
      { error: "The assistant hit a temporary problem. Please try again." },
      { status: 500 }
    );
  }
}

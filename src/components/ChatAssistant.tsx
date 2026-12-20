"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Bot,
  Mail,
  MessageCircle,
  RotateCcw,
  Send,
  X,
  Loader2,
  UserCheck,
} from "lucide-react";
import {
  createInitialWelcomeMessage,
  EMPTY_DRAFT,
  type ChatDraft,
  type ChatMessage,
  type ChatStep,
  type QuickReply,
  WELCOME_QUICK_REPLIES,
} from "@/lib/chatbot-engine";
import { BRAND, getMailtoUrl, getWhatsAppUrl } from "@/lib/site-config";

const STORAGE_KEY = "buildmitra_chat_v1";

interface ChatAssistantProps {
  open: boolean;
  onClose: () => void;
}

export function ChatAssistant({ open, onClose }: ChatAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    createInitialWelcomeMessage(),
  ]);
  const [step, setStep] = useState<ChatStep>("welcome");
  const [draft, setDraft] = useState<ChatDraft>(EMPTY_DRAFT);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const hydratedRef = useRef(false);

  const whatsappUrl = getWhatsAppUrl(
    "Hi BuildMitra! I was chatting with BuildMitra Assistant and would like to speak with your team."
  );
  const mailtoUrl = getMailtoUrl("Question from BuildMitra Website");

  // Restore saved chat session in this browser tab
  useEffect(() => {
    if (hydratedRef.current) return;
    hydratedRef.current = true;
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as {
        messages?: ChatMessage[];
        step?: ChatStep;
        draft?: ChatDraft;
      };
      if (Array.isArray(parsed.messages) && parsed.messages.length > 0) {
        setMessages(parsed.messages);
        if (parsed.step) setStep(parsed.step);
        if (parsed.draft) setDraft(parsed.draft);
      }
    } catch {
      // Ignore storage errors silently
    }
  }, []);

  // Persist conversation state
  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ messages, step, draft })
      );
    } catch {
      // Ignore quota/storage errors
    }
  }, [messages, step, draft]);

  // Auto-scroll to newest message
  useEffect(() => {
    if (!open) return;
    const node = scrollRef.current;
    if (node) {
      node.scrollTop = node.scrollHeight;
    }
  }, [messages, open, busy]);

  function handleReset() {
    setMessages([createInitialWelcomeMessage()]);
    setStep("welcome");
    setDraft(EMPTY_DRAFT);
    setInput("");
  }

  async function submitEnquiryFromChat(finalDraft: ChatDraft) {
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "chatbot",
          serviceType: finalDraft.serviceType ?? "website",
          category: finalDraft.category || "Custom Request",
          projectName: finalDraft.projectName,
          description: finalDraft.description,
          budget: finalDraft.budget,
          timeline: finalDraft.timeline,
          customerName: finalDraft.customerName,
          phone: finalDraft.phone,
          email: finalDraft.email,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        referenceCode?: string;
        error?: string;
      };

      if (!res.ok || !data.referenceCode) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            sender: "bot",
            text:
              data.error ??
              "Sorry, I could not save your project request right now. Please try again or use our Contact form.",
            timestamp: Date.now(),
            showHumanOptions: true,
            quickReplies: [
              { label: "Try sending again", value: "action:submit" },
              { label: "Change contact info", value: "edit:contact" },
            ],
          },
        ]);
        setStep("review");
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `done-${Date.now()}`,
          sender: "bot",
          text: `Your project enquiry has been saved! 🎉\n\nReference ID: ${data.referenceCode}\n\nThank you, ${finalDraft.customerName}. Our team will contact you soon to discuss the next steps.`,
          timestamp: Date.now(),
          quickReplies: WELCOME_QUICK_REPLIES,
        },
      ]);
      setStep("submitted");
      setDraft(EMPTY_DRAFT);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `net-err-${Date.now()}`,
          sender: "bot",
          text: "I couldn't connect to save your request. Please check your internet connection and tap below to retry.",
          timestamp: Date.now(),
          quickReplies: [
            { label: "Try sending again", value: "action:submit" },
            { label: "Talk to a human", value: "action:human" },
          ],
        },
      ]);
      setStep("review");
    }
  }

  async function sendTurn(displayLabel: string, value: string) {
    if (busy) return;

    const userMessage: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: displayLabel,
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setBusy(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ step, draft, message: value }),
      });

      const data = (await res.json().catch(() => null)) as {
        replyText?: string;
        nextStep?: ChatStep;
        nextDraft?: ChatDraft;
        quickReplies?: QuickReply[];
        showHumanOptions?: boolean;
        readyToSubmit?: boolean;
        error?: string;
      } | null;

      if (!res.ok || !data?.replyText) {
        setMessages((prev) => [
          ...prev,
          {
            id: `bot-err-${Date.now()}`,
            sender: "bot",
            text:
              data?.error ??
              "Something went wrong. Please try again or use our Contact form.",
            timestamp: Date.now(),
            quickReplies: [{ label: "Start over", value: "action:restart" }],
          },
        ]);
        return;
      }

      const nextDraft = data.nextDraft ?? draft;
      setDraft(nextDraft);
      setStep(data.nextStep ?? step);

      if (data.readyToSubmit) {
        await submitEnquiryFromChat(nextDraft);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          sender: "bot",
          text: data.replyText!,
          timestamp: Date.now(),
          quickReplies: data.quickReplies,
          showHumanOptions: data.showHumanOptions,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `b-net-${Date.now()}`,
          sender: "bot",
          text: "I couldn't connect right now. Please try sending your message again.",
          timestamp: Date.now(),
          quickReplies: [{ label: "Start over", value: "action:restart" }],
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  function handleFormSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || busy) return;
    void sendTurn(trimmed, trimmed);
  }

  if (!open) return null;

  return (
    <div
      className="bm-pop-in fixed inset-x-0 bottom-0 z-50 flex h-[86dvh] flex-col overflow-hidden rounded-t-3xl border border-[#DCE6F5] bg-white shadow-2xl sm:inset-x-auto sm:bottom-24 sm:right-5 sm:h-[580px] sm:w-[390px] sm:rounded-3xl"
      role="dialog"
      aria-label={`${BRAND.assistantName} chat window`}
    >
      {/* Header */}
      <div className="flex items-center justify-between bg-[#14213D] px-4 py-3.5 text-white">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#2563EB] text-white">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold leading-tight">
              {BRAND.assistantName}
            </p>
            <p className="mt-0.5 text-xs text-slate-300">
              Automated Guide • Instant Help
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleReset}
            title="Restart chat"
            aria-label="Restart conversation"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close chat"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Messages area */}
      <div
        ref={scrollRef}
        className="flex-1 space-y-4 overflow-y-auto bg-[#F5F8FC] px-4 py-4"
      >
        {messages.map((msg, idx) => {
          const isBot = msg.sender === "bot";
          const isLatest = idx === messages.length - 1;
          return (
            <div key={msg.id} className="space-y-2.5">
              <div
                className={`flex ${isBot ? "justify-start" : "justify-end"}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-xs ${
                    isBot
                      ? "rounded-tl-sm border border-[#E2E8F0] bg-white text-[#1F2937]"
                      : "rounded-tr-sm bg-[#2563EB] text-white"
                  }`}
                >
                  {msg.text}
                </div>
              </div>

              {isBot && msg.showHumanOptions && (
                <div className="flex flex-col gap-2 pl-1">
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-100"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Chat with us on WhatsApp
                    </a>
                  )}
                  {mailtoUrl && (
                    <a
                      href={mailtoUrl}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#DCE6F5] bg-white px-3.5 text-sm font-semibold text-[#14213D] transition-colors hover:bg-[#EFF6FF]"
                    >
                      <Mail className="h-4 w-4 text-[#2563EB]" />
                      Send us an Email
                    </a>
                  )}
                  <Link
                    href="/contact"
                    onClick={onClose}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#DCE6F5] bg-white px-3.5 text-sm font-semibold text-[#14213D] transition-colors hover:bg-[#EFF6FF]"
                  >
                    <UserCheck className="h-4 w-4 text-[#2563EB]" />
                    Go to Contact Form
                  </Link>
                </div>
              )}

              {isBot && isLatest && msg.quickReplies && msg.quickReplies.length > 0 && !busy && (
                <div className="flex flex-wrap gap-2 pl-0.5 pt-0.5">
                  {msg.quickReplies.map((reply) => (
                    <button
                      key={`${msg.id}-${reply.value}`}
                      type="button"
                      onClick={() => void sendTurn(reply.label, reply.value)}
                      className="min-h-[38px] rounded-full border border-[#2563EB]/30 bg-white px-3.5 py-1.5 text-left text-xs font-semibold text-[#1D4ED8] shadow-xs transition-all hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
                    >
                      {reply.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {busy && (
          <div className="flex justify-start">
            <div className="inline-flex items-center gap-2 rounded-2xl rounded-tl-sm border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#64748B]">
              <Loader2 className="h-4 w-4 animate-spin text-[#2563EB]" />
              Thinking...
            </div>
          </div>
        )}
      </div>

      {/* Footer note + quick human link */}
      <div className="flex items-center justify-between border-t border-[#E6ECF5] bg-white px-4 py-1.5 text-[11px] text-[#64748B]">
        <span>Automated assistant</span>
        <button
          type="button"
          onClick={() => void sendTurn("Talk to a human", "action:human")}
          className="font-semibold text-[#2563EB] hover:underline"
        >
          Contact a human
        </button>
      </div>

      {/* Text input */}
      <form
        onSubmit={handleFormSubmit}
        className="flex items-center gap-2 border-t border-[#E6ECF5] bg-white px-3 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          disabled={busy}
          aria-label="Message BuildMitra Assistant"
          className="min-h-[44px] flex-1 rounded-full border border-[#CBD5E1] bg-[#F8FAFC] px-4 text-sm text-[#1F2937] placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          aria-label="Send message"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-sm transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}

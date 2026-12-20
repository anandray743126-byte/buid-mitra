import {
  APP_CATEGORIES,
  BUDGET_OPTIONS,
  CHATBOT_FAQS,
  TIMELINE_OPTIONS,
  WEBSITE_CATEGORIES,
} from "./services";
import type { ServiceType } from "./types";

export type ChatStep =
  | "welcome"
  | "faq_menu"
  | "faq_answer"
  | "human_help"
  | "select_category"
  | "project_name"
  | "description"
  | "budget"
  | "timeline"
  | "customer_name"
  | "contact_info"
  | "review"
  | "submitting"
  | "submitted";

export interface QuickReply {
  label: string;
  value: string;
}

export interface ChatDraft {
  serviceType: ServiceType | null;
  category: string;
  projectName: string;
  description: string;
  budget: string;
  timeline: string;
  customerName: string;
  phone: string;
  email: string;
}

export interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  timestamp: number;
  quickReplies?: QuickReply[];
  showHumanOptions?: boolean;
}

export interface ChatEngineOutput {
  replyText: string;
  nextStep: ChatStep;
  nextDraft: ChatDraft;
  quickReplies?: QuickReply[];
  showHumanOptions?: boolean;
  readyToSubmit?: boolean;
}

export const EMPTY_DRAFT: ChatDraft = {
  serviceType: null,
  category: "",
  projectName: "",
  description: "",
  budget: "",
  timeline: "",
  customerName: "",
  phone: "",
  email: "",
};

export const WELCOME_QUICK_REPLIES: QuickReply[] = [
  { label: "I want a website", value: "intent:website" },
  { label: "I want a mobile app", value: "intent:app" },
  { label: "I have a question", value: "intent:question" },
];

export function createInitialWelcomeMessage(): ChatMessage {
  return {
    id: "welcome-1",
    sender: "bot",
    text: "Hi! Welcome to BuildMitra 👋\n\nWhat would you like help with today?",
    timestamp: Date.now(),
    quickReplies: WELCOME_QUICK_REPLIES,
  };
}

function getCategoryReplies(serviceType: "website" | "app"): QuickReply[] {
  const list = serviceType === "website" ? WEBSITE_CATEGORIES : APP_CATEGORIES;
  return list.map((c) => ({ label: c.name, value: `category:${c.name}` }));
}

function getFaqReplies(): QuickReply[] {
  return [
    ...CHATBOT_FAQS.map((faq) => ({ label: faq.label, value: `faq:${faq.id}` })),
    { label: "Talk to a human", value: "action:human" },
  ];
}

function formatSummary(draft: ChatDraft): string {
  const serviceLabel =
    draft.serviceType === "website" ? "Website Development" : "Mobile App Development";
  const lines = [
    `• Service: ${serviceLabel}`,
    `• Type: ${draft.category}`,
    `• Name / Idea: ${draft.projectName || "Not specified"}`,
    `• Details: ${draft.description}`,
    `• Budget: ${draft.budget}`,
    `• Timeline: ${draft.timeline}`,
    `• Your Name: ${draft.customerName}`,
  ];
  if (draft.phone) lines.push(`• Phone: ${draft.phone}`);
  if (draft.email) lines.push(`• Email: ${draft.email}`);
  return lines.join("\n");
}

function detectEmailOrPhone(input: string): { email: string; phone: string } | null {
  const trimmed = input.trim();
  const emailMatch = trimmed.match(/[^\s,;]+@[^\s,;]+\.[^\s,;]+/);
  const email = emailMatch ? emailMatch[0] : "";

  const withoutEmail = email ? trimmed.replace(email, " ") : trimmed;
  const digitCount = withoutEmail.replace(/\D/g, "").length;
  const phone = digitCount >= 7 ? withoutEmail.replace(/[,;|]+/g, " ").trim() : "";

  if (!email && !phone) return null;
  return { email, phone };
}

/**
 * Rule-based guided chatbot engine.
 * Designed with a clean interface so a server-side AI model can be plugged in later
 * via `/api/chat` when AI_API_KEY is configured.
 */
export function processChatTurn(
  currentStep: ChatStep,
  currentDraft: ChatDraft,
  rawInput: string
): ChatEngineOutput {
  const input = rawInput.trim();
  const lower = input.toLowerCase();

  // Global helper commands
  if (lower === "action:restart" || lower === "start over" || lower === "restart") {
    return {
      replyText: "No problem! Let's start fresh.\n\nWhat would you like help with today?",
      nextStep: "welcome",
      nextDraft: { ...EMPTY_DRAFT },
      quickReplies: WELCOME_QUICK_REPLIES,
    };
  }

  if (
    lower === "action:human" ||
    lower === "talk to a human" ||
    lower.includes("contact a human") ||
    lower.includes("real person")
  ) {
    return {
      replyText:
        "I'm an automated guide, so I'm happy to help you reach our team directly. You can use the options below or send us a quick project request here.",
      nextStep: "human_help",
      nextDraft: currentDraft,
      showHumanOptions: true,
      quickReplies: [
        { label: "I want a website", value: "intent:website" },
        { label: "I want a mobile app", value: "intent:app" },
        { label: "Start over", value: "action:restart" },
      ],
    };
  }

  // Handle "change / edit" shortcuts during review
  if (currentStep === "review") {
    if (lower === "action:submit" || lower === "yes, send request" || lower === "submit") {
      return {
        replyText: "Saving your project request now…",
        nextStep: "submitting",
        nextDraft: currentDraft,
        readyToSubmit: true,
      };
    }
    if (lower === "edit:category") {
      const svc = currentDraft.serviceType === "app" ? "app" : "website";
      return {
        replyText: `Sure! Which type of ${svc === "website" ? "website" : "mobile app"} do you need?`,
        nextStep: "select_category",
        nextDraft: currentDraft,
        quickReplies: getCategoryReplies(svc),
      };
    }
    if (lower === "edit:budget") {
      return {
        replyText: "No problem! What is your approximate budget?",
        nextStep: "budget",
        nextDraft: currentDraft,
        quickReplies: BUDGET_OPTIONS.map((b) => ({
          label: b.label,
          value: `budget:${b.label}`,
        })),
      };
    }
    if (lower === "edit:timeline") {
      return {
        replyText: "Sure! When would you like it to be ready?",
        nextStep: "timeline",
        nextDraft: currentDraft,
        quickReplies: TIMELINE_OPTIONS.map((t) => ({ label: t, value: `timeline:${t}` })),
      };
    }
    if (lower === "edit:contact") {
      return {
        replyText: "Okay! Please share your phone number or email address again.",
        nextStep: "contact_info",
        nextDraft: { ...currentDraft, phone: "", email: "" },
      };
    }
  }

  // Step 1: Welcome / intent detection
  if (currentStep === "welcome" || currentStep === "submitted" || currentStep === "human_help") {
    if (
      lower === "intent:website" ||
      lower.includes("website") ||
      lower.includes("web site") ||
      lower.includes("e-commerce") ||
      lower.includes("ecommerce")
    ) {
      return {
        replyText:
          "Great choice! What type of website would you like us to build?\n\nYou can pick one below or type it in your own words.",
        nextStep: "select_category",
        nextDraft: { ...EMPTY_DRAFT, serviceType: "website" },
        quickReplies: getCategoryReplies("website"),
      };
    }

    if (
      lower === "intent:app" ||
      lower.includes("mobile app") ||
      lower === "app" ||
      lower.includes("want an app") ||
      lower.includes("build an app")
    ) {
      return {
        replyText:
          "Awesome! What type of mobile app would you like to create?\n\nChoose a category below or tell me in your own words.",
        nextStep: "select_category",
        nextDraft: { ...EMPTY_DRAFT, serviceType: "app" },
        quickReplies: getCategoryReplies("app"),
      };
    }

    if (
      lower === "intent:question" ||
      lower.includes("question") ||
      lower.includes("cost") ||
      lower.includes("price") ||
      lower.includes("time") ||
      lower.includes("process") ||
      lower.includes("support")
    ) {
      // Check if user directly asked a FAQ topic
      const directFaq = matchFaqFromText(lower);
      if (directFaq) {
        return {
          replyText: `${directFaq.answer}\n\nWould you like to ask something else or start a project enquiry?`,
          nextStep: "faq_answer",
          nextDraft: currentDraft,
          quickReplies: [
            { label: "I want a website", value: "intent:website" },
            { label: "I want a mobile app", value: "intent:app" },
            { label: "Ask another question", value: "intent:question" },
            { label: "Talk to a human", value: "action:human" },
          ],
        };
      }

      return {
        replyText: "Of course! What would you like to know about?",
        nextStep: "faq_menu",
        nextDraft: currentDraft,
        quickReplies: getFaqReplies(),
      };
    }

    return {
      replyText:
        "I can help you plan a website, plan a mobile app, or answer common questions. Please pick one of the options below to get started:",
      nextStep: "welcome",
      nextDraft: currentDraft,
      quickReplies: WELCOME_QUICK_REPLIES,
    };
  }

  // FAQ menu & answers
  if (currentStep === "faq_menu" || currentStep === "faq_answer") {
    if (lower === "intent:website") {
      return processChatTurn("welcome", EMPTY_DRAFT, "intent:website");
    }
    if (lower === "intent:app") {
      return processChatTurn("welcome", EMPTY_DRAFT, "intent:app");
    }
    if (lower === "intent:question" || lower === "ask another question") {
      return {
        replyText: "Sure! Choose a topic below:",
        nextStep: "faq_menu",
        nextDraft: currentDraft,
        quickReplies: getFaqReplies(),
      };
    }

    const byId = lower.startsWith("faq:")
      ? CHATBOT_FAQS.find((f) => f.id === lower.slice(4))
      : matchFaqFromText(lower);

    if (byId) {
      return {
        replyText: `${byId.answer}\n\nWould you like to start a project or ask another question?`,
        nextStep: "faq_answer",
        nextDraft: currentDraft,
        quickReplies: [
          { label: "I want a website", value: "intent:website" },
          { label: "I want a mobile app", value: "intent:app" },
          { label: "Ask another question", value: "intent:question" },
          { label: "Talk to a human", value: "action:human" },
        ],
      };
    }

    return {
      replyText:
        "Here are the topics I can answer right away. You can also reach a team member directly anytime.",
      nextStep: "faq_menu",
      nextDraft: currentDraft,
      quickReplies: getFaqReplies(),
    };
  }

  // Step: Select Category
  if (currentStep === "select_category") {
    const cleanCat = input.startsWith("category:") ? input.slice(9).trim() : input;
    if (cleanCat.length < 2) {
      const svc = currentDraft.serviceType === "app" ? "app" : "website";
      return {
        replyText: "Please pick one of the options below or type what you need.",
        nextStep: "select_category",
        nextDraft: currentDraft,
        quickReplies: getCategoryReplies(svc),
      };
    }

    const nextDraft = { ...currentDraft, category: cleanCat };
    const isApp = nextDraft.serviceType === "app";
    return {
      replyText: isApp
        ? `Got it — ${cleanCat}. What is your business or app name? (If you don't have a name yet, just type "Not decided yet".)`
        : `Got it — ${cleanCat}. Tell me the name of your business or project. (If you haven't decided yet, just type "Not decided yet".)`,
      nextStep: "project_name",
      nextDraft,
      quickReplies: [{ label: "Not decided yet", value: "Not decided yet" }],
    };
  }

  // Step: Project Name
  if (currentStep === "project_name") {
    const nextDraft = { ...currentDraft, projectName: input };
    const isApp = nextDraft.serviceType === "app";
    return {
      replyText: isApp
        ? "Nice! In one or two simple sentences, what is the main purpose of your mobile app?"
        : "Thanks! In one or two simple sentences, tell me briefly what your business does or what you need on the website.",
      nextStep: "description",
      nextDraft,
    };
  }

  // Step: Brief Description
  if (currentStep === "description") {
    if (input.length < 5) {
      return {
        replyText: "Could you share just a few more words so our team understands your idea clearly?",
        nextStep: "description",
        nextDraft: currentDraft,
      };
    }

    const nextDraft = { ...currentDraft, description: input };
    return {
      replyText:
        "That's very helpful! What is your approximate budget for this project?",
      nextStep: "budget",
      nextDraft,
      quickReplies: BUDGET_OPTIONS.map((b) => ({
        label: b.label,
        value: `budget:${b.label}`,
      })),
    };
  }

  // Step: Budget
  if (currentStep === "budget") {
    const cleanBudget = input.startsWith("budget:") ? input.slice(7).trim() : input;
    const nextDraft = { ...currentDraft, budget: cleanBudget };
    return {
      replyText: "When would you ideally like this to be completed?",
      nextStep: "timeline",
      nextDraft,
      quickReplies: TIMELINE_OPTIONS.map((t) => ({ label: t, value: `timeline:${t}` })),
    };
  }

  // Step: Timeline
  if (currentStep === "timeline") {
    const cleanTimeline = input.startsWith("timeline:") ? input.slice(9).trim() : input;
    const nextDraft = { ...currentDraft, timeline: cleanTimeline };
    return {
      replyText: "Almost done! What is your full name?",
      nextStep: "customer_name",
      nextDraft,
    };
  }

  // Step: Customer Name
  if (currentStep === "customer_name") {
    if (input.length < 2) {
      return {
        replyText: "Please enter your name so we know how to address you.",
        nextStep: "customer_name",
        nextDraft: currentDraft,
      };
    }
    const nextDraft = { ...currentDraft, customerName: input };
    return {
      replyText: `Nice to meet you, ${input}! Please share your phone number or email address so our team can reach you.`,
      nextStep: "contact_info",
      nextDraft,
    };
  }

  // Step: Contact Info
  if (currentStep === "contact_info") {
    const parsed = detectEmailOrPhone(input);
    if (!parsed) {
      return {
        replyText:
          "Please enter a valid phone number (at least 7 digits) or an email address (like name@example.com).",
        nextStep: "contact_info",
        nextDraft: currentDraft,
      };
    }

    const nextDraft = {
      ...currentDraft,
      phone: parsed.phone,
      email: parsed.email,
    };

    return {
      replyText: `Here is a quick summary of your project request:\n\n${formatSummary(
        nextDraft
      )}\n\nDoes everything look right?`,
      nextStep: "review",
      nextDraft,
      quickReplies: [
        { label: "Yes, send request", value: "action:submit" },
        { label: "Change category", value: "edit:category" },
        { label: "Change budget", value: "edit:budget" },
        { label: "Change contact info", value: "edit:contact" },
        { label: "Start over", value: "action:restart" },
      ],
    };
  }

  // Fallback
  return {
    replyText: "How would you like to continue?",
    nextStep: "welcome",
    nextDraft: currentDraft,
    quickReplies: WELCOME_QUICK_REPLIES,
  };
}

function matchFaqFromText(lower: string) {
  if (lower.includes("cost") || lower.includes("price") || lower.includes("budget") || lower.includes("charge")) {
    return CHATBOT_FAQS.find((f) => f.id === "cost");
  }
  if (lower.includes("time") || lower.includes("long") || lower.includes("days") || lower.includes("weeks") || lower.includes("deliver")) {
    return CHATBOT_FAQS.find((f) => f.id === "timeline");
  }
  if (lower.includes("process") || lower.includes("how it works") || lower.includes("step")) {
    return CHATBOT_FAQS.find((f) => f.id === "process");
  }
  if (lower.includes("support") || lower.includes("maintain") || lower.includes("after") || lower.includes("update")) {
    return CHATBOT_FAQS.find((f) => f.id === "support");
  }
  if (lower.includes("website")) {
    return CHATBOT_FAQS.find((f) => f.id === "website-dev");
  }
  if (lower.includes("app")) {
    return CHATBOT_FAQS.find((f) => f.id === "app-dev");
  }
  return undefined;
}

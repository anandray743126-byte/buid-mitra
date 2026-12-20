export const BRAND = {
  name: "BuildMitra",
  tagline: "Your Idea. Our Digital Solution.",
  description:
    "We help people and businesses turn their ideas into professional websites and mobile applications.",
  heroHeading: "What Would You Like Us To Build For You?",
  heroSubheading:
    "Whether you need a professional website or a mobile app, we make it simple to bring your idea to life.",
  assistantName: "BuildMitra Assistant",
} as const;

export function getWhatsAppNumber(): string | null {
  const raw = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  const digitsOnly = raw.replace(/\D/g, "");
  return digitsOnly.length >= 8 ? digitsOnly : null;
}

export function getWhatsAppUrl(message?: string): string | null {
  const number = getWhatsAppNumber();
  if (!number) return null;
  const text = encodeURIComponent(
    message ??
      "Hi BuildMitra! I would like to discuss a website or mobile app project."
  );
  return `https://wa.me/${number}?text=${text}`;
}

export function getContactEmail(): string | null {
  const email = (process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "").trim();
  return email.includes("@") ? email : null;
}

export function getMailtoUrl(subject?: string, body?: string): string | null {
  const email = getContactEmail();
  if (!email) return null;
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return `mailto:${email}${query ? `?${query}` : ""}`;
}

import { z } from "zod";

export const createEnquirySchema = z
  .object({
    source: z.enum(["form", "chatbot", "contact"]).default("form"),
    serviceType: z.enum(["website", "app", "general"]),
    category: z.string().trim().min(1, "Please choose a category.").max(120),
    projectName: z.string().trim().max(150).optional().default(""),
    description: z
      .string()
      .trim()
      .min(5, "Please write a short sentence about what you need.")
      .max(2500, "Please keep your description under 2,500 characters."),
    budget: z.string().trim().max(100).optional().default(""),
    timeline: z.string().trim().max(120).optional().default(""),
    customerName: z
      .string()
      .trim()
      .min(2, "Please enter your name.")
      .max(120, "Name is too long."),
    email: z
      .string()
      .trim()
      .max(180)
      .optional()
      .default("")
      .refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), {
        message: "Please enter a valid email address.",
      }),
    phone: z
      .string()
      .trim()
      .max(30)
      .optional()
      .default("")
      .refine((v) => v === "" || v.replace(/\D/g, "").length >= 7, {
        message: "Please enter a valid phone number (at least 7 digits).",
      }),
  })
  .refine((data) => Boolean(data.email || data.phone), {
    message: "Please provide at least a phone number or an email address so we can reach you.",
    path: ["phone"],
  });

export const adminLoginSchema = z.object({
  email: z.string().trim().email("Please enter a valid admin email."),
  password: z.string().min(1, "Please enter your password."),
});

export const updateEnquirySchema = z.object({
  status: z.enum(["new", "contacted", "in_progress", "completed"]).optional(),
  adminNotes: z.string().trim().max(2000).optional(),
});

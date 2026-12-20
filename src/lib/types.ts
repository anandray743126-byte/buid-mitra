export type ServiceType = "website" | "app" | "general";

export type EnquirySource = "form" | "chatbot" | "contact";

export type EnquiryStatus = "new" | "contacted" | "in_progress" | "completed";

export interface ServiceCategory {
  id: string;
  serviceType: "website" | "app";
  name: string;
  shortName: string;
  description: string;
  suitableFor: string;
  ctaLabel: string;
}

export interface EnquiryRecord {
  id: string;
  referenceCode: string;
  source: EnquirySource;
  serviceType: ServiceType;
  category: string;
  projectName: string;
  description: string;
  budget: string;
  timeline: string;
  customerName: string;
  email: string;
  phone: string;
  status: EnquiryStatus;
  adminNotes: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateEnquiryInput {
  source: EnquirySource;
  serviceType: ServiceType;
  category: string;
  projectName?: string;
  description: string;
  budget?: string;
  timeline?: string;
  customerName: string;
  email?: string;
  phone?: string;
}

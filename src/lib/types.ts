export interface Contact {
  first_name: string;
  company: string;
  role: string;
  email: string;
}

export type GenerationStatus = "idle" | "loading" | "success" | "error";

export interface ContactWithDraft extends Contact {
  draft?: string;
  status: GenerationStatus;
  error?: string;
}

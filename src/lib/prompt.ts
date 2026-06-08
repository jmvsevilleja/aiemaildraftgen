import type { Contact } from "./types";

export function buildEmailPrompt(contact: Contact): string {
  return `Write a short professional cold email to ${contact.first_name} who works as ${contact.role} at ${contact.company}. Mention how AI-assisted development can accelerate product development. Keep it under 120 words.`;
}

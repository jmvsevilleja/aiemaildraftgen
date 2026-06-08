import Papa from "papaparse";
import type { Contact, ContactWithDraft } from "./types";

const REQUIRED_COLUMNS = ["first_name", "company", "role", "email"] as const;

export function parseContactsCsv(file: File): Promise<Contact[]> {
  return new Promise((resolve, reject) => {
    Papa.parse<Record<string, string>>(file, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (header) => header.trim().toLowerCase(),
      complete: (results) => {
        if (results.errors.length > 0) {
          reject(new Error(results.errors[0].message));
          return;
        }

        const headers = results.meta.fields ?? [];
        const missing = REQUIRED_COLUMNS.filter((col) => !headers.includes(col));

        if (missing.length > 0) {
          reject(
            new Error(
              `CSV is missing required columns: ${missing.join(", ")}. Expected: ${REQUIRED_COLUMNS.join(", ")}`,
            ),
          );
          return;
        }

        const contacts: Contact[] = [];

        for (const [index, row] of results.data.entries()) {
          const contact: Contact = {
            first_name: (row.first_name ?? "").trim(),
            company: (row.company ?? "").trim(),
            role: (row.role ?? "").trim(),
            email: (row.email ?? "").trim(),
          };

          if (
            !contact.first_name ||
            !contact.company ||
            !contact.role ||
            !contact.email
          ) {
            reject(
              new Error(
                `Row ${index + 2} has missing values. All fields are required.`,
              ),
            );
            return;
          }

          contacts.push(contact);
        }

        if (contacts.length === 0) {
          reject(new Error("CSV file contains no valid contacts."));
          return;
        }

        resolve(contacts);
      },
      error: (error) => reject(new Error(error.message)),
    });
  });
}

export function exportDraftsCsv(contacts: ContactWithDraft[]): void {
  const rows = contacts
    .filter((c) => c.draft)
    .map((c) => ({
      first_name: c.first_name,
      company: c.company,
      role: c.role,
      email: c.email,
      draft: c.draft ?? "",
    }));

  if (rows.length === 0) {
    throw new Error("No generated drafts to export.");
  }

  const csv = Papa.unparse(rows);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `email-drafts-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

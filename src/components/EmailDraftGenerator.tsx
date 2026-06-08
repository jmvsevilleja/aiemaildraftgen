"use client";

import { useState } from "react";
import CsvUpload from "./CsvUpload";
import ContactsTable from "./ContactsTable";
import { exportDraftsCsv, parseContactsCsv } from "@/lib/csv";
import type { Contact, ContactWithDraft } from "@/lib/types";

async function generateDraft(contact: Contact): Promise<string> {
  const response = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(contact),
  });

  const data = (await response.json()) as { draft?: string; error?: string };

  if (!response.ok) {
    throw new Error(data.error ?? "Failed to generate email draft.");
  }

  if (!data.draft) {
    throw new Error("No draft returned from the server.");
  }

  return data.draft;
}

export default function EmailDraftGenerator() {
  const [contacts, setContacts] = useState<ContactWithDraft[]>([]);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isGeneratingAll, setIsGeneratingAll] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  async function handleFileSelect(file: File) {
    setUploadError(null);
    setExportError(null);

    try {
      const parsed = await parseContactsCsv(file);
      setContacts(
        parsed.map((contact) => ({
          ...contact,
          status: "idle" as const,
        })),
      );
    } catch (error) {
      setContacts([]);
      setUploadError(
        error instanceof Error ? error.message : "Failed to parse CSV file.",
      );
    }
  }

  async function generateForIndex(index: number, contact: Contact) {
    setContacts((prev) =>
      prev.map((c, i) =>
        i === index ? { ...c, status: "loading", error: undefined } : c,
      ),
    );

    try {
      const draft = await generateDraft(contact);
      setContacts((prev) =>
        prev.map((c, i) =>
          i === index
            ? { ...c, draft, status: "success", error: undefined }
            : c,
        ),
      );
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Generation failed.";
      setContacts((prev) =>
        prev.map((c, i) =>
          i === index ? { ...c, status: "error", error: message } : c,
        ),
      );
    }
  }

  async function handleGenerateOne(index: number) {
    const contact = contacts[index];
    if (!contact) return;
    await generateForIndex(index, contact);
  }

  async function handleGenerateAll() {
    setIsGeneratingAll(true);
    setExportError(null);

    const snapshot = [...contacts];
    for (let i = 0; i < snapshot.length; i++) {
      await generateForIndex(i, snapshot[i]);
    }

    setIsGeneratingAll(false);
  }

  function handleExport() {
    setExportError(null);

    try {
      exportDraftsCsv(contacts);
    } catch (error) {
      setExportError(
        error instanceof Error ? error.message : "Failed to export CSV.",
      );
    }
  }

  const generatedCount = contacts.filter((c) => c.draft).length;
  const hasContacts = contacts.length > 0;

  return (
    <div className="space-y-8">
      <CsvUpload
        onFileSelect={handleFileSelect}
        disabled={isGeneratingAll}
      />

      {uploadError && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {uploadError}
        </div>
      )}

      {hasContacts && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-slate-600">
              <span className="font-medium text-slate-900">
                {contacts.length}
              </span>{" "}
              contact{contacts.length !== 1 ? "s" : ""} loaded
              {generatedCount > 0 && (
                <>
                  {" "}
                  ·{" "}
                  <span className="font-medium text-emerald-700">
                    {generatedCount}
                  </span>{" "}
                  draft{generatedCount !== 1 ? "s" : ""} generated
                </>
              )}
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleGenerateAll}
                disabled={isGeneratingAll}
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isGeneratingAll && (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                )}
                {isGeneratingAll ? "Generating all..." : "Generate all drafts"}
              </button>

              <button
                type="button"
                onClick={handleExport}
                disabled={generatedCount === 0 || isGeneratingAll}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Export CSV
              </button>
            </div>
          </div>

          {exportError && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {exportError}
            </div>
          )}

          <ContactsTable
            contacts={contacts}
            onGenerateOne={handleGenerateOne}
            isGeneratingAll={isGeneratingAll}
          />
        </div>
      )}
    </div>
  );
}

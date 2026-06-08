"use client";

import CopyButton from "./CopyButton";
import type { ContactWithDraft } from "@/lib/types";

interface ContactsTableProps {
  contacts: ContactWithDraft[];
  onGenerateOne: (index: number) => void;
  isGeneratingAll: boolean;
}

function StatusBadge({ contact }: { contact: ContactWithDraft }) {
  if (contact.status === "loading") {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600">
        <span className="h-3 w-3 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent" />
        Generating...
      </span>
    );
  }

  if (contact.status === "error") {
    return (
      <span className="text-xs font-medium text-red-600" title={contact.error}>
        Failed
      </span>
    );
  }

  if (contact.status === "success") {
    return (
      <span className="text-xs font-medium text-emerald-600">Generated</span>
    );
  }

  return <span className="text-xs text-slate-400">Pending</span>;
}

export default function ContactsTable({
  contacts,
  onGenerateOne,
  isGeneratingAll,
}: ContactsTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Name
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Company
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Role
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Email
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Draft
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {contacts.map((contact, index) => (
              <tr key={`${contact.email}-${index}`} className="align-top">
                <td className="whitespace-nowrap px-4 py-4 text-sm font-medium text-slate-900">
                  {contact.first_name}
                </td>
                <td className="whitespace-nowrap px-4 py-4 text-sm text-slate-600">
                  {contact.company}
                </td>
                <td className="whitespace-nowrap px-4 py-4 text-sm text-slate-600">
                  {contact.role}
                </td>
                <td className="whitespace-nowrap px-4 py-4 text-sm text-slate-600">
                  {contact.email}
                </td>
                <td className="whitespace-nowrap px-4 py-4">
                  <StatusBadge contact={contact} />
                </td>
                <td className="max-w-md px-4 py-4 text-sm text-slate-700">
                  {contact.draft ? (
                    <p className="whitespace-pre-wrap leading-relaxed">
                      {contact.draft}
                    </p>
                  ) : contact.error ? (
                    <p className="text-red-600">{contact.error}</p>
                  ) : (
                    <span className="text-slate-400">—</span>
                  )}
                </td>
                <td className="whitespace-nowrap px-4 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    {contact.draft && <CopyButton text={contact.draft} />}
                    <button
                      type="button"
                      onClick={() => onGenerateOne(index)}
                      disabled={
                        contact.status === "loading" || isGeneratingAll
                      }
                      className="rounded-md bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {contact.draft ? "Regenerate" : "Generate"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import EmailDraftGenerator from "@/components/EmailDraftGenerator";

export default function Home() {
  return (
    <div className="min-h-full bg-gradient-to-b from-slate-50 to-white">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            AI Email Draft Generator
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Upload contacts, generate personalized outreach emails, and export
            your drafts.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <EmailDraftGenerator />
      </main>
    </div>
  );
}

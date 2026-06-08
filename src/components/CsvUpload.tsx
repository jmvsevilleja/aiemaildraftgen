"use client";

interface CsvUploadProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
}

export default function CsvUpload({ onFileSelect, disabled }: CsvUploadProps) {
  return (
    <div className="rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 p-8 text-center transition-colors hover:border-indigo-300 hover:bg-indigo-50/50">
      <label
        htmlFor="csv-upload"
        className={`inline-flex cursor-pointer flex-col items-center gap-3 ${disabled ? "pointer-events-none opacity-50" : ""}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            />
          </svg>
        </div>
        <div>
          <p className="text-sm font-medium text-slate-900">
            Upload a CSV file
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Required columns: first_name, company, role, email
          </p>
          <a
            href="/sample-contacts.csv"
            download="sample-contacts.csv"
            onClick={(e) => e.stopPropagation()}
            className="mt-2 inline-block text-sm font-medium text-indigo-600 hover:text-indigo-800 hover:underline"
          >
            Download sample CSV
          </a>
        </div>
        <span className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
          Choose file
        </span>
      </label>
      <input
        id="csv-upload"
        type="file"
        accept=".csv,text/csv"
        className="sr-only"
        disabled={disabled}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onFileSelect(file);
          e.target.value = "";
        }}
      />
    </div>
  );
}

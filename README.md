# AI Email Draft Generator

A simple Next.js app that uploads a CSV of contacts and generates personalized cold outreach emails using OpenAI.

## Features

- Upload CSV with `first_name`, `company`, `role`, and `email` columns
- View contacts in a table
- Generate AI-powered email drafts per contact or in bulk
- Copy individual drafts to clipboard
- Export all generated drafts as CSV
- Loading states and error handling

## Prerequisites

- Node.js 18+
- An [OpenAI API key](https://platform.openai.com/api-keys)

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Copy the example env file and add your OpenAI API key:

   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local`:

   ```
   OPENAI_API_KEY=your_openai_api_key_here
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Usage

1. Upload a CSV file with the required columns (see `sample-contacts.csv` for an example).
2. Click **Generate all drafts** or generate emails one row at a time.
3. Use **Copy** to copy an individual draft.
4. Click **Export CSV** to download all generated drafts.

## CSV Format

| Column       | Required | Description          |
| ------------ | -------- | -------------------- |
| first_name   | Yes      | Contact first name   |
| company      | Yes      | Company name         |
| role         | Yes      | Job title / role     |
| email        | Yes      | Contact email        |

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Build for production     |
| `npm run start` | Start production server  |
| `npm run lint`  | Run ESLint               |

## Project Structure

```
src/
├── app/
│   ├── api/generate/route.ts   # OpenAI email generation API
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── CsvUpload.tsx
│   ├── ContactsTable.tsx
│   ├── CopyButton.tsx
│   └── EmailDraftGenerator.tsx
└── lib/
    ├── csv.ts
    ├── prompt.ts
    └── types.ts
```

## Production

```bash
npm run build
npm run start
```

Set `OPENAI_API_KEY` in your hosting provider's environment variables (e.g. Vercel).

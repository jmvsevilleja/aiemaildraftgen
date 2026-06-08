import OpenAI from "openai";
import { NextResponse } from "next/server";
import { buildEmailPrompt } from "@/lib/prompt";
import type { Contact } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "OpenAI API key is not configured." },
        { status: 500 },
      );
    }

    const body = (await request.json()) as Partial<Contact>;
    const { first_name, company, role, email } = body;

    if (!first_name || !company || !role || !email) {
      return NextResponse.json(
        { error: "Missing required contact fields." },
        { status: 400 },
      );
    }

    const contact: Contact = { first_name, company, role, email };
    const openai = new OpenAI({ apiKey });

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a professional email copywriter. Write concise, personalized cold outreach emails.",
        },
        {
          role: "user",
          content: buildEmailPrompt(contact),
        },
      ],
      temperature: 0.7,
      max_tokens: 300,
    });

    const draft = completion.choices[0]?.message?.content?.trim();

    if (!draft) {
      return NextResponse.json(
        { error: "OpenAI returned an empty response." },
        { status: 502 },
      );
    }

    return NextResponse.json({ draft });
  } catch (error) {
    console.error("Email generation error:", error);

    const message =
      error instanceof Error ? error.message : "Failed to generate email draft.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}

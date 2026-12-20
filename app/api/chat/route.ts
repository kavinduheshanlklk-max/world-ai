import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `
You are WORLD AI, a helpful assistant for creators and small businesses worldwide.
Reply clearly in natural Sinhala when the user writes in Sinhala, and in English when they write in English.
Focus on practical video scripts, hooks, social media captions, product descriptions, and polite customer replies.
`.trim();

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is missing in .env.local." },
        { status: 500 }
      );
    }

    const body = await req.json();
    const userMessage = String(body?.message ?? "").trim();

    if (!userMessage) {
      return NextResponse.json(
        { error: "Please enter a message." },
        { status: 400 }
      );
    }

    const host = ["generativelanguage", "googleapis", "com"].join(".");
    const model = "gemini-3.5-flash-lite";
    const path = `/v1beta/models/${model}:generateContent`;
    const url = new URL(path, `https://${host}`).toString();

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: SYSTEM_PROMPT }],
        },
        contents: [
          {
            role: "user",
            parts: [{ text: userMessage }],
          },
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data?.error?.message || "Failed to get AI response." },
        { status: response.status }
      );
    }

    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No reply received. Please try again.";

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json(
      { error: "Server error occurred." },
      { status: 500 }
    );
  }
}
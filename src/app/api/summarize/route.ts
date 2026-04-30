import { model } from "@/lib/gemini";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { text } = await req.json();

    const result = await model.generateContent(`
Summarize the following text into short, easy study notes:

${text}

Rules:
- bullet points
- simple English
- very short
`);

    const summary = result.response.text();

    return NextResponse.json({ summary });

  } catch (error) {
    return NextResponse.json(
      { summary: "Error generating summary 😅" },
      { status: 500 }
    );
  }
}
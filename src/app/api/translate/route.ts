import { NextResponse } from "next/server";
import { parseTranslateRequest } from "@/lib/translate-validation";
import {
  TranslationServiceError,
  translateWithGemini,
} from "@/server/gemini";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Send a JSON object with source, target and text." },
      { status: 400 },
    );
  }

  const parsed = parseTranslateRequest(body);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  try {
    const result = await translateWithGemini(parsed.value);
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof TranslationServiceError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status },
      );
    }
    console.error("Translation request failed");
    return NextResponse.json(
      { error: "Translation could not be completed. Try again shortly." },
      { status: 502 },
    );
  }
}

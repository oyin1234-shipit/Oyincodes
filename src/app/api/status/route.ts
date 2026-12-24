import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Exposes configuration state only — never the API key or model credentials. */
export function GET() {
  return NextResponse.json({
    translation: {
      available: Boolean(process.env.GEMINI_API_KEY?.trim()),
    },
  });
}

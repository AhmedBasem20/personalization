import { NextRequest, NextResponse } from "next/server";
import { generateHeadline } from "@/lib/llm/headline-service";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const context = typeof body.context === "string" ? body.context : undefined;
    const result = await generateHeadline(context);
    return NextResponse.json(result);
  } catch (error) {
    console.error("[generate-copy] Error:", error);
    return NextResponse.json(
      { error: "Failed to generate headline" },
      { status: 500 }
    );
  }
}

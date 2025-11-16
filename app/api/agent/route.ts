import { NextResponse } from "next/server";
import { z } from "zod";
import { generateAgentResponse } from "@/lib/agent";

const requestSchema = z.object({
  prompt: z.string().min(3),
  user: z
    .object({
      name: z.string().min(1),
      email: z.string().email()
    })
    .optional()
});

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const data = requestSchema.parse(payload);
    const response = generateAgentResponse(data.prompt);

    return NextResponse.json({
      ok: true,
      response
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { ok: false, message: "Invalid request.", issues: error.issues },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { ok: false, message: "Unexpected error." },
      { status: 500 }
    );
  }
}

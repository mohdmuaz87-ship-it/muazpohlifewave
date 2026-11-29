import { NextResponse } from "next/server";
import { z } from "zod";

const bodySchema = z.object({
  email: z.string().email(),
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = bodySchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Please enter a valid email." },
        { status: 400 },
      );
    }

    // v1: accept and acknowledge. Wire to Buttondown/Formspree/Resend later.
    console.info("[newsletter] subscribe", parsed.data.email);

    return NextResponse.json({
      message: "You're on the list. Watch for weekly recruiting notes.",
    });
  } catch {
    return NextResponse.json(
      { message: "Could not subscribe right now." },
      { status: 500 },
    );
  }
}

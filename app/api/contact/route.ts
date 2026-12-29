import { NextResponse } from "next/server";
import { z } from "zod";

const contactPayloadSchema = z.object({
  name: z.string().trim().min(3).max(120),
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(10).max(5000),
  social: z.string().trim().url().max(500).optional().or(z.literal("")),
});

export async function POST(req: Request) {
  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = contactPayloadSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please check all required fields." },
      { status: 400 }
    );
  }

  const { name, email, message, social } = parsed.data;
  const formLink = process.env.GOOGLE_FORM_LINK;
  const fieldIdName = process.env.GOOGLE_FORM_FIELD_ID_NAME;
  const fieldIdEmail = process.env.GOOGLE_FORM_FIELD_ID_EMAIL;
  const fieldIdMessage = process.env.GOOGLE_FORM_FIELD_ID_MESSAGE;
  const fieldIdSocial = process.env.GOOGLE_FORM_FIELD_ID_SOCIAL;

  if (
    formLink &&
    fieldIdName &&
    fieldIdEmail &&
    fieldIdMessage &&
    fieldIdSocial
  ) {
    try {
      const params = new URLSearchParams({
        [fieldIdName]: name,
        [fieldIdEmail]: email,
        [fieldIdMessage]: message,
        [fieldIdSocial]: social || "",
      });

      await fetch(`${formLink}/formResponse?${params.toString()}`, {
        method: "POST",
      });

      return NextResponse.json({ ok: true, mode: "google_form" });
    } catch {
      return NextResponse.json(
        { ok: false, error: "Unable to submit right now. Please email directly." },
        { status: 502 }
      );
    }
  }

  return NextResponse.json({
    ok: true,
    mode: "direct",
    email: "witchayut.kgn@gmail.com",
  });
}

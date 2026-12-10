import { Resend } from "resend";
import { z } from "zod";

const payloadSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  message: z.string().trim().min(10).max(5_000),
  website: z.string().max(0).optional(),
});

const json = (body: unknown, status = 200) =>
  Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });

export async function action({ request }: { request: Request }) {
  if (request.method !== "POST") {
    return json({ ok: false, error: "method-not-allowed" }, 405);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, error: "invalid-json" }, 400);
  }

  const parsed = payloadSchema.safeParse(payload);

  if (!parsed.success) {
    return json({ ok: false, error: "invalid-payload" }, 400);
  }

  const { name, email, message, website } = parsed.data;

  if (website) {
    return json({ ok: false, error: "invalid-payload" }, 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    console.error(
      "Contact form is missing RESEND_API_KEY, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL.",
    );
    return json({ ok: false, error: "not-configured" }, 503);
  }

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `Portfolio enquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });

    if (error) {
      console.error("Resend rejected the contact email:", error);
      return json({ ok: false, error: "send-failed" }, 502);
    }

    return json({ ok: true });
  } catch (error) {
    console.error("Contact email failed:", error);
    return json({ ok: false, error: "send-failed" }, 502);
  }
}

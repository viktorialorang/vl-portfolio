import { validateContact, type ContactValues } from "@/app/_data/contact";

/**
 * Приймає повідомлення з форми й надсилає його листом через Resend.
 * Потрібні змінні середовища: RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL.
 * Без них відповідає 503, а форма показує «Your message wasn’t sent».
 */
export async function POST(request: Request) {
  let body: Partial<ContactValues>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  const values: ContactValues = {
    name: String(body.name ?? ""),
    email: String(body.email ?? ""),
    message: String(body.message ?? ""),
  };
  if (Object.keys(validateContact(values)).length > 0) {
    return Response.json({ ok: false }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    return Response.json({ ok: false }, { status: 503 });
  }

  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to,
        reply_to: email,
        subject: `Portfolio message from ${name.replace(/[\r\n]+/g, " ")}`,
        text: `${message}\n\n—\n${name}\n${email}`,
      }),
    });
    if (!response.ok) return Response.json({ ok: false }, { status: 502 });
  } catch {
    return Response.json({ ok: false }, { status: 502 });
  }

  return Response.json({ ok: true });
}

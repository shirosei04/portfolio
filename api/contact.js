const EMAIL_PATTERN = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

const clean = (value, maxLength) =>
  typeof value === "string" ? value.trim().slice(0, maxLength) : "";

const fail = (error, status) => Response.json({ error }, { status });

export const POST = async (request) => {
  const body = await request.json().catch(() => null);

  // Honeypot: people never see this field. Report success so bots don't retry.
  if (body?.extra) return Response.json({ ok: true });

  const name = clean(body?.name, 100);
  const email = clean(body?.email, 200);
  const message = clean(body?.message, 5000);
  if (!name || !message || !EMAIL_PATTERN.test(email)) {
    return fail("Invalid input", 400);
  }

  const { RESEND_API_KEY, CONTACT_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_EMAIL) {
    console.error("RESEND_API_KEY or CONTACT_EMAIL is not set");
    return fail("Could not send", 500);
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        // Resend's test sender: only delivers to the Resend account's own address
        from: "Portfolio <onboarding@resend.dev>",
        to: CONTACT_EMAIL,
        reply_to: email,
        subject: "New message from your portfolio",
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
    });
    if (!response.ok) {
      throw new Error(`${response.status} ${await response.text()}`);
    }
  } catch (error) {
    console.error("Resend request failed:", error);
    return fail("Could not send", 502);
  }

  return Response.json({ ok: true });
};

import { NextResponse } from "next/server";

export const runtime = "nodejs";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  service?: unknown;
  message?: unknown;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function asString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

/**
 * Contact endpoint.
 *
 * The form is only reported as successful when a real delivery channel accepted
 * the message. Configure one of these environment variables to enable sending:
 *
 *   RESEND_API_KEY        + CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL   (Resend)
 *   FORMSPREE_FORM_ID                                              (Formspree)
 *
 * With no provider configured the route answers 503 and the UI points the
 * visitor to the direct email address instead of pretending to succeed.
 */
export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 }
    );
  }

  const name = asString(body.name);
  const email = asString(body.email);
  const service = asString(body.service);
  const message = asString(body.message);

  const fieldErrors: Record<string, string> = {};

  if (name.length < 2) fieldErrors.name = "Please enter your full name.";
  if (!EMAIL_PATTERN.test(email)) fieldErrors.email = "Please enter a valid email address.";
  if (!service) fieldErrors.service = "Please choose a service.";
  if (message.length < 20) fieldErrors.message = "Please describe your project (20 characters minimum).";

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { ok: false, error: "Please check the highlighted fields.", fieldErrors },
      { status: 422 }
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL ?? "raqmi212.agency@gmail.com";
  const fromEmail = process.env.CONTACT_FROM_EMAIL ?? "Raqmi212 Website <onboarding@resend.dev>";
  const resendKey = process.env.RESEND_API_KEY;
  const formspreeId = process.env.FORMSPREE_FORM_ID;

  const summary = `New project enquiry — ${service}\n\nName: ${name}\nEmail: ${email}\nService: ${service}\n\nProject details:\n${message}\n`;

  try {
    if (resendKey) {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `New project enquiry — ${service}`,
          text: summary,
        }),
      });

      if (!response.ok) {
        const detail = await response.text();
        console.error("Resend delivery failed:", response.status, detail);
        return NextResponse.json(
          { ok: false, error: "We could not send your message right now. Please email us directly." },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, message: "Your message has been sent." });
    }

    if (formspreeId) {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, email, service, message }),
      });

      if (!response.ok) {
        const detail = await response.text();
        console.error("Formspree delivery failed:", response.status, detail);
        return NextResponse.json(
          { ok: false, error: "We could not send your message right now. Please email us directly." },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, message: "Your message has been sent." });
    }
  } catch (error) {
    console.error("Contact delivery error:", error);
    return NextResponse.json(
      { ok: false, error: "Network error while sending your message. Please try again." },
      { status: 502 }
    );
  }

  return NextResponse.json(
    {
      ok: false,
      unconfigured: true,
      error:
        "The contact form is not connected yet, so your message was not sent. Email us directly at raqmi212.agency@gmail.com and we will reply.",
    },
    { status: 503 }
  );
}

import { NextResponse } from "next/server";
import { sendMail } from "@/lib/mailer";
import { siteConfig } from "@/lib/site-config";

/** Deliberately loose — this catches typos, not every invalid address. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body || typeof body !== "object" || (body as Record<string, unknown>)._honey) {
    return NextResponse.json({ success: false }, { status: 400 });
  }

  const email = String((body as Record<string, unknown>).email ?? "").trim();
  if (!email || email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ success: false, error: "invalid_email" }, { status: 400 });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
    console.error("Subscribe: SMTP environment variables are not configured");
    return NextResponse.json({ success: false }, { status: 500 });
  }


  const posted = await sendMail("reply", {
    from: `"Shaz Marketing Group Website" <${process.env.SMTP_USER}>`,
    to: siteConfig.email,
    replyTo: email,
    subject: "New newsletter subscriber",
    text: `${email} subscribed to marketing tips from the website footer.`,
  });
  if (!posted.ok) {
    console.error("Subscribe: failed to send email", posted.reason, posted.error ?? "");
    return NextResponse.json({ success: false }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}

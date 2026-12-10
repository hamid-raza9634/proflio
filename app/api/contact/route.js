import { NextResponse } from "next/server";
import { sendContactEmail } from "@/lib/email";

export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const subject = String(body.subject || "").trim();
    const message = String(body.message || "").trim();
    const honeypot = String(body.website || "").trim();

    // Silently accept bot submissions without sending them.
    if (honeypot) return NextResponse.json({ ok: true });
    if (name.length < 2 || name.length > 80) return NextResponse.json({ error: "Please enter a name between 2 and 80 characters." }, { status: 400 });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    if (subject.length < 2 || subject.length > 120) return NextResponse.json({ error: "Please enter a subject between 2 and 120 characters." }, { status: 400 });
    if (message.length < 10 || message.length > 4000) return NextResponse.json({ error: "Message must be between 10 and 4,000 characters." }, { status: 400 });

    const result = await sendContactEmail({ name, email, subject, message });
    if (!result.configured) {
      return NextResponse.json({ error: "Email delivery is not configured yet. Please use the direct email link instead." }, { status: 503 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unable to send your message right now. Please try again later." }, { status: 500 });
  }
}

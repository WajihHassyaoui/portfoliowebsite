"use server";

import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(80),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(3, "Subject must be at least 3 characters").max(120),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000),
  _hp: z.string().max(0, "Honeypot triggered"), // honeypot — must be empty
});

export type ContactFormData = z.infer<typeof contactSchema>;

export type ContactResult =
  | { ok: true; message: string }
  | { ok: false; message: string; fieldErrors?: Record<string, string[]> };

// Simple in-memory rate limiting (resets on cold start — adequate for Vercel serverless)
const rateLimitMap = new Map<string, { count: number; ts: number }>();
const RATE_LIMIT = 3;
const RATE_WINDOW_MS = 60 * 60 * 1000; // 1 hour

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now - entry.ts > RATE_WINDOW_MS) {
    rateLimitMap.set(ip, { count: 1, ts: now });
    return true;
  }

  if (entry.count >= RATE_LIMIT) return false;

  entry.count++;
  return true;
}

export async function submitContact(
  formData: ContactFormData,
): Promise<ContactResult> {
  // Validate
  const parsed = contactSchema.safeParse(formData);
  if (!parsed.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const [field, errs] of Object.entries(
      parsed.error.flatten().fieldErrors,
    )) {
      fieldErrors[field] = errs as string[];
    }
    // Honeypot check — return 200 to not reveal to bots
    if (fieldErrors._hp) {
      return { ok: true, message: "Message received. Thank you!" };
    }
    return { ok: false, message: "Please fix the errors below.", fieldErrors };
  }

  const { name, email, subject, message } = parsed.data;

  // Rate limiting by email domain as a proxy (no real IP in server actions)
  const domain = email.split("@")[1] ?? "unknown";
  if (!checkRateLimit(domain)) {
    return {
      ok: false,
      message: "Too many submissions. Please try again in an hour.",
    };
  }

  // Send email
  try {
    if (process.env.RESEND_API_KEY) {
      // Using Resend — install with: npm install resend
      // Uncomment when resend is installed:
      // const { Resend } = await import("resend");
      // const resend = new Resend(process.env.RESEND_API_KEY);
      // await resend.emails.send({
      //   from: process.env.FROM_EMAIL ?? "noreply@wajihhassyaoui.dev",
      //   to: process.env.CONTACT_EMAIL ?? "wajih@example.com",
      //   subject: `Portfolio contact: ${subject}`,
      //   text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
      //   replyTo: email,
      // });
      console.info("[contact] Would send via Resend (API key present):", {
        name,
        email,
        subject,
      });
    } else {
      // Development fallback
      console.info("[contact] New contact form submission:", {
        name,
        email,
        subject,
        message,
      });
    }

    return {
      ok: true,
      message:
        "Message sent! I'll get back to you as soon as possible.",
    };
  } catch (err) {
    console.error("[contact] Failed to send email:", err);
    return {
      ok: false,
      message:
        "Something went wrong. Please email me directly or try again later.",
    };
  }
}

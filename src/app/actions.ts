"use server";

import { site } from "@/data/site";
import { contactEmailHtml } from "@/lib/contact-email";
import { Resend } from "resend";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(2, "Please tell me your name."),
  email: z.email("Please enter a valid email address."),
  message: z
    .string()
    .trim()
    .min(10, "Tell me a bit more, a few words is enough.")
    .max(4000, "That's longer than this form can take, email me directly."),
  // Honeypot: a real person never fills a hidden field.
  company: z.string().max(0).optional(),
});

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "message", string>>;
  /** Echoed back so a failed submit doesn't wipe what the visitor typed. */
  values?: Record<"name" | "email" | "message", string>;
};

/** What visitors see for any delivery problem - the real reason is logged. */
const SEND_FAILED = `That didn't go through. You can email me directly at ${site.email}.`;

export async function sendMessage(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const values = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  const parsed = schema.safeParse({
    ...values,
    company: formData.get("company"),
  });

  if (!parsed.success) {
    const errors: ContactState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (field === "name" || field === "email" || field === "message") {
        errors[field] ??= issue.message;
      }
    }

    // A filled honeypot gets the success screen and goes nowhere.
    if (Object.keys(errors).length === 0) {
      return { status: "success" };
    }

    return { status: "error", errors, values };
  }

  const { name, email, message } = parsed.data;
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    // Not configured: tell the visitor how to reach me, tell the logs why.
    console.error("Contact form: RESEND_API_KEY is not set.");
    return { status: "error", message: SEND_FAILED, values };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      // Sent *from* the domain (so it authenticates), but replies go to the
      // visitor - hitting reply in your inbox answers them directly.
      from: process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>",
      to: process.env.CONTACT_TO ?? site.email,
      replyTo: email,
      subject: `Portfolio: ${name}`,
      html: contactEmailHtml({ name, email, message }),
      // Plain-text alternative for clients that don't render HTML.
      text: `From: ${name} <${email}>\n\n${message}`,
    });

    if (error) {
      console.error("Resend rejected the message:", error);
      return { status: "error", message: SEND_FAILED, values };
    }

    return { status: "success" };
  } catch (error) {
    console.error("Contact form failed:", error);
    return { status: "error", message: SEND_FAILED, values };
  }
}

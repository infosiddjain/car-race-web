"use server";

import { contactTopics, site } from "../lib/site";

const ENDPOINT = "https://hub-form.vercel.app/api/f/ggChNirojXcj";

export type ContactField = "name" | "email" | "message";
export type ContactResult = { ok: true } | { ok: false; error: string; field?: ContactField };

const FIELDS: ContactField[] = ["name", "email", "message"];
const failed = (error: string, field?: ContactField): ContactResult => ({ ok: false, error, field });

/** Anyone can call this directly, so everything is checked again here. */
export async function sendContact(formData: FormData): Promise<ContactResult> {
  const text = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value.trim() : "";
  };
  // Hidden from people. Only bots fill it in, and they are told it worked.
  if (text("contact_ref")) return { ok: true };

  const name = text("name");
  const email = text("email");
  const message = text("message");
  const topic = contactTopics.find((t) => t === text("topic")) ?? contactTopics[0];
  if (!name || name.length > 80) return failed("Enter your name, up to 80 characters.", "name");
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return failed("Enter a valid email address so we can reply.", "email");
  }
  if (message.length < 10 || message.length > 4000) {
    return failed("Write a message of 10 to 4000 characters.", "message");
  }

  const fallback = `Your message was not sent. Try again, or email ${site.supportEmail}.`;
  const key = process.env.HUB;
  if (!key) {
    console.error("Contact form: the HUB environment variable is not set.");
    return failed(fallback);
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({ name, email, topic, message, app: site.name }),
      signal: AbortSignal.timeout(10_000),
    });
    const data: { ok?: boolean; code?: string; error?: string; field?: string } = await res.json();
    if (res.ok && data.ok) return { ok: true };
    console.error("Contact form: HubForm answered", res.status, data.code);
    // Only problems with what the visitor typed are worth showing; the rest are ours.
    const field = FIELDS.find((f) => f === data.field);
    return field && data.error ? failed(data.error, field) : failed(fallback);
  } catch (error) {
    console.error("Contact form: request failed", error instanceof Error ? error.name : error);
    return failed(fallback);
  }
}

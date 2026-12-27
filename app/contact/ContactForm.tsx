"use client";

import { useCallback, useState, useTransition } from "react";
import { sendContact, type ContactField, type ContactResult } from "../actions/contact";
import { Toast, type ToastMessage } from "../components/Toast";
import { contactTopics, site } from "../lib/site";

const fieldClass =
  "mt-2 w-full rounded-xl border border-line bg-bg px-4 py-3 text-ink placeholder:text-dim outline-none transition-colors focus:border-primary aria-invalid:border-primary";

export function ContactForm() {
  const [pending, startTransition] = useTransition();
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [problem, setProblem] = useState<{ field: ContactField; error: string } | null>(null);
  const closeToast = useCallback(() => setToast(null), []);

  // Not <form action>: React would clear the fields even when sending fails.
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (pending) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    setProblem(null);
    setToast(null);
    startTransition(async () => {
      let result: ContactResult;
      try {
        result = await sendContact(data);
      } catch {
        result = { ok: false, error: `Check your connection and try again, or email ${site.supportEmail}.` };
      }
      if (result.ok) {
        form.reset();
        setToast({ id: Date.now(), ok: true, title: "Message sent", body: "Thanks. We usually reply within a few days." });
        return;
      }
      setToast({ id: Date.now(), ok: false, title: "Message not sent", body: result.error });
      if (result.field) {
        setProblem({ field: result.field, error: result.error });
        form.querySelector<HTMLElement>(`[name="${result.field}"]`)?.focus();
      }
    });
  };

  const invalid = (field: ContactField) =>
    problem?.field === field ? { "aria-invalid": true, "aria-describedby": `${field}-error` } : {};
  const errorText = (field: ContactField) =>
    problem?.field === field ? (
      <span id={`${field}-error`} className="mt-1.5 block text-sm text-primary-text">
        {problem.error}
      </span>
    ) : null;

  return (
    <>
      <form onSubmit={onSubmit} className="relative rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <h2 className="text-xl font-bold">Send a message</h2>
        <p className="mt-1 text-sm text-dim">It comes straight to our inbox. We use your email only to reply.</p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <label className="block text-sm font-medium">
            Your name
            <input name="name" className={fieldClass} required maxLength={80} autoComplete="name" placeholder="Alex" {...invalid("name")} />
            {errorText("name")}
          </label>
          <label className="block text-sm font-medium">
            Email
            <input name="email" type="email" className={fieldClass} required maxLength={254} autoComplete="email" placeholder="alex@example.com" {...invalid("email")} />
            {errorText("email")}
          </label>
        </div>

        <label className="mt-5 block text-sm font-medium">
          Topic
          <select name="topic" className={fieldClass}>
            {contactTopics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>

        <label className="mt-5 block text-sm font-medium">
          Message
          <textarea
            name="message"
            className={`${fieldClass} min-h-36 resize-y`}
            required
            minLength={10}
            maxLength={4000}
            placeholder="Tell us what's on your mind. For bugs, include your phone model and what happened."
            {...invalid("message")}
          />
          {errorText("message")}
        </label>

        <div className="absolute -left-[9999px]" aria-hidden>
          <label>
            Leave this empty
            <input name="contact_ref" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <button
          type="submit"
          aria-disabled={pending}
          className="mt-6 w-full cursor-pointer rounded-xl bg-primary px-6 py-3.5 font-semibold text-white transition-colors hover:bg-primary-hover aria-disabled:cursor-default aria-disabled:opacity-60 sm:w-auto"
        >
          {pending ? "Sending..." : "Send message"}
        </button>
      </form>
      <Toast toast={toast} onClose={closeToast} />
    </>
  );
}

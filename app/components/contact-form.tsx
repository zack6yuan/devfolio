"use client";

import { useState, type FormEvent } from "react";
import { formEndpoint, mailto } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";
type Errors = Partial<Record<"name" | "email", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const labels: Record<Status, string> = {
  idle: "Send message",
  sending: "Sending…",
  sent: "Message sent",
  error: "Try again",
};

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const name = (data.name ?? "").trim();
    const email = (data.email ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = "Please add your name.";
    if (!email) next.email = "Please add your email.";
    else if (!EMAIL_RE.test(email)) next.email = "That email doesn’t look right.";
    setErrors(next);
    if (Object.keys(next).length) {
      form.querySelector<HTMLElement>(next.name ? "[name=name]" : "[name=email]")?.focus();
      return;
    }

    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch(formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          message: (data.message ?? "").trim(),
          _subject: `Hello from ${name}`,
          _gotcha: data._gotcha ?? "",
        }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as {
          errors?: { message?: string }[];
        };
        throw new Error(body.errors?.[0]?.message || "Your message couldn’t be sent.");
      }
      setStatus("sent");
      form.reset();
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <label className="field" data-invalid={errors.name ? "" : undefined}>
        Name
        <input
          name="name"
          autoComplete="name"
          placeholder="Your name"
          required
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "err-name" : undefined}
        />
        {errors.name && (
          <span id="err-name" className="field-error">
            {errors.name}
          </span>
        )}
      </label>

      <label className="field" data-invalid={errors.email ? "" : undefined}>
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          required
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "err-email" : undefined}
        />
        {errors.email && (
          <span id="err-email" className="field-error">
            {errors.email}
          </span>
        )}
      </label>

      <label className="field">
        Message
        <textarea name="message" rows={3} placeholder="What are you building?" />
      </label>

      {/* Honeypot: hidden from people, tempting to bots. */}
      <div className="honeypot" aria-hidden="true">
        <label>
          Leave this empty
          <input name="_gotcha" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button
        type="submit"
        className="btn-send"
        data-status={status}
        disabled={status === "sending"}
      >
        <span>{labels[status]}</span>
        <span aria-hidden="true">{status === "sent" ? "✓" : "↗"}</span>
      </button>

      <p className="form-note" role="status" aria-live="polite">
        {status === "sent" && "Thanks, I’ll get back to you soon."}
        {status === "error" && (
          <>
            {serverError} You can also <a href={mailto}>email me directly</a>.
          </>
        )}
      </p>
    </form>
  );
}

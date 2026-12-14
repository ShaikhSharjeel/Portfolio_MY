"use client";

import { useState } from "react";
import { Caveat } from "next/font/google";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import { site } from "@/data/site";

const hand = Caveat({ subsets: ["latin"], weight: ["500"], display: "swap" });

const INK = "#1E2B22";
const TERRA = "#B8451F";
const TERRA_SOFT = "#FF6A45";
const SECTION = "#EEF1E3";
const ERR = "#B42318";

type Fields = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(f.email.trim()))
    e.email = "Please enter a valid email address.";
  if (f.message.trim().length < 10)
    e.message = "Your message should be at least 10 characters.";
  return e;
}

/**
 * This site has no backend, so a valid message opens the visitor's email app with the
 * message pre-filled, addressed to site.email. Nothing is sent or stored by this page.
 */
export function ContactForm() {
  const [fields, setFields] = useState<Fields>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  function onChange(key: keyof Fields, value: string) {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
    if (status !== "idle") setStatus("idle");
  }

  function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus("error");
      return;
    }
    try {
      const subject = encodeURIComponent(
        `Portfolio enquiry from ${fields.name.trim()}`,
      );
      const body = encodeURIComponent(
        `${fields.message.trim()}\n\n— ${fields.name.trim()} (${fields.email.trim()})`,
      );
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const input =
    "w-full rounded-xl border border-[#1E2B22]/15 bg-white/70 px-4 py-3 text-base text-[#1E2B22] placeholder:text-[#5B6B60]/70 transition focus:border-[#B8451F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6A45]/25 aria-[invalid=true]:border-[#B42318]";
  const label =
    "mb-2 flex items-center gap-2 text-sm font-medium text-[#1E2B22]";
  const num = "font-mono text-[11px]";

  const anchor = "absolute h-1.5 w-1.5 border";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-label="Contact form"
      className="group relative space-y-5 rounded-3xl border border-[#1E2B22]/10 bg-white/60 p-6 backdrop-blur sm:p-8"
    >
      {/* design-tool selection box while the form has focus */}
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-1.5 rounded-[28px] border border-dashed opacity-0 transition-opacity duration-300 group-focus-within:opacity-100"
        style={{ borderColor: TERRA_SOFT }}
      >
        {[
          "-left-[3px] -top-[3px]",
          "-right-[3px] -top-[3px]",
          "-bottom-[3px] -left-[3px]",
          "-bottom-[3px] -right-[3px]",
        ].map((pos) => (
          <span
            key={pos}
            className={`${anchor} ${pos}`}
            style={{ borderColor: TERRA_SOFT, background: SECTION }}
          />
        ))}
      </span>

      <div>
        <label htmlFor="name" className={label}>
          <span className={num} style={{ color: TERRA }}>
            01
          </span>
          Name
        </label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          value={fields.name}
          onChange={(e) => onChange("name", e.target.value)}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-err" : undefined}
          className={input}
          placeholder="Your name"
        />
        {errors.name ? (
          <p id="name-err" className="mt-1.5 text-sm" style={{ color: ERR }}>
            {errors.name}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="email" className={label}>
          <span className={num} style={{ color: TERRA }}>
            02
          </span>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={fields.email}
          onChange={(e) => onChange("email", e.target.value)}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-err" : undefined}
          className={input}
          placeholder="you@company.com"
        />
        {errors.email ? (
          <p id="email-err" className="mt-1.5 text-sm" style={{ color: ERR }}>
            {errors.email}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="message" className={label}>
          <span className={num} style={{ color: TERRA }}>
            03
          </span>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={fields.message}
          onChange={(e) => onChange("message", e.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-err" : undefined}
          className={`${input} resize-y`}
          placeholder="Tell me about your project or role…"
        />
        {errors.message ? (
          <p id="message-err" className="mt-1.5 text-sm" style={{ color: ERR }}>
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="submit"
          className="group/btn inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1E2B22] px-7 font-medium text-[#F1EFE2] transition duration-300 hover:bg-[#B8451F] sm:w-auto"
        >
          <Send
            size={16}
            aria-hidden
            className="transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
          />
          Send Message
        </button>
        <span
          aria-hidden
          className={`${hand.className} hidden -rotate-2 text-2xl sm:inline`}
          style={{ color: TERRA }}
        >
          opens your email app
        </span>
      </div>

      <div aria-live="polite" className="min-h-6 text-sm">
        {status === "success" ? (
          <p className="flex items-start gap-2 text-emerald-700">
            <CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden />
            Your email app should open with the message ready to send. If it
            doesn&apos;t, write to {site.email}.
          </p>
        ) : null}
        {status === "error" ? (
          <p className="flex items-start gap-2" style={{ color: ERR }}>
            <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden />
            Please fix the highlighted fields and try again.
          </p>
        ) : null}
      </div>
    </form>
  );
}
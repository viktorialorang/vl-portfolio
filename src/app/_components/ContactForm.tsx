"use client";

import { useRef, useState, type ChangeEvent, type FormEvent, type MouseEvent } from "react";
import { Button } from "@/components/Button";
import { FormField } from "@/components/FormField";
import {
  messageMaxLength,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactValues,
} from "../_data/contact";

const empty: ContactValues = { name: "", email: "", message: "" };
const fieldOrder: ContactField[] = ["name", "email", "message"];
const labels: Record<ContactField, string> = { name: "Name", email: "Email", message: "Message" };

type Status = "idle" | "sending" | "success" | "failed";

/**
 * Форма контакту. Помилки з'являються після натискання Send message: підсумок над формою
 * (фокус переходить на нього) і текст біля поля. Введене не зникає ні за помилки перевірки,
 * ні за збою надсилання. Повідомлення йде на `/api/contact`.
 */
export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const summaryRef = useRef<HTMLDivElement>(null);
  const sending = useRef(false);

  const errorFields = fieldOrder.filter((field) => errors[field]);

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  function focusField(event: MouseEvent<HTMLAnchorElement>, field: ContactField) {
    event.preventDefault();
    document.getElementById(`contact-${field}`)?.focus();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;

    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus("idle");
      // Підсумок з'являється після рендера, тож фокус ставимо в наступному кадрі.
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    sending.current = true;
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error("send failed");
      setValues(empty);
      setStatus("success");
    } catch {
      setStatus("failed");
    } finally {
      sending.current = false;
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex w-full max-w-prose flex-col items-start gap-6">
      {errorFields.length > 0 && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="flex w-full flex-col gap-2 rounded-control border border-danger bg-surface p-4 text-danger focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <h3 className="text-body font-semibold">Check the highlighted fields</h3>
          <ul className="flex flex-col gap-1 text-body">
            {errorFields.map((field) => (
              <li key={field}>
                <a href={`#contact-${field}`} onClick={(event) => focusField(event, field)} className="underline">
                  {labels[field]}: {errors[field]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <FormField
        label={labels.name}
        id="contact-name"
        name="name"
        autoComplete="name"
        required
        value={values.name}
        onChange={handleChange}
        error={Boolean(errors.name)}
        errorText={errors.name}
      />
      <FormField
        label={labels.email}
        id="contact-email"
        type="email"
        name="email"
        autoComplete="email"
        required
        value={values.email}
        onChange={handleChange}
        error={Boolean(errors.email)}
        errorText={errors.email}
      />
      <FormField
        multiline
        label={labels.message}
        id="contact-message"
        name="message"
        required
        value={values.message}
        onChange={handleChange}
        error={Boolean(errors.message)}
        errorText={errors.message}
        aria-describedby="contact-message-hint"
      />
      <p id="contact-message-hint" className="-mt-4 text-caption text-ink-muted">
        Up to {messageMaxLength.toLocaleString("en-US")} characters.
      </p>

      <div className="flex flex-col items-start gap-2">
        <Button type="submit" arrow disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </Button>
        <p className="text-caption text-ink-muted">I’ll reply to the email address you enter.</p>
      </div>

      <div role="status" className="w-full">
        {status === "success" && (
          <p className="text-body text-ink">Thanks for getting in touch. I’ve received your message and will reply by email.</p>
        )}
      </div>
      {status === "failed" && (
        <p role="alert" className="text-body text-danger">
          Your message wasn’t sent. Your text is still here. Try again.
        </p>
      )}
    </form>
  );
}

"use client";

import type { FormEvent } from "react";
import { Button } from "@/components/Button";
import { FormField } from "@/components/FormField";
import { Textarea } from "@/components/Textarea";

/**
 * Форма контакту без сервера: натискання відкриває поштовий клієнт із готовим листом на `email`.
 * Без `email` кнопка вимкнена.
 */
export function ContactForm({ email }: { email: string }) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email) return;

    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const from = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = `Portfolio message from ${name}`;
    const body = `${message}\n\n—\n${name}\n${from}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col items-start gap-6">
      <FormField label="Name" name="name" autoComplete="name" required />
      <FormField label="Email address" type="email" name="email" autoComplete="email" required />
      <Textarea label="Message" name="message" required />
      <Button
        type="submit"
        arrow
        disabled={!email}
        disabledReason={email ? undefined : "Sending is coming soon."}
      >
        Send
      </Button>
      {email && <p className="text-caption text-ink-muted">This opens your email app with the message ready to send.</p>}
    </form>
  );
}

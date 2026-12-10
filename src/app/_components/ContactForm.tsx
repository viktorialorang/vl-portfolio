"use client";

import { useActionState, useEffect, useRef, type FormEvent, type MouseEvent } from "react";
import { Button } from "@/components/Button";
import { FormField } from "@/components/FormField";
import { submitContact } from "../_actions/contact";
import { initialContactState, messageMaxLength, type ContactField } from "../_data/contact";

const fieldOrder: ContactField[] = ["name", "email", "message"];
const labels: Record<ContactField, string> = { name: "Name", email: "Email", message: "Message" };

/**
 * Форма контакту на Server Action. Помилки з'являються після натискання Send message:
 * зведення над формою (фокус переходить на нього) і текст біля поля. Введене не зникає.
 * Листа поки не надсилає: дія лише перевіряє поля.
 */
export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initialContactState);
  const summaryRef = useRef<HTMLDivElement>(null);

  const errorFields = fieldOrder.filter((field) => state.errors[field]);

  // Новий стан приходить після кожного надсилання: якщо є помилки, фокус іде на зведення.
  useEffect(() => {
    if (errorFields.length > 0) summaryRef.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  function focusField(event: MouseEvent<HTMLAnchorElement>, field: ContactField) {
    event.preventDefault();
    document.getElementById(`contact-${field}`)?.focus();
  }

  // Повторне надсилання під час очікування скасовуємо.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (pending) event.preventDefault();
  }

  return (
    <div className="flex w-full flex-col gap-4">
      <div role="status">
        {state.status === "success" && (
          <p className="text-body text-ink">Thanks for getting in touch. I’ve received your message and will reply by email.</p>
        )}
      </div>

      {state.status !== "success" && (
        <form
          action={formAction}
          onSubmit={handleSubmit}
          noValidate
          className="flex w-full flex-col items-start gap-4"
        >
          {errorFields.length > 0 && (
            <div
              ref={summaryRef}
              tabIndex={-1}
              className="flex w-full flex-col gap-2 rounded-control border border-danger bg-surface p-4 text-danger focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <h3 className="text-body font-semibold">Check the highlighted fields</h3>
              <ul className="flex flex-col gap-1 text-body">
                {errorFields.map((field) => (
                  <li key={field}>
                    <a href={`#contact-${field}`} onClick={(event) => focusField(event, field)} className="underline">
                      {state.errors[field]}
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
            defaultValue={state.values.name}
            error={Boolean(state.errors.name)}
            errorText={state.errors.name}
          />
          <FormField
            label={labels.email}
            id="contact-email"
            type="email"
            name="email"
            autoComplete="email"
            defaultValue={state.values.email}
            error={Boolean(state.errors.email)}
            errorText={state.errors.email}
          />
          <FormField
            multiline
            rows={4}
            label={labels.message}
            id="contact-message"
            name="message"
            defaultValue={state.values.message}
            error={Boolean(state.errors.message)}
            errorText={state.errors.message}
            aria-describedby={state.errors.message ? undefined : "contact-message-hint"}
          />
          {!state.errors.message && (
            <p id="contact-message-hint" className="-mt-2 text-caption text-ink-muted">
              Up to {messageMaxLength.toLocaleString("en-US")} characters.
            </p>
          )}

          {/* Пастка для ботів: не видно, без Tab, приховано від скрінрідерів. */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-reference-code">Не заповнюйте це поле</label>
            <input id="contact-reference-code" name="reference_code" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <div className="flex w-full flex-col items-start gap-2">
            <Button type="submit" fullWidthMobile disabled={pending}>
              {pending ? "Sending…" : "Send message"}
            </Button>
            <p className="text-caption text-ink-muted">I’ll reply to the email address you enter.</p>
          </div>

          {state.status === "failed" && (
            <p className="text-body text-danger">Your message wasn’t sent. Your text is still here. Try again.</p>
          )}
        </form>
      )}
    </div>
  );
}

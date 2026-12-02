import { useId, type ComponentPropsWithoutRef } from "react";

export type TextareaProps = Omit<ComponentPropsWithoutRef<"textarea">, "className"> & {
  /** Підпис над полем. */
  label: string;
  /** Показати помилку. Працює разом з `errorText`. */
  error?: boolean;
  /** Що не так і як виправити. Без тексту стан помилки не показується. */
  errorText?: string;
  /** Поле недоступне. */
  disabled?: boolean;
  /** Початкове значення некерованого поля. */
  defaultValue?: string;
};

// Ті самі стилі, що й у FormField: поле повідомлення має виглядати як решта полів форми.
const textareaBase =
  "w-full resize-y rounded-control border bg-surface px-4 py-3 text-control font-normal text-ink transition-colors placeholder:text-ink-muted focus-visible:outline-1 focus-visible:outline-offset-0 focus-visible:outline-accent disabled:cursor-not-allowed disabled:resize-none disabled:bg-accent-soft disabled:text-ink-muted";

const textareaStates = {
  normal: "border-ink-muted enabled:hover:border-ink enabled:focus:border-accent",
  invalid: "border-danger",
};

function ErrorIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      className="size-4 shrink-0"
    >
      <circle cx="8" cy="8" r="6.5" />
      <path d="M8 4.75v4M8 11.25v.01" />
    </svg>
  );
}

/** Багаторядкове поле з підписом і повідомленням про помилку. */
export function Textarea({
  label,
  error = false,
  errorText,
  disabled = false,
  rows = 6,
  id,
  "aria-describedby": describedBy,
  ...textareaProps
}: TextareaProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const errorId = `${fieldId}-error`;
  const invalid = error && Boolean(errorText) && !disabled;

  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={fieldId} className="text-body font-medium text-ink">
        {label}
      </label>
      <textarea
        {...textareaProps}
        id={fieldId}
        rows={rows}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        aria-describedby={[describedBy, invalid ? errorId : undefined].filter(Boolean).join(" ") || undefined}
        className={`${textareaBase} ${invalid ? textareaStates.invalid : textareaStates.normal}`}
      />
      {invalid && (
        <p id={errorId} className="flex items-start gap-2 text-caption text-danger">
          <ErrorIcon />
          <span>{errorText}</span>
        </p>
      )}
    </div>
  );
}

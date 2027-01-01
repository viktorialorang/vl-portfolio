import { useId, type ComponentPropsWithoutRef } from "react";

export type FormFieldProps = Omit<ComponentPropsWithoutRef<"input">, "className" | "type" | "size"> & {
  /** Багаторядкове поле (для повідомлення). Тоді `type` не діє. */
  multiline?: boolean;
  /** Висота багаторядкового поля в рядках. */
  rows?: number;
  /** Візуально прихований префікс перед текстом помилки, його читають екранні читачі. У шведській версії передай переклад. */
  errorPrefix?: string;
  /** Підпис над полем. */
  label: string;
  /** Вид текстового поля: впливає на клавіатуру телефона й автозаповнення. */
  type?: "text" | "email" | "tel" | "url";
  /** Показати помилку. Працює разом з `errorText`. */
  error?: boolean;
  /** Що не так і як виправити. Без тексту стан помилки не показується. */
  errorText?: string;
  /** Поле недоступне. */
  disabled?: boolean;
  /** Початкове значення некерованого поля. */
  defaultValue?: string;
};

// text-control дає 16 px: з меншим шрифтом iPhone збільшує сторінку, коли поле отримує фокус.
const inputBase =
  "w-full rounded-control border bg-surface px-4 py-3 text-control font-normal text-ink outline-0 outline-offset-0 outline-accent transition-[color,background-color,border-color,outline-width] duration-200 placeholder:text-ink-muted focus-visible:outline-1 enabled:active:bg-accent-soft disabled:cursor-not-allowed disabled:bg-accent-soft disabled:text-ink-muted";

// Фокус: межа 1 px і контур 1 px впритул виглядають як одна лінія 2 px, а поле не зсувається.
const inputStates = {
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

/** Текстове поле (один рядок або багаторядкове) з підписом і повідомленням про помилку. */
export function FormField({
  label,
  type = "text",
  error = false,
  errorText,
  disabled = false,
  multiline = false,
  rows = 6,
  errorPrefix = "Error:",
  id,
  "aria-describedby": describedBy,
  ...inputProps
}: FormFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  // Вимкнене поле не можна виправити, тому помилку на ньому не показуємо.
  const invalid = error && Boolean(errorText) && !disabled;
  const fieldProps = {
    id: inputId,
    disabled,
    "aria-invalid": invalid || undefined,
    "aria-describedby": [describedBy, invalid ? errorId : undefined].filter(Boolean).join(" ") || undefined,
    className: `${inputBase} ${multiline ? "resize-y disabled:resize-none " : ""}${invalid ? inputStates.invalid : inputStates.normal}`,
  };

  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={inputId} className="text-body font-medium text-ink">
        {label}
      </label>
      {multiline ? (
        <textarea
          {...(inputProps as ComponentPropsWithoutRef<"textarea">)}
          {...fieldProps}
          rows={rows}
        />
      ) : (
        <input {...inputProps} {...fieldProps} type={type} />
      )}
      {invalid && (
        <p id={errorId} className="flex items-start gap-2 text-caption text-danger">
          <ErrorIcon />
          <span>
            <span className="sr-only">{errorPrefix} </span>
            {errorText}
          </span>
        </p>
      )}
    </div>
  );
}

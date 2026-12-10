// Тексти й правила форми контакту. Спільні для форми в браузері та серверної дії.

export const messageMaxLength = 1000;

/** `company` необовʼязкове; `message` підписане на сайті як «Tell me about the role». */
export type ContactField = "name" | "email" | "company" | "message";
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const contactErrorText = {
  name: "Enter your name.",
  emailEmpty: "Enter your email address.",
  emailFormat: "Enter your email address in this format: name@example.com.",
  messageEmpty: "Enter your message.",
  messageTooLong: "Keep your message to 1,000 characters or fewer.",
} as const;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Стан форми між викликами Server Action: що ввели, що не так і чим закінчилось. */
export type ContactState = {
  status: "idle" | "success" | "failed";
  values: ContactValues;
  errors: ContactErrors;
};

export const initialContactState: ContactState = {
  status: "idle",
  values: { name: "", email: "", company: "", message: "" },
  errors: {},
};

/** Перевіряє поля форми. Порожній результат означає, що все гаразд. */
export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) errors.name = contactErrorText.name;

  if (!email) errors.email = contactErrorText.emailEmpty;
  else if (!emailPattern.test(email)) errors.email = contactErrorText.emailFormat;

  if (!message) errors.message = contactErrorText.messageEmpty;
  else if (message.length > messageMaxLength) errors.message = contactErrorText.messageTooLong;

  return errors;
}

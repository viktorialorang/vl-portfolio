"use server";

import { Resend } from "resend";
import { validateContact, type ContactState, type ContactValues } from "../_data/contact";

/** Назва поля-пастки для ботів. Нейтральна, щоб браузер не підставив туди дані автозаповненням. */
const trapName = "reference_code";

function text(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

/** Пише помилку в лог сервера (термінал dev-сервера, логи Vercel). Ключ вирізаємо, якщо він туди потрапив. */
function logSendError(reason: string) {
  console.error(`Contact form: ${reason.replace(/\bre_[\w-]+/g, "re_***")}`);
}

/**
 * Надсилає заявку листом через Resend. `true` лише тоді, коли Resend прийняв лист.
 * Будь-яка помилка (немає ключа, виняток, `error` у відповіді) дає `false`.
 */
async function sendEmail(values: ContactValues) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      logSendError("RESEND_API_KEY is not set, message not sent.");
      return false;
    }

    const name = values.name.trim();
    const email = values.email.trim();
    const company = values.company.trim();
    const message = values.message.trim();

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: "Портфоліо <onboarding@resend.dev>",
      // Пошта акаунта Resend: тестовий відправник доставляє лише на неї.
      to: "viktoria.lorang@gmail.com",
      replyTo: email,
      subject: `Заявка з сайту від ${name.replace(/[\r\n]+/g, " ")}`,
      text: [
        `Імʼя: ${name}`,
        `Пошта: ${email}`,
        ...(company ? [`Компанія: ${company}`] : []),
        "",
        "Повідомлення:",
        message,
      ].join("\n"),
    });

    if (error) {
      logSendError(`Resend error ${error.name}: ${error.message}`);
      return false;
    }
    return true;
  } catch (error) {
    logSendError(`send failed: ${error instanceof Error ? error.message : String(error)}`);
    return false;
  }
}

/**
 * Дія форми контакту. Перевіряє поля (пробіли з країв ігноруються) і повертає введені значення
 * разом з помилками, щоб форма їх не втратила. Успіх лише після того, як Resend прийняв лист.
 */
export async function submitContact(_previous: ContactState, formData: FormData): Promise<ContactState> {
  const values: ContactValues = {
    name: text(formData, "name"),
    email: text(formData, "email"),
    company: text(formData, "company"),
    message: text(formData, "message"),
  };

  // Пастка заповнена: відповідаємо як на успіх, але нічого не робимо.
  if (text(formData, trapName) !== "") {
    return { status: "success", values: { name: "", email: "", company: "", message: "" }, errors: {} };
  }

  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) {
    return { status: "idle", values, errors };
  }

  if (!(await sendEmail(values))) {
    return { status: "failed", values, errors: {} };
  }

  return { status: "success", values: { name: "", email: "", company: "", message: "" }, errors: {} };
}

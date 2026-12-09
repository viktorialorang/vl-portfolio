"use server";

import { validateContact, type ContactState, type ContactValues } from "../_data/contact";

/** Назва поля-пастки для ботів. Нейтральна, щоб браузер не підставив туди дані автозаповненням. */
const trapName = "reference_code";

function text(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

/**
 * Дія форми контакту. Перевіряє поля (пробіли з країв ігноруються) і повертає введені значення
 * разом з помилками, щоб форма їх не втратила. Листа поки не надсилає.
 */
export async function submitContact(_previous: ContactState, formData: FormData): Promise<ContactState> {
  const values: ContactValues = {
    name: text(formData, "name"),
    email: text(formData, "email"),
    message: text(formData, "message"),
  };

  // Пастка заповнена: відповідаємо як на успіх, але нічого не робимо.
  if (text(formData, trapName) !== "") {
    return { status: "success", values: { name: "", email: "", message: "" }, errors: {} };
  }

  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) {
    return { status: "idle", values, errors };
  }

  // Тут буде надсилання листа (наступний крок).
  return { status: "success", values: { name: "", email: "", message: "" }, errors: {} };
}

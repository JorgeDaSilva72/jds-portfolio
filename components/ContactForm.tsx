"use client";

import { useState, type FormEvent } from "react";
import { email, type dictionary } from "@/content/site";

type Labels = (typeof dictionary)["fr"]["contact"];

export default function ContactForm({ t }: { t: Labels }) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setStatus("sending");
    try {
      // Netlify Forms : le formulaire est déclaré dans public/__forms.html.
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      setStatus(response.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") return <p className="form-message" role="status">{t.success}</p>;

  return (
    <form name="contact" className="form" onSubmit={onSubmit}>
      <input type="hidden" name="form-name" value="contact" />
      <p className="hidden">
        <label>
          Ne pas remplir <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <label>
        {t.name}
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        {t.email}
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        {t.message}
        <textarea name="message" rows={6} required />
      </label>
      <button className="button" type="submit" disabled={status === "sending"}>
        {status === "sending" ? t.sending : t.send}
      </button>
      {status === "error" && (
        <p className="form-message" role="alert">
          {t.error} <a href={`mailto:${email}`}>{email}</a>
        </p>
      )}
    </form>
  );
}

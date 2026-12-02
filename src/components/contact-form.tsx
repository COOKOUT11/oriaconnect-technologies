"use client";

import type { FormEvent } from "react";
import type { Dictionary } from "@/lib/i18n";

type ContactFormProps = {
  dictionary: Dictionary;
};

export function ContactForm({ dictionary }: ContactFormProps) {
  const { common, contact } = dictionary;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const subject = `${contact.subject}: ${formData.get("subject")}`;
    const body = [
      `${contact.name}: ${formData.get("name")}`,
      `${contact.company}: ${formData.get("company") || common.emptyValue}`,
      `${contact.email}: ${formData.get("email")}`,
      `${contact.phone}: ${formData.get("phone") || common.emptyValue}`,
      "",
      `${contact.message}:`,
      formData.get("message"),
    ].join("\n");

    window.location.href = `mailto:${common.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label
          htmlFor="contact-name"
          className="block text-sm font-semibold text-primary"
        >
          {contact.name} <span className="text-secondary">{common.required}</span>
          <input
            id="contact-name"
            required
            name="name"
            autoComplete="name"
            placeholder={contact.namePlaceholder}
            className="contact-field mt-2"
          />
        </label>
        <label
          htmlFor="contact-company"
          className="block text-sm font-semibold text-primary"
        >
          {contact.company}
          <input
            id="contact-company"
            name="company"
            autoComplete="organization"
            placeholder={contact.companyPlaceholder}
            className="contact-field mt-2"
          />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label
          htmlFor="contact-email"
          className="block text-sm font-semibold text-primary"
        >
          {contact.email} <span className="text-secondary">{common.required}</span>
          <input
            id="contact-email"
            required
            type="email"
            name="email"
            autoComplete="email"
            placeholder={contact.emailPlaceholder}
            className="contact-field mt-2"
          />
        </label>
        <label
          htmlFor="contact-phone"
          className="block text-sm font-semibold text-primary"
        >
          {contact.phone}
          <input
            id="contact-phone"
            type="tel"
            name="phone"
            autoComplete="tel"
            placeholder={contact.phonePlaceholder}
            className="contact-field mt-2"
          />
        </label>
      </div>
      <label
        htmlFor="contact-subject"
        className="block text-sm font-semibold text-primary"
      >
        {contact.subject}
        <select
          id="contact-subject"
          name="subject"
          defaultValue={contact.subjectOptions[0]}
          className="contact-field mt-2"
        >
          {contact.subjectOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>
      <label
        htmlFor="contact-message"
        className="block text-sm font-semibold text-primary"
      >
        {contact.message} <span className="text-secondary">{common.required}</span>
        <textarea
          id="contact-message"
          required
          name="message"
          rows={5}
          placeholder={contact.messagePlaceholder}
          className="contact-field mt-2 resize-y"
        />
      </label>
      <button
        type="submit"
        className="inline-flex items-center gap-3 rounded-md bg-secondary px-7 py-4 text-sm font-bold text-on-primary shadow-md transition hover:-translate-y-0.5 hover:bg-secondary-hover"
      >
        {contact.send}
        <svg
          viewBox="0 0 20 20"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path d="M3 10h13M10 4l6 6-6 6" />
        </svg>
      </button>
      <p className="text-xs leading-5 text-muted">{contact.requiredNote}</p>
    </form>
  );
}

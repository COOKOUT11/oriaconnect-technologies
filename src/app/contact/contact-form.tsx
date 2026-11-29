"use client";

import type { FormEvent } from "react";

export default function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const subject = `Demande de contact - ${formData.get("name")}`;
    const body = [
      `Nom : ${formData.get("name")}`,
      `Entreprise : ${formData.get("company") || "Non précisée"}`,
      `E-mail : ${formData.get("email")}`,
      `Téléphone : ${formData.get("phone") || "Non précisé"}`,
      `Sujet : ${formData.get("subject")}`,
      "",
      "Message :",
      formData.get("message"),
    ].join("\n");

    window.location.href = `mailto:contact@oriaconnect.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-[#07182f]">
          Nom complet <span className="text-[#ed7b1f]">*</span>
          <input
            required
            name="name"
            autoComplete="name"
            placeholder="Votre nom"
            className="contact-field mt-2"
          />
        </label>
        <label className="block text-sm font-semibold text-[#07182f]">
          Entreprise
          <input
            name="company"
            autoComplete="organization"
            placeholder="Nom de votre entreprise"
            className="contact-field mt-2"
          />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-[#07182f]">
          Adresse e-mail <span className="text-[#ed7b1f]">*</span>
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            placeholder="vous@entreprise.com"
            className="contact-field mt-2"
          />
        </label>
        <label className="block text-sm font-semibold text-[#07182f]">
          Téléphone
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            placeholder="+225 00 00 00 00 00"
            className="contact-field mt-2"
          />
        </label>
      </div>
      <label className="block text-sm font-semibold text-[#07182f]">
        Sujet de votre demande
        <select name="subject" defaultValue="Demande de devis" className="contact-field mt-2">
          <option>Demande de devis</option>
          <option>Réseaux informatiques</option>
          <option>Wi-Fi entreprise</option>
          <option>Fibre optique</option>
          <option>Cybersécurité</option>
          <option>Autre demande</option>
        </select>
      </label>
      <label className="block text-sm font-semibold text-[#07182f]">
        Votre message <span className="text-[#ed7b1f]">*</span>
        <textarea
          required
          name="message"
          rows={5}
          placeholder="Parlez-nous de votre projet..."
          className="contact-field mt-2 resize-y"
        />
      </label>
      <button
        type="submit"
        className="inline-flex items-center gap-3 rounded-md bg-[#ff8a24] px-7 py-4 text-sm font-bold text-[#07182f] transition hover:-translate-y-0.5 hover:bg-orange-300"
      >
        Envoyer ma demande
        <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M3 10h13M10 4l6 6-6 6" />
        </svg>
      </button>
      <p className="text-xs leading-5 text-slate-500">
        Votre application de messagerie s’ouvrira pour envoyer votre demande.
      </p>
    </form>
  );
}

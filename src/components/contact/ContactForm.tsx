"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { contactSchema, type ContactFormValues } from "@/lib/contactSchema";

const serviceOptions = [
  "Crop Monitoring & NDVI Mapping",
  "Drone Spraying",
  "Aerial Photography / Videography",
  "Industrial Inspection",
  "Site Surveillance",
  "Custom / Other",
];

export function ContactForm() {
  const params = useSearchParams();
  const preselect = params.get("service") ?? "";
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      industry:
        preselect === "agriculture" ||
        preselect === "photography" ||
        preselect === "surveillance"
          ? preselect
          : undefined,
    },
  });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="glass gradient-border flex h-full flex-col items-center justify-center rounded-3xl p-10 text-center"
      >
        <CheckCircle2 className="h-12 w-12 text-emerald-brand" aria-hidden="true" />
        <h3 className="mt-4 text-xl font-bold">Message Sent!</h3>
        <p className="mt-2 max-w-sm text-sm opacity-70">
          Thank you for reaching out. Our team will get back to you within one
          business day.
        </p>
      </div>
    );
  }

  const inputClass =
    "glass mt-1.5 w-full rounded-2xl px-4 py-2.5 text-sm placeholder:opacity-40";
  const errorClass = "mt-1 text-xs text-red-500";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Contact form"
      className="glass gradient-border grid gap-4 rounded-3xl p-6 sm:grid-cols-2 sm:p-8"
    >
      <div>
        <label htmlFor="name" className="text-sm font-semibold">
          Name
        </label>
        <input
          id="name"
          autoComplete="name"
          placeholder="Your full name"
          aria-invalid={!!errors.name}
          {...register("name")}
          className={inputClass}
        />
        {errors.name && <p className={errorClass} role="alert">{errors.name.message}</p>}
      </div>

      <div>
        <label htmlFor="company" className="text-sm font-semibold">
          Company
        </label>
        <input
          id="company"
          autoComplete="organization"
          placeholder="Company or farm name"
          aria-invalid={!!errors.company}
          {...register("company")}
          className={inputClass}
        />
        {errors.company && <p className={errorClass} role="alert">{errors.company.message}</p>}
      </div>

      <div>
        <label htmlFor="phone" className="text-sm font-semibold">
          Phone
        </label>
        <input
          id="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+91 98765 43210"
          aria-invalid={!!errors.phone}
          {...register("phone")}
          className={inputClass}
        />
        {errors.phone && <p className={errorClass} role="alert">{errors.phone.message}</p>}
      </div>

      <div>
        <label htmlFor="email" className="text-sm font-semibold">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          aria-invalid={!!errors.email}
          {...register("email")}
          className={inputClass}
        />
        {errors.email && <p className={errorClass} role="alert">{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="industry" className="text-sm font-semibold">
          Industry
        </label>
        <select
          id="industry"
          aria-invalid={!!errors.industry}
          {...register("industry")}
          className={inputClass}
          defaultValue=""
        >
          <option value="" disabled>
            Select industry
          </option>
          <option value="agriculture">Agriculture</option>
          <option value="photography">Photography & Media</option>
          <option value="surveillance">Industrial / Surveillance</option>
          <option value="other">Other</option>
        </select>
        {errors.industry && <p className={errorClass} role="alert">{errors.industry.message}</p>}
      </div>

      <div>
        <label htmlFor="location" className="text-sm font-semibold">
          Location
        </label>
        <input
          id="location"
          placeholder="City / District, State"
          aria-invalid={!!errors.location}
          {...register("location")}
          className={inputClass}
        />
        {errors.location && <p className={errorClass} role="alert">{errors.location.message}</p>}
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="service" className="text-sm font-semibold">
          Service
        </label>
        <select
          id="service"
          aria-invalid={!!errors.service}
          {...register("service")}
          className={inputClass}
          defaultValue=""
        >
          <option value="" disabled>
            Select a service
          </option>
          {serviceOptions.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        {errors.service && <p className={errorClass} role="alert">{errors.service.message}</p>}
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="message" className="text-sm font-semibold">
          Message
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder="Tell us about your project, land size, timelines…"
          aria-invalid={!!errors.message}
          {...register("message")}
          className={inputClass}
        />
        {errors.message && <p className={errorClass} role="alert">{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-electric to-cyan-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-electric/30 transition hover:scale-[1.02] disabled:opacity-60"
      >
        {isSubmitting ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="h-4 w-4" aria-hidden="true" />
        )}
        {isSubmitting ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}

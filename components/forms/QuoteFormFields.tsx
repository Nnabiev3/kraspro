"use client";

import { useId, useState, type FormEvent } from "react";
import { otherService, quoteSchema } from "@/lib/validators";

type Props = {
  options: { slug: string; label: string }[];
  phone: string;
  sourcePage: string;
};

const fieldClass = "mt-1 w-full rounded-lg border border-control bg-canvas px-3 py-2 text-white placeholder:text-muted";
const submissionError = "We could not submit your request. Please try again.";
type FieldErrors = Record<string, string[] | undefined>;

export default function QuoteFormFields({ options, phone, sourcePage }: Props) {
  const formId = useId();
  const fieldId = (field: string) => `${formId}-${field}`;
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setStatus("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const parsed = quoteSchema.safeParse(Object.fromEntries(data));
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      setErrors(fieldErrors);
      form.querySelector<HTMLElement>(Object.keys(fieldErrors).map(name => `[name="${name}"]`).join(","))?.focus();
      return;
    }

    setErrors({});
    setPending(true);
    try {
      const response = await fetch("/api/quote", { method: "POST", body: data });
      const result: { message?: string; fieldErrors?: FieldErrors } = await response.json();
      if (!response.ok) {
        if (result.fieldErrors) setErrors(result.fieldErrors);
        setStatus(result.message || submissionError);
        return;
      }
      form.reset();
      setStatus(result.message || "Your request was submitted.");
    } catch {
      setStatus(submissionError);
    } finally {
      setPending(false);
    }
  }

  function error(name: string) {
    const message = errors[name]?.[0];
    return message ? <p id={fieldId(`${name}-error`)} className="mt-1 text-sm font-semibold text-white">{message}</p> : null;
  }

  function attributes(name: string) {
    return {
      id: fieldId(name),
      name,
      className: fieldClass,
      required: true,
      "aria-invalid": Boolean(errors[name]),
      "aria-describedby": errors[name] ? fieldId(`${name}-error`) : undefined,
    };
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      {sourcePage && <input type="hidden" name="sourcePage" value={sourcePage} />}
      <div className="grid gap-4 min-[360px]:grid-cols-2">
        <div className="min-w-0">
          <label htmlFor={fieldId("name")}>Name</label>
          <input {...attributes("name")} autoComplete="name" maxLength={100} />
          {error("name")}
        </div>
        <div className="min-w-0">
          <label htmlFor={fieldId("phone")}>Phone</label>
          <input {...attributes("phone")} type="tel" autoComplete="tel" maxLength={30} />
          {error("phone")}
        </div>
      </div>
      <div>
        <label htmlFor={fieldId("email")}>Email</label>
        <input {...attributes("email")} type="email" autoComplete="email" maxLength={254} />
        {error("email")}
      </div>
      <div>
        <label htmlFor={fieldId("service")}>What can we help with?</label>
        <select {...attributes("service")} defaultValue="">
          <option value="" disabled>Select a service</option>
          {options.map(({ slug, label }) => <option key={slug} value={slug}>{label}</option>)}
          <option value={otherService}>Other</option>
        </select>
        {error("service")}
      </div>
      <div>
        <label htmlFor={fieldId("description")}>Project details</label>
        <textarea {...attributes("description")} rows={5} maxLength={5000} placeholder="Tell us about your project, timing and town." />
        {error("description")}
      </div>
      <div className="absolute -left-[10000px]" aria-hidden="true">
        <label htmlFor={fieldId("company_website")}>Company website</label>
        <input id={fieldId("company_website")} name="company_website" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" disabled={pending} className="button-primary min-h-12 rounded-full px-6 py-3 font-semibold transition-colors disabled:opacity-60">
        {pending ? "Sending…" : "Send Project Details"}
      </button>
      {phone && <p>Prefer to talk? Call <a className="underline underline-offset-4" href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a></p>}
      <p role="status" aria-live="polite" hidden={!status}>{status}</p>
    </form>
  );
}

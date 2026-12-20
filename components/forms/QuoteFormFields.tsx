"use client";

import { formatPhoneDisplay, phoneHref } from "@/lib/phone";
import { ChevronLeft } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { otherService, quoteSchema } from "@/lib/validators";

type Props = {
  options: { slug: string; label: string }[];
  phone: string;
  sourcePage: string;
  defaultService?: string;
};

const fieldClass = "mt-1 w-full rounded-lg border border-control bg-canvas px-3 py-2 text-ink placeholder:text-muted";
const submissionError = "We could not submit your request. Please try again.";
type FieldErrors = Record<string, string[] | undefined>;
const projectStepSchema = quoteSchema.pick({ service: true, description: true });

export default function QuoteFormFields({ options, phone, sourcePage, defaultService = "" }: Props) {
  const formId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const serviceRef = useRef<HTMLSelectElement>(null);
  const nextFocus = useRef<{ field: string; scroll: boolean } | null>(null);
  const [step, setStep] = useState(1);
  const fieldId = (field: string) => `${formId}-${field}`;
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const target = nextFocus.current;
    if (!target) return;
    nextFocus.current = null;
    const form = formRef.current;
    if (target.scroll) {
      form?.closest(".quote-card")?.scrollIntoView({ block: "start", behavior: "instant" });
    }
    form?.querySelector<HTMLElement>(`[name="${target.field}"]`)?.focus({ preventScroll: target.scroll });
  }, [errors, step]);

  useEffect(() => {
    const select = serviceRef.current;
    if (!defaultService || !select) return;
    const choices = Array.from(select.options);
    if (!choices.some(({ value }) => value === defaultService)) return;

    // Keep the shared placeholder in server HTML; select the service in the browser.
    const previousValue = select.value;
    for (const option of choices) option.defaultSelected = option.value === defaultService;
    select.value = previousValue || defaultService;
  }, [defaultService]);

  function changeStep(next: number, field = next === 1 ? "service" : "name") {
    nextFocus.current = { field, scroll: true };
    setStep(next);
  }

  function showErrors(fieldErrors: FieldErrors, stepped: boolean) {
    if (stepped && (fieldErrors.service || fieldErrors.description)) {
      changeStep(1, fieldErrors.service ? "service" : "description");
    } else {
      const field = Object.keys(fieldErrors)[0];
      if (field) nextFocus.current = { field, scroll: false };
    }
    setErrors(fieldErrors);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setStatus("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = Object.fromEntries(data);
    const stepped = window.matchMedia("(width < 768px)").matches;
    if (stepped && step === 1) {
      const project = projectStepSchema.safeParse(values);
      if (project.success) {
        setErrors({});
        changeStep(2);
      } else {
        const fieldErrors = project.error.flatten().fieldErrors;
        nextFocus.current = { field: fieldErrors.service ? "service" : "description", scroll: false };
        setErrors(fieldErrors);
      }
      return;
    }
    const parsed = quoteSchema.safeParse(values);
    if (!parsed.success) {
      showErrors(parsed.error.flatten().fieldErrors, stepped);
      return;
    }

    setErrors({});
    setPending(true);
    try {
      const response = await fetch("/api/quote", { method: "POST", body: data });
      const result: { message?: string; fieldErrors?: FieldErrors } = await response.json();
      if (!response.ok) {
        if (result.fieldErrors) showErrors(result.fieldErrors, stepped);
        setStatus(result.message || submissionError);
        return;
      }
      form.reset();
      setStep(1);
      setStatus(result.message || "Your request was submitted.");
    } catch {
      setStatus(submissionError);
    } finally {
      setPending(false);
    }
  }

  function error(name: string) {
    const message = errors[name]?.[0];
    return message ? <p id={fieldId(`${name}-error`)} className="mt-1 text-sm font-semibold text-ink">{message}</p> : null;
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
    <form method="post" action="/api/quote" encType="multipart/form-data" ref={formRef} onSubmit={submit} noValidate className="space-y-4 quote-visit-form" data-mobile-quote-step={step}>
      <div hidden className="quote-step-only">
        <p role="status" className="text-sm font-normal text-muted">Step {step} of 2</p>
        <div aria-hidden="true" className="mt-2 grid grid-cols-2 gap-2">
          <span className="h-1 rounded-full bg-action" />
          <span className={`h-1 rounded-full ${step === 2 ? "bg-action" : "bg-line"}`} />
        </div>
      </div>
      {sourcePage && <input type="hidden" name="sourcePage" value={sourcePage} />}
      <div data-quote-fields="contact" className="quote-contact-fields grid gap-4 min-[360px]:grid-cols-2">
        <div className="min-w-0">
          <label htmlFor={fieldId("name")}>Name</label>
          <input {...attributes("name")} autoComplete="name" enterKeyHint="next" maxLength={100} />
          {error("name")}
        </div>
        <div className="min-w-0">
          <label htmlFor={fieldId("phone")}>Phone</label>
          <input {...attributes("phone")} type="tel" inputMode="tel" autoComplete="tel" enterKeyHint="next" maxLength={30} />
          {error("phone")}
        </div>
      </div>
      <div data-quote-fields="contact">
        <label htmlFor={fieldId("email")}>Email</label>
        <input {...attributes("email")} type="email" autoComplete="email" enterKeyHint="send" maxLength={254} />
        {error("email")}
      </div>
      <div data-quote-fields="project">
        <label htmlFor={fieldId("service")}>What can we help with?</label>
        <select {...attributes("service")} ref={serviceRef} defaultValue="">
          <option value="" disabled>Select a service</option>
          {options.map(({ slug, label }) => <option key={slug} value={slug}>{label}</option>)}
          <option value={otherService}>Other</option>
        </select>
        {error("service")}
      </div>
      <div data-quote-fields="project">
        <label htmlFor={fieldId("description")}>Project details</label>
        <textarea {...attributes("description")} rows={5} enterKeyHint="next"
          maxLength={5000} placeholder="Tell us about your project, timing and town." />
        {error("description")}
      </div>
      <div className="absolute -left-[10000px]" aria-hidden="true">
        <label htmlFor={fieldId("company_website")}>Company website</label>
        <input id={fieldId("company_website")} name="company_website" tabIndex={-1} autoComplete="off" />
      </div>
      {step === 1 && <button type="submit" hidden className="quote-step-only quote-continue button-primary min-h-12 rounded-full px-6 py-3 font-semibold">Continue</button>}
      <button data-quote-fields="contact" type="submit" disabled={pending} className="button-primary min-h-12 rounded-full px-6 py-3 font-semibold transition-colors disabled:opacity-60">
        {pending ? "Sending:" : <><span className="md:hidden">Request a Visit</span><span className="hidden md:inline">Send Project Details</span></>}
      </button>
      {step === 2 && <button type="button" hidden disabled={pending} onClick={() => changeStep(1)} className="quote-step-only quote-visit-back font-semibold">
        <ChevronLeft aria-hidden="true" className="size-4" /> Back
      </button>}
      {phone && <p data-quote-fields="contact">Prefer to talk? Call <a className="underline underline-offset-4" href={phoneHref(phone)}>{formatPhoneDisplay(phone)}</a></p>}
      <p role="status" aria-live="polite" hidden={!status}>{status}</p>
    </form>
  );
}

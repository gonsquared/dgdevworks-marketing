"use client";

import { useId, useState, type FormEvent } from "react";
import clsx from "clsx";
import { Button } from "@/components/ui/Button";
import { submitContactForm, type ContactFormFailureReason } from "@/lib/discord";
import { tours } from "@/data/tours";

type Status = "idle" | "loading" | "success" | "error";

interface FormErrors {
  name?: string;
  email?: string;
  when?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 200;
const MAX_MESSAGE_LENGTH = 3000;
const MAX_WHEN_LENGTH = 100;
const EMPTY_VALUES = { name: "", email: "", message: "", trip: "", when: "", travellers: "" };
const TRAVELLER_COUNTS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"];
const SUCCESS_MESSAGE = "Salamat! Your enquiry is in. A trip planner will reply within one working day.";

function friendlyErrorMessage(reason: ContactFormFailureReason) {
  switch (reason) {
    case "rate-limited":
      return "We're receiving a lot of enquiries right now. Try again in a few minutes, or email us directly.";
    case "placeholder":
    case "invalid":
    case "network":
    default:
      return "Your enquiry didn't send. Try again, or email us directly.";
  }
}

function validate(values: typeof EMPTY_VALUES): FormErrors {
  const errors: FormErrors = {};

  const name = values.name.trim();
  if (!name) {
    errors.name = "Please enter your name.";
  } else if (name.length > MAX_NAME_LENGTH) {
    errors.name = "Name is too long.";
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = "Please enter your email.";
  } else if (email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (values.when.trim().length > MAX_WHEN_LENGTH) {
    errors.when = "Keep this short, e.g. \"late March, 7 nights\". Add details in your message.";
  }

  const message = values.message.trim();
  if (!message) {
    errors.message = "Tell us a little about the trip you have in mind.";
  } else if (message.length > MAX_MESSAGE_LENGTH) {
    errors.message = "Message is too long. Please keep it under 3000 characters.";
  }

  return errors;
}

/**
 * Contact form: client-side validation, loading/success/error states,
 * hidden honeypot field (spam deterrent per docs/api-contract.md security
 * note), and a client-side-only POST to the Discord webhook (no backend).
 */
export function ContactForm() {
  const formId = useId();
  const [values, setValues] = useState(EMPTY_VALUES);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Honeypot tripped — drop the submission without alerting the bot (still
    // shows the normal success state to the user), but log a dev-visible
    // warning: hidden fields with common names like "company" are a known
    // false-positive source from browser/password-manager autofill, and on
    // a static site with no backend fallback a dropped-but-legitimate lead
    // is otherwise unrecoverable and invisible.
    if (honeypot.trim().length > 0) {
      if (process.env.NODE_ENV !== "production") {
        console.warn(
          "[Lakbay Kaagapay] Contact form honeypot field was non-empty — submission was dropped as " +
            "suspected spam. If this was a false positive (e.g. browser/password-manager autofill), " +
            "the message was NOT sent."
        );
      }
      setStatus("success");
      setStatusMessage(SUCCESS_MESSAGE);
      return;
    }

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setStatus("loading");
    setStatusMessage("");

    const result = await submitContactForm({
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
      trip: values.trip,
      when: values.when.trim(),
      travellers: values.travellers,
    });

    if (result.ok) {
      setStatus("success");
      setStatusMessage(SUCCESS_MESSAGE);
      setValues(EMPTY_VALUES);
    } else {
      setStatus("error");
      setStatusMessage(friendlyErrorMessage(result.reason));
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5" aria-describedby={`${formId}-status`}>
      <div>
        <label htmlFor={`${formId}-name`} className="text-ui text-text-primary">
          Name
        </label>
        <input
          id={`${formId}-name`}
          name="name"
          type="text"
          autoComplete="name"
          required
          value={values.name}
          onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? `${formId}-name-error` : undefined}
          className={clsx(
            "mt-1.5 w-full rounded-lg border bg-surface px-3.5 py-2.5 text-body text-text-primary",
            errors.name ? "border-error" : "border-border"
          )}
        />
        {errors.name && (
          <p id={`${formId}-name-error`} className="text-ui text-error mt-1.5">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={`${formId}-email`} className="text-ui text-text-primary">
          Email
        </label>
        <input
          id={`${formId}-email`}
          name="email"
          type="email"
          autoComplete="email"
          required
          value={values.email}
          onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? `${formId}-email-error` : undefined}
          className={clsx(
            "mt-1.5 w-full rounded-lg border bg-surface px-3.5 py-2.5 text-body text-text-primary",
            errors.email ? "border-error" : "border-border"
          )}
        />
        {errors.email && (
          <p id={`${formId}-email-error`} className="text-ui text-error mt-1.5">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={`${formId}-trip`} className="text-ui text-text-primary">
          Which trip interests you? <span className="font-normal text-text-tertiary">(optional)</span>
        </label>
        <select
          id={`${formId}-trip`}
          name="trip"
          value={values.trip}
          onChange={(e) => setValues((v) => ({ ...v, trip: e.target.value }))}
          className="mt-1.5 w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-body text-text-primary"
        >
          <option value="">Not sure yet</option>
          {tours.map((tour) => (
            <option key={tour.slug} value={tour.title}>
              {tour.title}
            </option>
          ))}
          <option value="Custom trip">A custom trip</option>
        </select>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${formId}-when`} className="text-ui text-text-primary">
            When? <span className="font-normal text-text-tertiary">(optional)</span>
          </label>
          <input
            id={`${formId}-when`}
            name="when"
            type="text"
            placeholder="e.g. late March, 7 nights"
            maxLength={MAX_WHEN_LENGTH}
            value={values.when}
            onChange={(e) => setValues((v) => ({ ...v, when: e.target.value }))}
            aria-invalid={Boolean(errors.when)}
            aria-describedby={errors.when ? `${formId}-when-error` : undefined}
            className={clsx(
              "mt-1.5 w-full rounded-lg border bg-surface px-3.5 py-2.5 text-body text-text-primary placeholder:text-text-tertiary",
              errors.when ? "border-error" : "border-border"
            )}
          />
          {errors.when && (
            <p id={`${formId}-when-error`} className="text-ui text-error mt-1.5">
              {errors.when}
            </p>
          )}
        </div>
        <div>
          <label htmlFor={`${formId}-travellers`} className="text-ui text-text-primary">
            Travellers <span className="font-normal text-text-tertiary">(optional)</span>
          </label>
          <select
            id={`${formId}-travellers`}
            name="travellers"
            value={values.travellers}
            onChange={(e) => setValues((v) => ({ ...v, travellers: e.target.value }))}
            className="mt-1.5 w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-body text-text-primary"
          >
            <option value="">Choose</option>
            {TRAVELLER_COUNTS.map((count) => (
              <option key={count} value={count}>
                {count}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`${formId}-message`} className="text-ui text-text-primary">
          Tell us about the trip
        </label>
        <textarea
          id={`${formId}-message`}
          name="message"
          rows={5}
          required
          value={values.message}
          onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${formId}-message-error` : undefined}
          className={clsx(
            "mt-1.5 w-full rounded-lg border bg-surface px-3.5 py-2.5 text-body text-text-primary",
            errors.message ? "border-error" : "border-border"
          )}
        />
        {errors.message && (
          <p id={`${formId}-message-error`} className="text-ui text-error mt-1.5">
            {errors.message}
          </p>
        )}
      </div>

      {/* Honeypot — hidden from sighted users and not reachable by keyboard tab order;
          a filled value indicates a bot. Not a real field, so no visible label is needed. */}
      <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor={`${formId}-company`}>Company</label>
        <input
          id={`${formId}-company`}
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <Button type="submit" variant="solid" size="lg" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Send my enquiry"}
      </Button>

      <div id={`${formId}-status`} role="status" aria-live="polite">
        {status === "success" && <p className="text-ui text-success">{statusMessage}</p>}
        {status === "error" && <p className="text-ui text-error">{statusMessage}</p>}
      </div>
    </form>
  );
}

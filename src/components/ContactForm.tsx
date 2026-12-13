"use client";

import { useId, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import clsx from "clsx";
import { Button } from "@/components/ui/Button";
import { tours } from "@/data/tours";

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
const SUCCESS_MESSAGE =
  "Salamat! Your enquiry looks good. This is a portfolio demo, so nothing was sent, but on a live site it would be on its way to a trip planner.";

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
 * Contact form: client-side validation and an accessible success state.
 * This is a portfolio build, so a valid enquiry is never sent anywhere; the
 * form confirms it locally and resets.
 */
export function ContactForm({ initialTrip = "" }: { initialTrip?: string }) {
  const formId = useId();
  const [values, setValues] = useState({ ...EMPTY_VALUES, trip: initialTrip });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    setSubmitted(true);
    setValues(EMPTY_VALUES);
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

      <Button type="submit" variant="solid" size="lg">
        Send my enquiry
      </Button>

      <div id={`${formId}-status`} role="status" aria-live="polite">
        {submitted && <p className="text-ui text-success">{SUCCESS_MESSAGE}</p>}
      </div>
    </form>
  );
}

/**
 * ContactForm with the trip preselected from `?trip=<tour slug>`, which tour
 * pages link to. Reads the query string, so render it inside <Suspense>
 * (the static export prerenders the fallback).
 */
export function ContactFormFromQuery() {
  const slug = useSearchParams().get("trip");
  const initialTrip = tours.find((tour) => tour.slug === slug)?.title ?? "";
  return <ContactForm key={initialTrip} initialTrip={initialTrip} />;
}

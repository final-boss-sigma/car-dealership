'use client';

import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  contactFormSchema,
  initialContactFormValues,
  type ContactFormValues
} from "@/lib/contact";
import { vehicles } from "@/lib/vehicles";

const vehicleOptions = [
  { value: "", label: "Select a vehicle (optional)" },
  ...vehicles.map((vehicle) => ({
    value: `${vehicle.year} ${vehicle.name}`,
    label: `${vehicle.year} ${vehicle.name}`
  })),
  { value: "Undecided", label: "I'm exploring options" }
];

type Status = "idle" | "loading" | "success" | "error";

type FieldErrors = Partial<Record<keyof ContactFormValues, string>>;

type SubmissionState = {
  status: Status;
  message: string | null;
};

export default function ContactForm() {
  const [formValues, setFormValues] = useState<ContactFormValues>({
    ...initialContactFormValues
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({ status: "idle", message: null });

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name as keyof ContactFormValues]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmission({ status: "idle", message: null });

    const result = contactFormSchema.safeParse(formValues);
    if (!result.success) {
      const newErrors: FieldErrors = {};
      for (const issue of result.error.issues) {
        const fieldName = issue.path[0] as keyof typeof initialContactFormValues;
        if (fieldName) {
          newErrors[fieldName] = issue.message;
        }
      }
      setFieldErrors(newErrors);
      setSubmission({ status: "error", message: "Please correct the highlighted fields." });
      return;
    }

    try {
      setSubmission({ status: "loading", message: null });
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(result.data)
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);

        if (payload?.errors) {
          const apiErrors: FieldErrors = {};
          Object.entries(payload.errors).forEach(([key, messages]) => {
            if (Array.isArray(messages) && messages.length > 0) {
              apiErrors[key as keyof ContactFormValues] = messages[0] as string;
            }
          });
          setFieldErrors(apiErrors);
        }

        throw new Error(payload?.message || "Something went wrong.");
      }

      setFormValues({ ...initialContactFormValues });
      setFieldErrors({});
      setSubmission({ status: "success", message: "Thanks! We'll be in touch shortly." });
    } catch (error) {
      setSubmission({
        status: "error",
        message:
          error instanceof Error ? error.message : "We couldn't submit your request. Please try again."
      });
    }
  };

  const isLoading = submission.status === "loading";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-3xl bg-white p-6 shadow-card"
      aria-describedby="contact-status"
    >
      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={formValues.name}
            onChange={handleChange}
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-brand"
          />
          {fieldErrors.name ? (
            <p className="mt-2 text-sm text-red-600" role="alert">
              {fieldErrors.name}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={formValues.email}
            onChange={handleChange}
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-brand"
          />
          {fieldErrors.email ? (
            <p className="mt-2 text-sm text-red-600" role="alert">
              {fieldErrors.email}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-slate-700">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={formValues.phone}
            onChange={handleChange}
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-brand"
          />
          {fieldErrors.phone ? (
            <p className="mt-2 text-sm text-red-600" role="alert">
              {fieldErrors.phone}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="vehicleInterest" className="block text-sm font-medium text-slate-700">
            Vehicle Interest
          </label>
          <select
            id="vehicleInterest"
            name="vehicleInterest"
            value={formValues.vehicleInterest}
            onChange={handleChange}
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-brand"
          >
            {vehicleOptions.map((option) => (
              <option key={option.value || "placeholder"} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {fieldErrors.vehicleInterest ? (
            <p className="mt-2 text-sm text-red-600" role="alert">
              {fieldErrors.vehicleInterest}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-slate-700">
            How can we help?
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            value={formValues.message}
            onChange={handleChange}
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-brand"
          />
          {fieldErrors.message ? (
            <p className="mt-2 text-sm text-red-600" role="alert">
              {fieldErrors.message}
            </p>
          ) : null}
        </div>
      </div>
      <div className="space-y-3">
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex w-full items-center justify-center rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-light disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isLoading ? "Sending..." : "Submit"}
        </button>
        <p
          id="contact-status"
          className={`text-sm ${
            submission.status === "success"
              ? "text-emerald-500"
              : submission.status === "error"
                ? "text-red-600"
                : "text-slate-500"
          }`}
          aria-live="polite"
        >
          {submission.message}
        </p>
      </div>
    </form>
  );
}

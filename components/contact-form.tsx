"use client";

import { useState, type FormEvent } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { site } from "@/lib/site";

const FORM_ID = "myewvvzz";

export function ContactForm() {
  const [state, handleSubmit] = useForm(FORM_ID);
  const [localError, setLocalError] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (name.length < 2) {
      event.preventDefault();
      setLocalError("Enter your name.");
      return;
    }

    if (message.length < 10) {
      event.preventDefault();
      setLocalError("Add a few sentences so I know how to help.");
      return;
    }

    setLocalError(null);
    void handleSubmit(event);
  }

  if (state.succeeded) {
    return (
      <p role="status" className="text-sm leading-6 font-medium text-navy">
        I have the note. If you do not hear back soon, call {site.phoneDisplay}.
      </p>
    );
  }

  const formErrors = state.errors?.getFormErrors() ?? [];

  return (
    <form className="relative space-y-5" onSubmit={onSubmit}>
      <input
        type="hidden"
        name="_subject"
        value="Message from the Forrest Stanley website"
      />
      <div className="hidden" aria-hidden="true">
        <label htmlFor="gotcha">Leave this blank</label>
        <input
          id="gotcha"
          name="_gotcha"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <Field label="Name" name="name" autoComplete="name" required />
      <Field
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
        invalid={(state.errors?.getFieldErrors("email").length ?? 0) > 0}
      />
      <ValidationError
        field="email"
        errors={state.errors}
        className="text-sm font-medium text-navy"
      />
      <Field label="Phone" name="phone" type="tel" autoComplete="tel" />

      <div>
        <label
          htmlFor="message"
          className="text-[11px] font-medium tracking-[0.18em] text-ink uppercase"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          maxLength={2000}
          aria-invalid={(state.errors?.getFieldErrors("message").length ?? 0) > 0}
          className="mt-2 w-full border border-line bg-white px-3 py-3 text-base text-ink outline-none focus:border-ink"
        />
        <ValidationError
          field="message"
          errors={state.errors}
          className="mt-2 text-sm font-medium text-navy"
        />
      </div>

      <button
        type="submit"
        disabled={state.submitting}
        className="inline-flex min-h-12 items-center justify-center bg-navy px-6 text-[11px] font-medium tracking-[0.18em] text-white uppercase disabled:opacity-60"
      >
        {state.submitting ? "Sending" : "Send the note"}
      </button>

      <p className="text-sm leading-6 text-muted">
        This sends the note to me. Call {site.phoneDisplay} if you would rather
        talk.
      </p>

      {localError ? (
        <p role="alert" className="text-sm font-medium text-navy">
          {localError}
        </p>
      ) : null}
      {formErrors.length > 0 ? (
        <p role="alert" className="text-sm font-medium text-navy">
          {formErrors.map((error) => error.message).join(" ")} Call{" "}
          {site.phoneDisplay} or email {site.email} if it still will not send.
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  required = false,
  invalid = false,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete: string;
  required?: boolean;
  invalid?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="text-[11px] font-medium tracking-[0.18em] text-ink uppercase"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        aria-invalid={invalid}
        maxLength={name === "name" ? 80 : name === "email" ? 120 : 30}
        className="mt-2 w-full border border-line bg-white px-3 py-3 text-base text-ink outline-none focus:border-ink"
      />
    </div>
  );
}

"use client";

import { useActionState } from "react";
import { bookTrial } from "@/app/actions";
import type { BookingState } from "@/lib/booking";

const initialState: BookingState = { status: "idle" };

const CLASS_LABELS: Record<string, string> = {
  reformer: "Reformer Pilates",
  mat: "Mat Pilates",
  prenatal: "Prenatal Pilates",
  private: "Private session",
};

const inputBase =
  "w-full rounded-xl border bg-white px-4 py-3 text-ink placeholder:text-ink/40 outline-none transition focus:border-clay focus:ring-4 focus:ring-clay/15";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm text-red-700">
      {message}
    </p>
  );
}

export function BookingForm() {
  const [state, formAction, pending] = useActionState(bookTrial, initialState);

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-ink/5 sm:p-10">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-sage/20 text-2xl">
          ✓
        </div>
        <h3 className="font-serif text-2xl text-ink">You&apos;re booked in, {state.firstName}!</h3>
        <p className="mt-3 text-ink/70">
          We&apos;ve reserved a free {CLASS_LABELS[state.classType]} trial for you. Check your inbox — we&apos;ll
          send the exact time and what to bring within a few hours.
        </p>
      </div>
    );
  }

  const errors = state.status === "error" ? state.errors : {};
  const values = state.status === "error" ? state.values : {};

  return (
    <form
      action={formAction}
      noValidate
      className="relative space-y-5 overflow-hidden rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/5 sm:p-8"
    >
      {/* Honeypot: hidden from people, tempting for spam bots */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink">
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            defaultValue={values.name}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={`${inputBase} ${errors.name ? "border-red-400" : "border-ink/15"}`}
            placeholder="Sanne de Vries"
          />
          <FieldError id="name-error" message={errors.name} />
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={values.email}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={`${inputBase} ${errors.email ? "border-red-400" : "border-ink/15"}`}
            placeholder="you@example.com"
          />
          <FieldError id="email-error" message={errors.email} />
        </div>
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-medium text-ink">Which class would you like to try?</legend>
        <div className="grid grid-cols-2 gap-3">
          {Object.entries(CLASS_LABELS).map(([value, label]) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-3 rounded-xl border border-ink/15 px-4 py-3 text-sm text-ink transition has-[:checked]:border-clay has-[:checked]:bg-clay/5"
            >
              <input
                type="radio"
                name="classType"
                value={value}
                defaultChecked={values.classType === value}
                className="accent-clay"
              />
              {label}
            </label>
          ))}
        </div>
        <FieldError id="classType-error" message={errors.classType} />
      </fieldset>

      <div>
        <label htmlFor="timeSlot" className="mb-1.5 block text-sm font-medium text-ink">
          Preferred time
        </label>
        <select
          id="timeSlot"
          name="timeSlot"
          defaultValue={values.timeSlot ?? ""}
          aria-invalid={!!errors.timeSlot}
          className={`${inputBase} ${errors.timeSlot ? "border-red-400" : "border-ink/15"}`}
        >
          <option value="" disabled>
            Select a time of day
          </option>
          <option value="morning">Morning (7:00 – 11:00)</option>
          <option value="midday">Midday (11:00 – 15:00)</option>
          <option value="evening">Evening (17:00 – 21:00)</option>
        </select>
        <FieldError id="timeSlot-error" message={errors.timeSlot} />
      </div>

      <div>
        <label htmlFor="note" className="mb-1.5 block text-sm font-medium text-ink">
          Anything we should know? <span className="font-normal text-ink/50">(optional)</span>
        </label>
        <textarea
          id="note"
          name="note"
          rows={3}
          defaultValue={values.note}
          className={`${inputBase} ${errors.note ? "border-red-400" : "border-ink/15"} resize-none`}
          placeholder="Injuries, experience level, goals…"
        />
        <FieldError id="note-error" message={errors.note} />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-ink px-6 py-4 font-medium text-cream transition hover:bg-clay disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? "Booking your spot…" : "Book my free trial class"}
      </button>
      <p className="text-center text-xs text-ink/50">No payment needed. Cancel anytime with one email.</p>
    </form>
  );
}

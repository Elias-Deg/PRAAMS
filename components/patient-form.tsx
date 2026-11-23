"use client";

import { useActionState, useState } from "react";
import Link from "next/link";

import { createPatient, updatePatient } from "@/lib/actions/patients";
import type { PatientActionState } from "@/lib/validation/patient";

const INITIAL_STATE: PatientActionState = { status: "idle" };

const inputClasses =
  "mt-1.5 block w-full rounded-full border-2 border-gray-200 bg-surface px-5 py-3 text-sm text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400 focus:border-accent focus:bg-white focus:shadow-pop";
const labelClasses = "block text-sm font-bold text-gray-900";

function FieldError({ message }: { message?: string }): React.ReactElement | null {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1.5 text-xs font-medium text-status-cancelled">
      {message}
    </p>
  );
}

const GENDER_OPTIONS = [
  { value: "female", label: "Female" },
  { value: "male", label: "Male" },
  { value: "other", label: "Other" },
];

interface PatientFormInitial {
  fullName?: string;
  dateOfBirth?: string;
  gender?: string;
  phone?: string;
  address?: string;
  emergencyContact?: string;
}

/** UC-04 / UC-05 demographic form (create|edit) shared across routes. */
export function PatientForm({
  mode,
  patientId,
  initial,
}: {
  mode: "create" | "edit";
  patientId?: string;
  initial?: PatientFormInitial;
}): React.ReactElement {
  const [state, formAction, pending] = useActionState(
    mode === "create" ? createPatient : updatePatient,
    INITIAL_STATE,
  );
  const [reviewDismissed, setReviewDismissed] = useState(false);
  const reviewing = mode === "create" && state.status === "duplicate-review" && !reviewDismissed;

  return (
    <form action={formAction} onSubmit={() => setReviewDismissed(false)} className="space-y-5" noValidate>
      {mode === "edit" && <input type="hidden" name="id" value={patientId} />}
      {reviewing && <input type="hidden" name="reviewToken" value={state.reviewToken} />}

      {reviewing && (
        <section aria-label="Review possible duplicate patients" className="rounded-2xl border-l-4 border-accent bg-navy-tint p-4">
          <h2 className="font-bold text-gray-900">Review possible duplicates before saving</h2>
          <ul className="mt-3 space-y-2">
            {state.duplicates?.map((patient) => (
              <li key={patient.id}><Link className="font-semibold text-navy underline" href={`/patients/${patient.id}`}>
                Open {patient.full_name} ({patient.patient_code})
              </Link></li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-gray-600">No new record has been created. Open an existing record, edit the details, or confirm below that this is a different patient.</p>
          <button type="button" disabled={pending} onClick={() => setReviewDismissed(true)} className="mt-3 font-semibold text-navy underline">Return to editing</button>
        </section>
      )}

      {state.message && (
        <div
          role="alert"
          className="animate-pop-in rounded-2xl border-l-4 border-status-cancelled bg-[#fae3e2]/60 px-4 py-3 text-sm text-gray-800"
        >
          {state.message}
        </div>
      )}
      {state.status === "saved" && (
        <p
          role="status"
          className="animate-pop-in rounded-2xl border-l-4 border-status-completed bg-[#dcf0e7]/60 px-4 py-3 text-sm text-gray-800"
        >
          Saved.
        </p>
      )}

      {/* --- IDENTITY FIELDS --- */}
      <div>
        <label htmlFor="fullName" className={labelClasses}>
          Full name
        </label>
        <input
          id="fullName"
          name="fullName"
          autoComplete="off"
          defaultValue={state.values?.fullName ?? initial?.fullName ?? ""}
          aria-invalid={state.fieldErrors?.fullName ? true : undefined}
          placeholder="e.g. Selam Tesfaye"
          className={`${state.fieldErrors?.fullName ? "border-status-cancelled" : ""} ${inputClasses}`}
        />
        <FieldError message={state.fieldErrors?.fullName} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="dateOfBirth" className={labelClasses}>
            Date of birth
          </label>
          <input
            id="dateOfBirth"
            name="dateOfBirth"
            type="date"
            max={new Date().toISOString().slice(0, 10)}
            defaultValue={state.values?.dateOfBirth ?? initial?.dateOfBirth ?? ""}
            aria-invalid={state.fieldErrors?.dateOfBirth ? true : undefined}
            className={`${state.fieldErrors?.dateOfBirth ? "border-status-cancelled" : ""} ${inputClasses}`}
          />
          <FieldError message={state.fieldErrors?.dateOfBirth} />
        </div>
        <div>
          <label htmlFor="gender" className={labelClasses}>
            Gender
          </label>
          <select
            id="gender"
            name="gender"
            defaultValue={state.values?.gender ?? initial?.gender ?? ""}
            aria-invalid={state.fieldErrors?.gender ? true : undefined}
            className={`${state.fieldErrors?.gender ? "border-status-cancelled" : ""} ${inputClasses}`}
          >
            <option value="" disabled>
              Choose…
            </option>
            {GENDER_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <FieldError message={state.fieldErrors?.gender} />
        </div>
      </div>

      {/* --- CONTACT FIELDS --- */}
      <div>
        <label htmlFor="phone" className={labelClasses}>
          Phone <span className="font-normal text-gray-400">(optional)</span>
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          defaultValue={state.values?.phone ?? initial?.phone ?? ""}
          aria-invalid={state.fieldErrors?.phone ? true : undefined}
          placeholder="+251911402002"
          className={`${state.fieldErrors?.phone ? "border-status-cancelled" : ""} ${inputClasses}`}
        />
        <FieldError message={state.fieldErrors?.phone} />
      </div>

      <div>
        <label htmlFor="address" className={labelClasses}>
          Address <span className="font-normal text-gray-400">(optional)</span>
        </label>
        <textarea
          id="address"
          name="address"
          rows={2}
          defaultValue={state.values?.address ?? initial?.address ?? ""}
          aria-invalid={state.fieldErrors?.address ? true : undefined}
          placeholder="Sub-city, woreda, house number…"
          className={`${state.fieldErrors?.address ? "border-status-cancelled" : ""} mt-2 block w-full resize-y rounded-3xl border-2 border-gray-200 bg-surface px-4 py-3 text-sm text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400 focus:border-accent focus:bg-white focus:shadow-pop`}
        />
        <FieldError message={state.fieldErrors?.address} />
      </div>

      <div>
        <label htmlFor="emergencyContact" className={labelClasses}>
          Emergency contact <span className="font-normal text-gray-400">(optional)</span>
        </label>
        <input
          id="emergencyContact"
          name="emergencyContact"
          autoComplete="off"
          defaultValue={state.values?.emergencyContact ?? initial?.emergencyContact ?? ""}
          aria-invalid={state.fieldErrors?.emergencyContact ? true : undefined}
          placeholder="Name and phone, e.g. Yonas Tesfaye +251911402003"
          className={`${state.fieldErrors?.emergencyContact ? "border-status-cancelled" : ""} ${inputClasses}`}
        />
        <FieldError message={state.fieldErrors?.emergencyContact} />
      </div>

      <button
        type="submit"
        name="intent"
        value={reviewing ? "confirm-distinct" : "save"}
        disabled={pending}
        className="w-full rounded-full bg-accent py-3.5 text-center font-display text-sm font-bold text-white shadow-pop transition-all hover:-translate-y-0.5 hover:bg-navy-light hover:shadow-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.98] sm:w-auto sm:min-w-[160px]"
      >
        {pending
          ? mode === "create"
            ? "Registering…"
            : "Saving…"
          : mode === "create"
            ? reviewing ? "Confirm this is a different patient" : "Register patient"
            : "Save changes"}
      </button>
    </form>
  );
}


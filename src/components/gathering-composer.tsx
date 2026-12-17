"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useI18n } from "@/components/i18n-provider";
import { createGathering, type ActionResult } from "@/lib/actions";

function SubmitButton() {
  const { dict } = useI18n();
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn btn-primary btn-sm">
      {pending ? dict.gatherings.submitting : dict.gatherings.submit}
    </button>
  );
}

export function GatheringComposer() {
  const { dict } = useI18n();
  const g = dict.gatherings;
  const [state, formAction] = useActionState<ActionResult, FormData>(
    async (prev, formData) => {
      const local = String(formData.get("starts_at") ?? "");
      if (local) {
        const parsed = new Date(local);
        if (!Number.isNaN(parsed.getTime())) {
          formData.set("starts_at", parsed.toISOString());
        }
      }
      return createGathering(prev, formData);
    },
    null,
  );

  return (
    <form action={formAction} className="card p-4 sm:p-5">
      <h2 className="font-display text-xl font-bold text-ink">
        {g.formTitle}
      </h2>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="gathering-title" className="field-label">
            {g.titleLabel}
          </label>
          <input
            id="gathering-title"
            name="title"
            required
            maxLength={120}
            placeholder={g.titlePlaceholder}
            className="field"
          />
        </div>

        <div>
          <label htmlFor="gathering-starts-at" className="field-label">
            {g.whenLabel}
          </label>
          <input
            id="gathering-starts-at"
            name="starts_at"
            type="datetime-local"
            required
            className="field"
          />
        </div>

        <div>
          <label htmlFor="gathering-location" className="field-label">
            {g.locationLabel}{" "}
            <span className="font-normal normal-case">{g.optional}</span>
          </label>
          <input
            id="gathering-location"
            name="location"
            maxLength={120}
            placeholder={g.locationPlaceholder}
            className="field"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="gathering-details" className="field-label">
            {g.detailsLabel}{" "}
            <span className="font-normal normal-case">{g.optional}</span>
          </label>
          <textarea
            id="gathering-details"
            name="details"
            maxLength={2000}
            rows={3}
            placeholder={g.detailsPlaceholder}
            className="field resize-y"
          />
        </div>
      </div>

      <div className="mt-3 flex justify-end">
        <SubmitButton />
      </div>

      {state?.error ? (
        <p
          role="alert"
          className="mt-3 rounded-lg bg-coral/10 px-3 py-2 text-sm font-semibold text-coral-dark"
        >
          {state.error}
        </p>
      ) : null}
    </form>
  );
}

"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Flag } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";
import { reportContent, type ActionResult } from "@/lib/actions";
import { REPORT_REASONS } from "@/lib/constants";

function SubmitButton() {
  const { dict } = useI18n();
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn btn-secondary btn-sm">
      {pending ? dict.report.sending : dict.report.submit}
    </button>
  );
}

export function ReportForm({
  targetType,
  targetId,
}: {
  targetType: "post" | "comment" | "member";
  targetId: string;
}) {
  const { dict } = useI18n();
  const r = dict.report;
  const [state, formAction] = useActionState<ActionResult, FormData>(
    reportContent,
    null,
  );

  return (
    <details className="group">
      <summary className="flex cursor-pointer list-none items-center gap-1 text-xs font-bold text-ink-soft/80 hover:text-coral">
        <Flag className="h-3.5 w-3.5" aria-hidden />
        {r.trigger}
      </summary>

      <form action={formAction} className="card mt-2 space-y-2 p-3">
        <input type="hidden" name="target_type" value={targetType} />
        <input type="hidden" name="target_id" value={targetId} />

        <label className="field-label" htmlFor={`reason-${targetId}`}>
          {r.whatsWrong}
        </label>
        <select
          id={`reason-${targetId}`}
          name="reason"
          required
          className="field text-sm"
          defaultValue=""
        >
          <option value="" disabled>
            {r.chooseReason}
          </option>
          {REPORT_REASONS.map((reason) => (
            <option key={reason} value={reason}>
              {r.reasons[reason]}
            </option>
          ))}
        </select>

        <textarea
          name="details"
          rows={2}
          maxLength={1000}
          placeholder={r.detailsPlaceholder}
          className="field text-sm"
        />

        <SubmitButton />

        {state?.error ? (
          <p role="alert" className="text-sm font-semibold text-coral-dark">
            {state.error}
          </p>
        ) : null}
        {state?.success ? (
          <p role="status" className="text-sm font-semibold text-teal">
            {state.success}
          </p>
        ) : null}
      </form>
    </details>
  );
}

"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useI18n } from "@/components/i18n-provider";
import { deleteGathering, type ActionResult } from "@/lib/actions";

function DeleteSubmitButton() {
  const { dict } = useI18n();
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="text-xs font-bold text-ink-soft/70 hover:text-coral-dark disabled:opacity-60"
    >
      {pending ? dict.gatherings.deleting : dict.gatherings.delete}
    </button>
  );
}

export function DeleteGatheringButton({ gatheringId }: { gatheringId: string }) {
  const { dict } = useI18n();
  const [state, formAction] = useActionState<ActionResult, FormData>(
    deleteGathering,
    null,
  );

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        if (!window.confirm(dict.gatherings.deleteConfirm)) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="gathering_id" value={gatheringId} />
      <DeleteSubmitButton />
      {state?.error ? (
        <span role="alert" className="ml-2 text-xs font-semibold text-coral-dark">
          {state.error}
        </span>
      ) : null}
    </form>
  );
}

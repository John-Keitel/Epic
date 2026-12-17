"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useI18n } from "@/components/i18n-provider";
import { deleteAccount, type ActionResult } from "@/lib/actions";
import { fill } from "@/lib/i18n/format";

function DeleteAccountSubmitButton() {
  const { dict } = useI18n();
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="btn btn-ghost btn-sm text-coral-dark hover:bg-coral/10"
    >
      {pending ? dict.deleteAccount.deleting : dict.deleteAccount.submit}
    </button>
  );
}

export function DeleteAccountButton({ email }: { email: string }) {
  const { dict } = useI18n();
  const [state, formAction] = useActionState<ActionResult, FormData>(
    deleteAccount,
    null,
  );

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        const confirmed = window.confirm(
          fill(dict.deleteAccount.confirm, { email }),
        );
        if (!confirmed) event.preventDefault();
      }}
    >
      <DeleteAccountSubmitButton />
      {state?.error ? (
        <p role="alert" className="mt-2 text-sm font-semibold text-coral-dark">
          {state.error}
        </p>
      ) : null}
    </form>
  );
}

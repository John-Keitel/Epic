"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { deleteAccount, type ActionResult } from "@/lib/actions";

function DeleteAccountSubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="btn btn-ghost btn-sm text-coral-dark hover:bg-coral/10"
    >
      {pending ? "Deleting account…" : "Delete my account"}
    </button>
  );
}

export function DeleteAccountButton({ email }: { email: string }) {
  const [state, formAction] = useActionState<ActionResult, FormData>(
    deleteAccount,
    null,
  );

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        const confirmed = window.confirm(
          `Delete ${email}? This permanently removes your account, profile, posts, replies, reactions, and notifications. This cannot be undone.`,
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

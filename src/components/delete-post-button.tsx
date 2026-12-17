"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { deletePost, type ActionResult } from "@/lib/actions";

function DeleteSubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="text-xs font-bold text-ink-soft/70 hover:text-coral-dark disabled:opacity-60"
    >
      {pending ? "Deleting…" : label}
    </button>
  );
}

export function DeletePostButton({
  postId,
  redirectTo,
  label = "Delete",
}: {
  postId: string;
  redirectTo: string;
  label?: string;
}) {
  const [state, formAction] = useActionState<ActionResult, FormData>(
    deletePost,
    null,
  );

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        if (!window.confirm("Delete this post? This cannot be undone.")) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="post_id" value={postId} />
      <input type="hidden" name="redirect_to" value={redirectTo} />
      <DeleteSubmitButton label={label} />
      {state?.error ? (
        <span role="alert" className="ml-2 text-xs font-semibold text-coral-dark">
          {state.error}
        </span>
      ) : null}
    </form>
  );
}

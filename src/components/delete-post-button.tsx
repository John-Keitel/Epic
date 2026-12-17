"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useI18n } from "@/components/i18n-provider";
import { deletePost, type ActionResult } from "@/lib/actions";

function DeleteSubmitButton({ label }: { label: string }) {
  const { dict } = useI18n();
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="text-xs font-bold text-ink-soft/70 hover:text-coral-dark disabled:opacity-60"
    >
      {pending ? dict.deletePost.deleting : label}
    </button>
  );
}

export function DeletePostButton({
  postId,
  redirectTo,
  label,
}: {
  postId: string;
  redirectTo: string;
  label?: string;
}) {
  const { dict } = useI18n();
  const [state, formAction] = useActionState<ActionResult, FormData>(
    deletePost,
    null,
  );

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        if (!window.confirm(dict.deletePost.confirm)) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="post_id" value={postId} />
      <input type="hidden" name="redirect_to" value={redirectTo} />
      <DeleteSubmitButton label={label ?? dict.deletePost.submit} />
      {state?.error ? (
        <span role="alert" className="ml-2 text-xs font-semibold text-coral-dark">
          {state.error}
        </span>
      ) : null}
    </form>
  );
}

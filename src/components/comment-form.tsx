"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useI18n } from "@/components/i18n-provider";
import { ImagePicker, usePostImages } from "@/components/image-picker";
import { addComment, type ActionResult } from "@/lib/actions";

function SubmitButton() {
  const { dict } = useI18n();
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn btn-secondary btn-sm">
      {pending ? dict.posts.commentSending : dict.posts.commentSubmit}
    </button>
  );
}

export function CommentForm({
  postId,
  userId,
}: {
  postId: string;
  userId: string;
}) {
  const { dict } = useI18n();
  const p = dict.posts;
  const {
    images,
    error: imageError,
    addImages,
    removeImage,
    clearImages,
    uploadImages,
    cleanupUploads,
  } = usePostImages(userId);
  const [state, formAction] = useActionState<ActionResult, FormData>(
    async (prev, formData) => {
      const upload = await uploadImages();
      if (upload.error) return { error: upload.error };
      formData.set("image_paths", JSON.stringify(upload.paths));
      const result = await addComment(prev, formData);
      if (result?.error) {
        await cleanupUploads(upload.paths);
        return result;
      }
      if (result?.success) clearImages();
      return result;
    },
    null,
  );

  return (
    <form action={formAction} className="mt-4">
      <input type="hidden" name="post_id" value={postId} />
      <label htmlFor="new-comment" className="field-label">
        {p.commentLabel}
      </label>
      <textarea
        id="new-comment"
        name="body"
        required
        maxLength={2000}
        rows={3}
        placeholder={p.commentPlaceholder}
        className="field resize-y"
      />
      <ImagePicker
        images={images}
        error={imageError}
        onAdd={addImages}
        onRemove={removeImage}
      />
      <div className="mt-2 flex items-center justify-between gap-3">
        <span className="text-xs text-ink-soft/80">{p.commentNote}</span>
        <SubmitButton />
      </div>
      {state?.error ? (
        <p role="alert" className="mt-2 text-sm font-semibold text-coral-dark">
          {state.error}
        </p>
      ) : null}
      {state?.success ? (
        <p role="status" className="mt-2 text-sm font-semibold text-teal">
          {state.success}
        </p>
      ) : null}
    </form>
  );
}

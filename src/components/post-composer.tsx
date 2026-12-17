"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useI18n } from "@/components/i18n-provider";
import { ImagePicker, usePostImages } from "@/components/image-picker";
import { createPost, type ActionResult } from "@/lib/actions";
import { fill } from "@/lib/i18n/format";

function SubmitButton() {
  const { dict } = useI18n();
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn btn-primary btn-sm">
      {pending ? dict.composer.posting : dict.composer.submit}
    </button>
  );
}

export function PostComposer({
  userId,
  spaceId,
  spaceSlug,
  spaceName,
}: {
  userId: string;
  spaceId: string;
  spaceSlug: string;
  spaceName: string;
}) {
  const { dict } = useI18n();
  const c = dict.composer;
  const {
    images,
    error: imageError,
    addImages,
    removeImage,
    uploadImages,
    cleanupUploads,
  } = usePostImages(userId);
  const [state, formAction] = useActionState<ActionResult, FormData>(
    async (prev, formData) => {
      const upload = await uploadImages();
      if (upload.error) return { error: upload.error };
      formData.set("image_paths", JSON.stringify(upload.paths));
      const result = await createPost(prev, formData);
      if (result?.error) await cleanupUploads(upload.paths);
      return result;
    },
    null,
  );

  return (
    <form action={formAction} className="card p-4">
      <input type="hidden" name="space_id" value={spaceId} />
      <input type="hidden" name="space_slug" value={spaceSlug} />

      <label htmlFor={`post-title-${spaceSlug}`} className="field-label">
        {c.title} <span className="font-normal normal-case">{c.optional}</span>
      </label>
      <input
        id={`post-title-${spaceSlug}`}
        name="title"
        maxLength={120}
        placeholder={c.titlePlaceholder}
        className="field mb-3"
      />

      <label htmlFor={`post-body-${spaceSlug}`} className="field-label">
        {fill(c.prompt, { space: spaceName })}
      </label>
      <textarea
        id={`post-body-${spaceSlug}`}
        name="body"
        required
        minLength={2}
        maxLength={5000}
        rows={4}
        placeholder={c.bodyPlaceholder}
        className="field resize-y"
      />

      <ImagePicker
        images={images}
        error={imageError}
        onAdd={addImages}
        onRemove={removeImage}
      />

      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-md text-xs leading-relaxed text-ink-soft/80">
          {c.note}
        </p>
        <SubmitButton />
      </div>

      {state?.error ? (
        <p role="alert" className="mt-3 rounded-lg bg-coral/10 px-3 py-2 text-sm font-semibold text-coral-dark">
          {state.error}
        </p>
      ) : null}
    </form>
  );
}

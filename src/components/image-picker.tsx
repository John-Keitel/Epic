"use client";

import { useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { ImagePlus, X } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";
import { createClient } from "@/lib/supabase/client";
import { fill } from "@/lib/i18n/format";
import {
  ACCEPTED_IMAGE_TYPES,
  IMAGE_BUCKET,
  MAX_IMAGE_BYTES,
  MAX_IMAGES,
  extensionForImageType,
  isAcceptedImageType,
} from "@/lib/post-images";

export interface SelectedImage {
  id: string;
  file: File;
  previewUrl: string;
}

async function removeUploadedPaths(paths: string[]) {
  if (paths.length === 0) return;
  const supabase = createClient();
  const { error } = await supabase.storage.from(IMAGE_BUCKET).remove(paths);
  if (error) {
    console.error("Failed to remove uploaded images", { message: error.message });
  }
}

export function usePostImages(userId: string) {
  const { dict } = useI18n();
  const [images, setImages] = useState<SelectedImage[]>([]);
  const [error, setError] = useState<string | null>(null);
  const imagesRef = useRef<SelectedImage[]>([]);

  useEffect(() => {
    imagesRef.current = images;
  }, [images]);

  useEffect(
    () => () => {
      for (const image of imagesRef.current) {
        URL.revokeObjectURL(image.previewUrl);
      }
    },
    [],
  );

  function addImages(files: FileList | File[]) {
    const incoming = Array.from(files);
    if (incoming.length === 0) return;

    setError(null);

    if (images.length + incoming.length > MAX_IMAGES) {
      setError(dict.images.errors.tooMany);
      return;
    }

    for (const file of incoming) {
      if (!isAcceptedImageType(file.type)) {
        setError(dict.images.errors.type);
        return;
      }
      if (file.size <= 0 || file.size > MAX_IMAGE_BYTES) {
        setError(dict.images.errors.tooLarge);
        return;
      }
    }

    const next = incoming.map((file) => ({
      id: crypto.randomUUID(),
      file,
      previewUrl: URL.createObjectURL(file),
    }));
    setImages((current) => [...current, ...next]);
  }

  function removeImage(id: string) {
    setImages((current) => {
      const target = current.find((image) => image.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return current.filter((image) => image.id !== id);
    });
  }

  function clearImages() {
    for (const image of imagesRef.current) {
      URL.revokeObjectURL(image.previewUrl);
    }
    setImages([]);
    setError(null);
  }

  async function uploadImages(): Promise<{ paths: string[]; error?: string }> {
    const selected = imagesRef.current;
    if (selected.length === 0) return { paths: [] };

    const supabase = createClient();
    const uploaded: string[] = [];

    for (const image of selected) {
      const extension = extensionForImageType(image.file.type);
      if (!extension) {
        await removeUploadedPaths(uploaded);
        return { paths: [], error: dict.images.errors.type };
      }

      const path = `${userId}/${crypto.randomUUID()}.${extension}`;
      const { error: uploadError } = await supabase.storage
        .from(IMAGE_BUCKET)
        .upload(path, image.file, {
          contentType: image.file.type,
          cacheControl: "31536000",
          upsert: false,
        });

      if (uploadError) {
        console.error("Failed to upload post image", {
          message: uploadError.message,
        });
        await removeUploadedPaths(uploaded);
        return { paths: [], error: dict.images.errors.uploadFailed };
      }

      uploaded.push(path);
    }

    return { paths: uploaded };
  }

  async function cleanupUploads(paths: string[]) {
    await removeUploadedPaths(paths);
  }

  return {
    images,
    error,
    setError,
    addImages,
    removeImage,
    clearImages,
    uploadImages,
    cleanupUploads,
  };
}

export function ImagePicker({
  images,
  error,
  onAdd,
  onRemove,
}: {
  images: SelectedImage[];
  error: string | null;
  onAdd: (files: FileList | File[]) => void;
  onRemove: (id: string) => void;
}) {
  const { dict } = useI18n();
  const { pending } = useFormStatus();
  const inputRef = useRef<HTMLInputElement>(null);
  const atLimit = images.length >= MAX_IMAGES;

  return (
    <div className="mt-3">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={pending || atLimit}
          onClick={() => inputRef.current?.click()}
          className="btn btn-ghost btn-sm"
        >
          <ImagePlus className="h-4 w-4" aria-hidden />
          {dict.images.add}
        </button>
        <span className="text-xs text-ink-soft/80">{dict.images.hint}</span>
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED_IMAGE_TYPES.join(",")}
          multiple
          disabled={pending || atLimit}
          className="sr-only"
          onChange={(event) => {
            if (event.target.files) onAdd(event.target.files);
            event.target.value = "";
          }}
        />
      </div>

      {images.length > 0 ? (
        <ul className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {images.map((image, index) => (
            <li key={image.id} className="relative">
              <span
                role="img"
                aria-label={fill(dict.images.attachedAlt, { index: index + 1 })}
                className="block aspect-[4/3] w-full rounded-xl border border-line bg-cream bg-cover bg-center"
                style={{ backgroundImage: `url("${image.previewUrl}")` }}
              />
              <button
                type="button"
                disabled={pending}
                onClick={() => onRemove(image.id)}
                aria-label={fill(dict.images.remove, { index: index + 1 })}
                className="absolute right-1.5 top-1.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-ink/80 text-white transition hover:bg-coral disabled:opacity-50"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      {error ? (
        <p role="alert" className="mt-2 text-sm font-semibold text-coral-dark">
          {error}
        </p>
      ) : null}
    </div>
  );
}

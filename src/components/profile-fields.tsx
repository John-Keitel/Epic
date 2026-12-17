"use client";

import { useI18n } from "@/components/i18n-provider";
import { COMMUNITY_ROLES } from "@/lib/constants";

export function ProfileFields({
  defaults,
}: {
  defaults?: {
    display_name?: string;
    role_title?: string | null;
    region?: string | null;
    bio?: string | null;
    show_role?: boolean;
    show_region?: boolean;
    show_bio?: boolean;
  };
}) {
  const { dict } = useI18n();
  const p = dict.profile;

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="display_name" className="field-label">
            {p.displayName}
          </label>
          <input
            id="display_name"
            name="display_name"
            required
            maxLength={60}
            defaultValue={defaults?.display_name ?? ""}
            className="field"
          />
        </div>
        <div>
          <label htmlFor="role_title" className="field-label">
            {p.role}
          </label>
          <select
            id="role_title"
            name="role_title"
            defaultValue={defaults?.role_title ?? ""}
            className="field"
          >
            <option value="">{p.preferNot}</option>
            {COMMUNITY_ROLES.map((role) => (
              <option key={role} value={role}>
                {dict.roles[role]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="region" className="field-label">
          {p.region}
        </label>
        <input
          id="region"
          name="region"
          maxLength={80}
          defaultValue={defaults?.region ?? ""}
          className="field"
          placeholder={p.regionPlaceholder}
        />
      </div>

      <div>
        <label htmlFor="bio" className="field-label">
          {p.bio}
        </label>
        <textarea
          id="bio"
          name="bio"
          rows={3}
          maxLength={500}
          defaultValue={defaults?.bio ?? ""}
          className="field resize-y"
          placeholder={p.bioPlaceholder}
        />
      </div>

      <fieldset className="rounded-xl border border-line bg-cream/60 p-3">
        <legend className="px-1 text-xs font-extrabold uppercase tracking-wide text-ink-soft">
          {p.showOnProfile}
        </legend>
        <div className="mt-1 space-y-2 text-sm font-semibold text-ink-soft">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="show_role"
              defaultChecked={defaults?.show_role ?? true}
              className="h-4 w-4 accent-[#14a8a2]"
            />
            {p.showRole}
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="show_region"
              defaultChecked={defaults?.show_region ?? true}
              className="h-4 w-4 accent-[#14a8a2]"
            />
            {p.showRegion}
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="show_bio"
              defaultChecked={defaults?.show_bio ?? true}
              className="h-4 w-4 accent-[#14a8a2]"
            />
            {p.showBio}
          </label>
        </div>
        <p className="mt-2 text-xs text-ink-soft/80">{p.visibilityNote}</p>
      </fieldset>
    </>
  );
}

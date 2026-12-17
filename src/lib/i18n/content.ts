import type { Dictionary } from "./dictionaries/en";

export type SpaceGuideText = Dictionary["spaces"]["guides"]["default"];

export function localizedSpaceName(
  slug: string,
  fallback: string,
  dict: Dictionary,
) {
  const names = dict.spaces.names as Record<string, string>;
  return names[slug] ?? fallback;
}

export function localizedSpaceDescription(
  slug: string,
  fallback: string,
  dict: Dictionary,
) {
  const descriptions = dict.spaces.descriptions as Record<string, string>;
  return descriptions[slug] ?? fallback;
}

export function localizedSpaceGuide(
  slug: string,
  dict: Dictionary,
): SpaceGuideText {
  const guides = dict.spaces.guides as Record<string, SpaceGuideText>;
  return guides[slug] ?? dict.spaces.guides.default;
}

export function localizedRoleTitle(value: string | null, dict: Dictionary) {
  if (!value) return value;
  const roles = dict.roles as Record<string, string>;
  return roles[value] ?? value;
}

export function localizedReportReason(value: string, dict: Dictionary) {
  const reasons = dict.report.reasons as Record<string, string>;
  return reasons[value] ?? value;
}

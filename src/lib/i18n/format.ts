export function fill(
  template: string,
  values: Record<string, string | number>,
) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

export function pluralize(
  count: number,
  forms: { one: string; other: string },
) {
  return count === 1 ? forms.one : forms.other;
}

/** Replaces {key} placeholders, e.g. format("{n} of {total}", { n: 1, total: 4 }). */
export function format(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}

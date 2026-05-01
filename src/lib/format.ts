export function formatGermanDateLabel(value: string) {
  return value;
}

export function classNames(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(' ');
}

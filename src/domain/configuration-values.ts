export type NonEmptyList<Item> = readonly [Item, ...Item[]];

export function fieldOf(document: unknown, name: string): unknown {
  if (document === null) {
    throw new TypeError(`there is no ${name} to read in a document that is null`);
  }

  return isRecord(document) ? document[name] : undefined;
}

export function isFilledText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isTextRecord(value: unknown): value is Record<string, string> {
  return isRecord(value) && Object.values(value).every((text) => typeof text === 'string');
}

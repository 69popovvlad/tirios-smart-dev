export function jsonReplacer(_key: string, value: unknown) {
  return typeof value === "bigint" ? value.toString() : value;
}

export function toJson(obj: unknown, space = 2): string {
  return JSON.stringify(obj, jsonReplacer, space);
}

export function toPlain<T>(obj: T): T {
  return JSON.parse(toJson(obj, 0)) as T;
}

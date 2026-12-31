export function normalizeList(value, separator) {
  if (Array.isArray(value)) return value;
  if (typeof value === "string") {
    return value.split(separator).map(item => item.trim()).filter(Boolean);
  }
  return [];
}
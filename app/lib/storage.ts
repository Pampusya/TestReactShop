const KEY = "inforce-products";

export function load<T>(fallback: T): T {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function save<T>(data: T) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {}
}

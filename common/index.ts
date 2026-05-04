export function setLocalStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;

  localStorage.setItem(key, JSON.stringify(value));
}

export function getLocalStorage<T>(key: string): T | null {
  if (typeof window === "undefined") return null;

  const item = localStorage.getItem(key);

  if (!item) return null;

  try {
    return JSON.parse(item) as T;
  } catch (err) {
    console.error("Invalid JSON in localStorage:", err);
    return null;
  }
}

export function removeLocalStorage(key: string): void {
  if (typeof window === "undefined") return;

  localStorage.removeItem(key);
}

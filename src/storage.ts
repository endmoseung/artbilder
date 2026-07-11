export function readStoredOption<T extends string>(key: string, options: readonly T[], fallback: T): T {
  const storedValue = window.localStorage.getItem(key)
  return options.find((option) => option === storedValue) ?? fallback
}

export function readStoredString(key: string): string | null {
  return window.localStorage.getItem(key)
}

export function writeStoredValue(key: string, value: string): void {
  window.localStorage.setItem(key, value)
}

export function removeStoredValue(key: string): void {
  window.localStorage.removeItem(key)
}

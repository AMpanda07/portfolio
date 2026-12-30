const CACHE_PREFIX = "ampanda_portfolio_cache_v1:";

/**
 * Safely read a cached entry from localStorage.
 * Returns null on SSR, missing entry, parse error, or storage restriction.
 */
export function readCache(key, ttlMs) {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(`${CACHE_PREFIX}${key}`);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !("data" in parsed) || typeof parsed.timestamp !== "number") {
      return null;
    }

    const ageMs = Date.now() - parsed.timestamp;
    return {
      data: parsed.data,
      timestamp: parsed.timestamp,
      isStale: ageMs > ttlMs,
    };
  } catch {
    return null;
  }
}

/**
 * Safely persist a valid response payload with a timestamp.
 */
export function writeCache(key, data) {
  if (typeof window === "undefined") return null;

  const entry = {
    data,
    timestamp: Date.now(),
  };

  try {
    window.localStorage.setItem(`${CACHE_PREFIX}${key}`, JSON.stringify(entry));
  } catch {
    // Ignore storage quota or private-mode access errors
  }

  return entry;
}

export function formatLastUpdated(timestamp) {
  if (!timestamp) return null;
  try {
    return new Intl.DateTimeFormat(undefined, {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(timestamp));
  } catch {
    return new Date(timestamp).toLocaleTimeString();
  }
}

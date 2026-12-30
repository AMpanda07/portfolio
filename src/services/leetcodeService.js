export const LEETCODE_CACHE_TTL_MS = 60 * 60 * 1000; // 60 minutes

/**
 * Fetch LeetCode submission calendar and stats with AbortController timeout and validation.
 * Abstracted behind a service layer so upstream providers can be swapped cleanly.
 */
export async function fetchLeetCodeStats(username, { timeoutMs = 8000, signal } = {}) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(new Error("Request timed out")), timeoutMs);

  const onExternalAbort = () => controller.abort(signal?.reason);
  if (signal) {
    if (signal.aborted) {
      clearTimeout(timeoutId);
      throw new DOMException("Aborted", "AbortError");
    }
    signal.addEventListener("abort", onExternalAbort, { once: true });
  }

  try {
    const res = await fetch(`/api/leetcode-calendar?username=${encodeURIComponent(username)}`, {
      signal: controller.signal,
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(`LeetCode endpoint returned ${res.status}`);
    }

    const data = await res.json();
    if (!data || typeof data !== "object") {
      throw new Error("Malformed LeetCode response");
    }
    if (data.error) {
      throw new Error(data.error);
    }
    if (!Array.isArray(data.contributions) || data.contributions.length === 0) {
      throw new Error("Empty LeetCode submission data");
    }

    return {
      total: Number(data.total) || 0,
      streak: Number(data.streak) || 0,
      totalActiveDays: Number(data.totalActiveDays) || 0,
      contributions: data.contributions,
    };
  } finally {
    clearTimeout(timeoutId);
    if (signal) {
      signal.removeEventListener("abort", onExternalAbort);
    }
  }
}

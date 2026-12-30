export const GITHUB_CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

/**
 * Fetch GitHub contribution calendar with AbortController timeout and strict validation.
 * Throws on network failure, timeout, HTTP error, or malformed/empty payload.
 */
export async function fetchGitHubActivity(username, { timeoutMs = 8000, signal } = {}) {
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
    const res = await fetch(`/api/github-calendar?username=${encodeURIComponent(username)}`, {
      signal: controller.signal,
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(`GitHub endpoint returned ${res.status}`);
    }

    const data = await res.json();
    if (!data || typeof data !== "object") {
      throw new Error("Malformed GitHub response");
    }
    if (data.error) {
      throw new Error(data.error);
    }
    if (!Array.isArray(data.contributions) || data.contributions.length === 0) {
      throw new Error("Empty GitHub contribution data");
    }

    return {
      total: Number(data.total) || 0,
      contributions: data.contributions,
    };
  } finally {
    clearTimeout(timeoutId);
    if (signal) {
      signal.removeEventListener("abort", onExternalAbort);
    }
  }
}

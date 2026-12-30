"use client";

import { useCallback } from "react";
import { fetchGitHubActivity, GITHUB_CACHE_TTL_MS } from "@/services/githubService";
import { useCachedResource } from "@/hooks/useCachedResource";

export function useGitHubActivity(username, ttlMs = GITHUB_CACHE_TTL_MS) {
  const fetcher = useCallback(
    ({ signal } = {}) => fetchGitHubActivity(username, { signal }),
    [username],
  );

  return useCachedResource({
    cacheKey: `github:${username}`,
    ttlMs,
    fetcher,
  });
}

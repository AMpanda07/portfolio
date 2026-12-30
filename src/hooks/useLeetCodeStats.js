"use client";

import { useCallback } from "react";
import { fetchLeetCodeStats, LEETCODE_CACHE_TTL_MS } from "@/services/leetcodeService";
import { useCachedResource } from "@/hooks/useCachedResource";

export function useLeetCodeStats(username, ttlMs = LEETCODE_CACHE_TTL_MS) {
  const fetcher = useCallback(() => fetchLeetCodeStats(username), [username]);

  return useCachedResource({
    cacheKey: `leetcode:${username}`,
    ttlMs,
    fetcher,
  });
}

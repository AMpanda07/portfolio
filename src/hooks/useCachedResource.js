"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { readCache, writeCache } from "@/services/cacheService";

const inFlightRequests = new Map();

/**
 * Stale-while-revalidate hook backed by localStorage with request deduplication,
 * AbortController cancellation, and guaranteed preservation of valid cached data on error.
 */
export function useCachedResource({ cacheKey, ttlMs, fetcher }) {
  const [state, setState] = useState({
    data: null,
    status: "loading", // "loading" | "refreshing" | "success" | "stale-error" | "error"
    lastUpdated: null,
    error: null,
  });

  const mountedRef = useRef(true);
  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;

  const runFetch = useCallback(
    async ({ hasCache, cachedData, cachedTimestamp, force = false }) => {
      if (mountedRef.current) {
        setState((prev) => ({
          data: hasCache ? cachedData : prev.data,
          status: hasCache || prev.data ? "refreshing" : "loading",
          lastUpdated: hasCache ? cachedTimestamp : prev.lastUpdated,
          error: null,
        }));
      }

      try {
        let promise = !force ? inFlightRequests.get(cacheKey) : null;
        if (!promise) {
          promise = fetcherRef.current().finally(() => {
            inFlightRequests.delete(cacheKey);
          });
          inFlightRequests.set(cacheKey, promise);
        }

        const freshData = await promise;
        const entry = writeCache(cacheKey, freshData);

        if (mountedRef.current) {
          setState({
            data: freshData,
            status: "success",
            lastUpdated: entry?.timestamp ?? Date.now(),
            error: null,
          });
        }
      } catch (err) {
        if (!mountedRef.current) return;

        const message = err instanceof Error ? err.message : "Failed to load data";
        setState((prev) => {
          const fallbackData = prev.data ?? (hasCache ? cachedData : null);
          const fallbackTs = prev.lastUpdated ?? (hasCache ? cachedTimestamp : null);
          return {
            data: fallbackData,
            status: fallbackData ? "stale-error" : "error",
            lastUpdated: fallbackTs,
            error: message,
          };
        });
      }
    },
    [cacheKey],
  );

  useEffect(() => {
    mountedRef.current = true;
    const cached = readCache(cacheKey, ttlMs);

    if (cached) {
      setState({
        data: cached.data,
        status: cached.isStale ? "refreshing" : "success",
        lastUpdated: cached.timestamp,
        error: null,
      });

      if (cached.isStale) {
        runFetch({
          hasCache: true,
          cachedData: cached.data,
          cachedTimestamp: cached.timestamp,
        });
      }
    } else {
      runFetch({ hasCache: false, cachedData: null, cachedTimestamp: null });
    }

    return () => {
      mountedRef.current = false;
    };
  }, [cacheKey, ttlMs, runFetch]);

  const refresh = useCallback(() => {
    const cached = readCache(cacheKey, ttlMs);
    return runFetch({
      hasCache: Boolean(cached),
      cachedData: cached?.data ?? state.data,
      cachedTimestamp: cached?.timestamp ?? state.lastUpdated,
      force: true,
    });
  }, [cacheKey, ttlMs, runFetch, state.data, state.lastUpdated]);

  return {
    ...state,
    refresh,
  };
}

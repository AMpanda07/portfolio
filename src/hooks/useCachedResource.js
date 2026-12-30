"use client";

import { useEffect, useRef, useState } from "react";
import { readCache, writeCache } from "@/services/cacheService";

const inFlightRequests = new Map();

function acquireRequest(cacheKey, fetcher) {
  const existing = inFlightRequests.get(cacheKey);
  if (existing && !existing.controller.signal.aborted) {
    existing.subscribers += 1;
    return existing;
  }

  const controller = new AbortController();
  const entry = {
    controller,
    subscribers: 1,
    promise: null,
  };

  entry.promise = Promise.resolve()
    .then(() => fetcher({ signal: controller.signal }))
    .finally(() => {
      if (inFlightRequests.get(cacheKey) === entry) {
        inFlightRequests.delete(cacheKey);
      }
    });

  inFlightRequests.set(cacheKey, entry);
  return entry;
}

function releaseRequest(cacheKey, entry) {
  if (!entry) return;
  entry.subscribers -= 1;
  if (entry.subscribers <= 0) {
    entry.controller.abort();
    if (inFlightRequests.get(cacheKey) === entry) {
      inFlightRequests.delete(cacheKey);
    }
  }
}

/**
 * Stale-while-revalidate hook backed by localStorage.
 * - Immediately displays cached data when available.
 * - Passes AbortController signals through to fetchers.
 * - Deduplicates concurrent requests per cacheKey.
 * - Preserves valid cached data on request failures.
 * - Automatically retries on browser `online` events when empty or stale.
 */
export function useCachedResource({ cacheKey, ttlMs, fetcher }) {
  const [state, setState] = useState({
    data: null,
    status: "loading", // "loading" | "refreshing" | "success" | "stale-error" | "error"
    lastUpdated: null,
    error: null,
  });

  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;

  useEffect(() => {
    let active = true;
    let activeEntry = null;

    const startFetch = ({ cachedData, cachedTimestamp }) => {
      if (active) {
        setState((prev) => {
          const fallbackData = prev.data ?? cachedData ?? null;
          const fallbackTs = prev.lastUpdated ?? cachedTimestamp ?? null;
          return {
            data: fallbackData,
            status: fallbackData ? "refreshing" : "loading",
            lastUpdated: fallbackTs,
            error: null,
          };
        });
      }

      const entry = acquireRequest(cacheKey, (opts) => fetcherRef.current(opts));
      activeEntry = entry;

      entry.promise
        .then((freshData) => {
          const saved = writeCache(cacheKey, freshData);
          if (!active) return;

          setState({
            data: freshData,
            status: "success",
            lastUpdated: saved?.timestamp ?? Date.now(),
            error: null,
          });
        })
        .catch((err) => {
          if (!active || err?.name === "AbortError") return;

          const message = err instanceof Error ? err.message : "Failed to load data";
          setState((prev) => {
            const fallbackData = prev.data ?? cachedData ?? null;
            const fallbackTs = prev.lastUpdated ?? cachedTimestamp ?? null;
            return {
              data: fallbackData,
              status: fallbackData ? "stale-error" : "error",
              lastUpdated: fallbackTs,
              error: message,
            };
          });
        });
    };

    const cached = readCache(cacheKey, ttlMs);
    if (cached) {
      setState({
        data: cached.data,
        status: cached.isStale ? "refreshing" : "success",
        lastUpdated: cached.timestamp,
        error: null,
      });

      if (cached.isStale) {
        startFetch({ cachedData: cached.data, cachedTimestamp: cached.timestamp });
      }
    } else {
      startFetch({ cachedData: null, cachedTimestamp: null });
    }

    const handleOnline = () => {
      const latest = readCache(cacheKey, ttlMs);
      if (!latest || latest.isStale) {
        startFetch({
          cachedData: latest?.data ?? null,
          cachedTimestamp: latest?.timestamp ?? null,
        });
      }
    };

    window.addEventListener("online", handleOnline);

    return () => {
      active = false;
      window.removeEventListener("online", handleOnline);
      releaseRequest(cacheKey, activeEntry);
    };
  }, [cacheKey, ttlMs]);

  return state;
}

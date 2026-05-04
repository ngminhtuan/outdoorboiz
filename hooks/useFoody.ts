"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Restaurant, ApiResponse } from "@/lib/types";
import { processApiResponse } from "@/lib/transform";

interface UseFoodyResult {
  restaurants: Restaurant[];
  loading: boolean;
  initialLoading: boolean;
  error: string | null;
  hasMore: boolean;
  loadMore: () => void;
}

export function useFoody(): UseFoodyResult {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);

  const batchRef = useRef(0);
  const counterRef = useRef(0);
  const loadingRef = useRef(false); // avoid stale closure

  const fetchBatch = useCallback(async (batch: number) => {
    if (loadingRef.current) return;
    loadingRef.current = true;
    setLoading(true);
    setError(null);

    const pageA = batch * 2 + 1;
    const pageB = batch * 2 + 2;

    try {
      const [resA, resB] = await Promise.all([
        fetch(`/api/restaurants?page=${pageA}`),
        fetch(`/api/restaurants?page=${pageB}`),
      ]);

      if (!resA.ok || !resB.ok) throw new Error("Failed to fetch restaurants");

      const [dataA, dataB]: [ApiResponse, ApiResponse] = await Promise.all([
        resA.json(),
        resB.json(),
      ]);

      const newA = processApiResponse(dataA, counterRef.current);
      counterRef.current += newA.length;
      const newB = processApiResponse(dataB, counterRef.current);
      counterRef.current += newB.length;

      setRestaurants((prev) => {
        const seen = new Set(prev.map((r) => r.id));
        return [...prev, ...[...newA, ...newB].filter((r) => !seen.has(r.id))];
      });

      const bothEmpty = dataA.searchItems.length === 0 && dataB.searchItems.length === 0;
      setHasMore(!bothEmpty);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      loadingRef.current = false;
      setLoading(false);
      setInitialLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBatch(0);
    batchRef.current = 1;
  }, [fetchBatch]);

  const loadMore = useCallback(() => {
    if (!loadingRef.current && hasMore) {
      fetchBatch(batchRef.current);
      batchRef.current += 1;
    }
  }, [hasMore, fetchBatch]);

  return { restaurants, loading, initialLoading, error, hasMore, loadMore };
}

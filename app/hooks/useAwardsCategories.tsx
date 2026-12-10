"use client";

import { AwardCategory } from "@/lib/types";
import { useState, useEffect, useCallback } from "react";
import { fetchAwardsCategories } from "../services/api";

interface UseAwardsCategoriesState {
  categories: AwardCategory[];
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

/** Uses the categories the server already loaded; fetches them only if there are none. */
export function useAwardsCategories(
  initialCategories: AwardCategory[] = [],
): UseAwardsCategoriesState {
  const hasInitial = initialCategories.length > 0;
  const [categories, setCategories] = useState<AwardCategory[]>(initialCategories);
  const [isLoading, setIsLoading] = useState(!hasInitial);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const { categories } = await fetchAwardsCategories();
      setCategories(categories);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred while fetching categories.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!hasInitial) load();
  }, [load, hasInitial]);

  return { categories, isLoading, error, refetch: load };
}

import { AwardCategory } from "@/lib/types";

const API_CONFIG = {
  BASE_URL: "https://backend.igasummit.com/api/",
};

interface FetchCategoriesResult {
  categories: AwardCategory[];
}

export async function fetchAwardsCategories(): Promise<FetchCategoriesResult> {
  const response = await fetch(`${API_CONFIG.BASE_URL}awards/categories/`, {
    headers: { "Content-Type": "application/json" },
    next: { revalidate: 300 }, // ISR: revalidate every 5 minutes (Next.js only — safe to remove outside Next.js)
  });

  if (!response.ok) {
    throw new Error(
      `Failed to fetch awards categories: ${response.status} ${response.statusText}`,
    );
  }

  const data = await response.json();

  // The API may return an array directly or wrapped in an object — handle both
  const raw: unknown[] = Array.isArray(data)
    ? data
    : (data?.categories ?? data?.results ?? []);

  // Sort by priority ascending so lower numbers appear first
  const categories = (raw as AwardCategory[]).sort(
    (a, b) => a.priority - b.priority,
  );

  return { categories };
}

import type { SearchFilters } from "@/types/search";



const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

interface SearchApiResponse {
  filters: SearchFilters;
}

export async function searchWithBackend(query: string): Promise<SearchFilters> {
  if (!API_BASE_URL) {
    throw new Error("آدرس API تنظیم نشده است.");
  }
  const response = await fetch(`${API_BASE_URL}/api/search`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query }),
  });
  if (!response.ok) {
    throw new Error(`خطا در ارتباط با سرور: ${response.status}`);
  }
  const data: SearchApiResponse = await response.json();
  return data.filters;
}
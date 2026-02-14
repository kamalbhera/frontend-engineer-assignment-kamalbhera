import { CampaignData, SortConfig } from "@/types";

// Sort the data based on column and direction
export function sortData(
  data: CampaignData[],
  sortConfig: SortConfig | null
): CampaignData[] {
  if (!sortConfig || sortConfig.direction === null) {
    return data;
  }

  return [...data].sort((a, b) => {
    const aValue = a[sortConfig.key];
    const bValue = b[sortConfig.key];

    if (aValue === bValue) return 0;

    let comparison = 0;
    if (typeof aValue === "string" && typeof bValue === "string") {
      comparison = aValue.localeCompare(bValue);
    } else if (typeof aValue === "number" && typeof bValue === "number") {
      comparison = aValue - bValue;
    }

    return sortConfig.direction === "asc" ? comparison : -comparison;
  });
}

export function filterData(
  data: CampaignData[],
  searchTerm: string,
  categoryFilter: string
): CampaignData[] {
  let filtered = data;

  if (searchTerm) {
    const lowerSearch = searchTerm.toLowerCase();
    filtered = filtered.filter(
      (item) =>
        item.title?.toLowerCase().includes(lowerSearch) ||
        item.description?.toLowerCase().includes(lowerSearch) ||
        item.brand?.toLowerCase().includes(lowerSearch) ||
        item.category?.toLowerCase().includes(lowerSearch)
    );
  }

  if (categoryFilter && categoryFilter !== "all") {
    filtered = filtered.filter((item) => item.category === categoryFilter);
  }

  return filtered;
}

// Get unique categories for the filter dropdown
export function getUniqueCategories(data: CampaignData[]): string[] {
  const categories = new Set(data.map((item) => item.category));
  return Array.from(categories).sort();
}

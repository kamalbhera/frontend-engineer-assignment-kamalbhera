export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  category: string;
  thumbnail: string;
}

export interface CampaignData extends Product {
  impressions: number;
  clicks: number;
  conversions: number;
  spend: number;
  ctr: number;
  conversionRate: number;
  roi: number;
}

export type SortDirection = "asc" | "desc" | null;

export interface SortConfig {
  key: keyof CampaignData;
  direction: SortDirection;
}

export interface ColumnConfig {
  key: keyof CampaignData;
  label: string;
  visible: boolean;
  width: number;
  minWidth: number;
  sortable: boolean;
  filterable: boolean;
}

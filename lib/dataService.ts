import { Product, CampaignData } from "@/types";

const BASE_URL = "https://dummyjson.com/products";

export async function fetchProducts(): Promise<Product[]> {
  try {
    const response = await fetch(`${BASE_URL}?limit=100&skip=0`);
    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }
    const data = await response.json();
    return data.products;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
}

function generateRandomMetrics() {
  const impressions = Math.floor(Math.random() * 100000) + 10000;
  const clicks = Math.floor(impressions * (Math.random() * 0.05 + 0.01));
  const conversions = Math.floor(clicks * (Math.random() * 0.1 + 0.02));
  const spend = Math.floor(Math.random() * 5000) + 500;
  const ctr = (clicks / impressions) * 100;
  const conversionRate = (conversions / clicks) * 100;
  const revenue = conversions * (Math.random() * 100 + 50);
  const roi = ((revenue - spend) / spend) * 100;

  return {
    impressions,
    clicks,
    conversions,
    spend,
    ctr: Number(ctr.toFixed(2)),
    conversionRate: Number(conversionRate.toFixed(2)),
    roi: Number(roi.toFixed(2)),
  };
}

function enrichProductWithMetrics(product: Product): CampaignData {
  return {
    ...product,
    ...generateRandomMetrics(),
  };
}

function generateSyntheticProduct(
  baseProduct: Product,
  newId: number
): CampaignData {
  const variations = [
    "Premium",
    "Deluxe",
    "Standard",
    "Pro",
    "Elite",
    "Basic",
    "Advanced",
    "Ultimate",
  ];
  const variation = variations[Math.floor(Math.random() * variations.length)];

  return {
    ...baseProduct,
    id: newId,
    title: `${baseProduct.title} - ${variation}`,
    price: Number((baseProduct.price * (Math.random() * 0.4 + 0.8)).toFixed(2)),
    discountPercentage: Number((Math.random() * 20).toFixed(2)),
    rating: Number((Math.random() * 2 + 3).toFixed(2)),
    stock: Math.floor(Math.random() * 200) + 10,
    ...generateRandomMetrics(),
  };
}

// Generate synthetic campaign data to reach target size
export async function generateLargeDataset(
  targetSize: number = 5000
): Promise<CampaignData[]> {
  // Fetch real products from API
  const products = await fetchProducts();
  
  // Add campaign metrics to real products
  const enrichedProducts = products.map(enrichProductWithMetrics);
  
  const result: CampaignData[] = [...enrichedProducts];
  
  // Generate synthetic products to reach target size
  let currentId = products.length + 1;
  while (result.length < targetSize) {
    const baseProduct = products[Math.floor(Math.random() * products.length)];
    result.push(generateSyntheticProduct(baseProduct, currentId++));
  }
  
  return result;
}

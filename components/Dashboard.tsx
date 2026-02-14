"use client";

import React, { useState, useEffect, useMemo } from "react";
import { CampaignData, ColumnConfig, SortConfig } from "@/types";
import { generateLargeDataset } from "@/lib/dataService";
import { sortData, filterData, getUniqueCategories } from "@/lib/dataUtils";
import DataTable from "./DataTable";
import FilterControls from "./FilterControls";
import ColumnManager from "./ColumnManager";

// Column configuration
const initialColumns: ColumnConfig[] = [
  { key: "id", label: "ID", visible: true, width: 80, minWidth: 60, sortable: true, filterable: false },
  { key: "title", label: "Campaign Name", visible: true, width: 250, minWidth: 150, sortable: true, filterable: true },
  { key: "category", label: "Category", visible: true, width: 150, minWidth: 100, sortable: true, filterable: true },
  { key: "brand", label: "Brand", visible: true, width: 140, minWidth: 100, sortable: true, filterable: true },
  { key: "impressions", label: "Impressions", visible: true, width: 130, minWidth: 100, sortable: true, filterable: false },
  { key: "clicks", label: "Clicks", visible: true, width: 110, minWidth: 80, sortable: true, filterable: false },
  { key: "conversions", label: "Conversions", visible: true, width: 130, minWidth: 100, sortable: true, filterable: false },
  { key: "spend", label: "Spend", visible: true, width: 120, minWidth: 80, sortable: true, filterable: false },
  { key: "ctr", label: "CTR %", visible: true, width: 100, minWidth: 80, sortable: true, filterable: false },
  { key: "conversionRate", label: "Conv. Rate %", visible: true, width: 130, minWidth: 100, sortable: true, filterable: false },
  { key: "roi", label: "ROI %", visible: true, width: 100, minWidth: 80, sortable: true, filterable: false },
  { key: "price", label: "Price", visible: true, width: 100, minWidth: 80, sortable: true, filterable: false },
  { key: "rating", label: "Rating", visible: true, width: 100, minWidth: 80, sortable: true, filterable: false },
  { key: "stock", label: "Stock", visible: true, width: 100, minWidth: 80, sortable: true, filterable: false },
];

export default function Dashboard() {
  const [rawData, setRawData] = useState<CampaignData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Filter and sort state
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);
  const [columns, setColumns] = useState<ColumnConfig[]>(initialColumns);

  // Load data on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const data = await generateLargeDataset(5000);
        console.log('Loaded campaign data:', data.length, 'rows');
        setRawData(data);
      } catch (err) {
        setError("Failed to load campaign data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Get unique categories for dropdown
  const categories = useMemo(() => getUniqueCategories(rawData), [rawData]);

  // Apply filters
  const filteredData = useMemo(
    () => filterData(rawData, searchTerm, categoryFilter),
    [rawData, searchTerm, categoryFilter]
  );

  // Apply sorting
  const sortedData = useMemo(
    () => sortData(filteredData, sortConfig),
    [filteredData, sortConfig]
  );

  const handleSort = (key: keyof CampaignData) => {
    setSortConfig((current) => {
      if (!current || current.key !== key) {
        return { key, direction: "asc" };
      }
      if (current.direction === "asc") {
        return { key, direction: "desc" };
      }
      return null;
    });
  };

  const handleResize = (key: keyof CampaignData, width: number) => {
    setColumns((cols) =>
      cols.map((col) => (col.key === key ? { ...col, width } : col))
    );
  };

  const handleToggleColumn = (key: keyof CampaignData) => {
    setColumns((cols) =>
      cols.map((col) =>
        col.key === key ? { ...col, visible: !col.visible } : col
      )
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600">Loading campaign data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <h2 className="text-red-800 font-semibold mb-2">Error</h2>
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div>
      <FilterControls
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        categoryFilter={categoryFilter}
        onCategoryChange={setCategoryFilter}
        categories={categories}
      />
      <ColumnManager columns={columns} onToggleColumn={handleToggleColumn} />
      <DataTable
        data={sortedData}
        columns={columns}
        sortConfig={sortConfig}
        onSort={handleSort}
        onResize={handleResize}
      />
    </div>
  );
}

"use client";

import React from "react";
import { CampaignData, ColumnConfig } from "@/types";

interface TableRowProps {
  data: CampaignData;
  columns: ColumnConfig[];
  style: React.CSSProperties;
}

export default function TableRow({ data, columns, style }: TableRowProps) {
  const visibleColumns = columns.filter((col) => col.visible);

  const formatValue = (value: string | number | undefined, key: keyof CampaignData) => {
    if (value === undefined || value === null) {
      return "—";
    }
    if (typeof value === "number") {
      if (key === "price" || key === "spend") {
        return `$${value.toFixed(2)}`;
      }
      if (
        key === "ctr" ||
        key === "conversionRate" ||
        key === "roi" ||
        key === "discountPercentage"
      ) {
        return `${value.toFixed(2)}%`;
      }
      if (key === "rating") {
        return value.toFixed(1);
      }
      return value.toLocaleString();
    }
    return value;
  };

  return (
    <div
      className="flex border-b border-gray-200 hover:bg-blue-50 transition-colors"
      style={style}
    >
      {visibleColumns.map((column) => (
        <div
          key={String(column.key)}
          className="px-4 py-3 text-sm text-gray-900 border-r border-gray-200 last:border-r-0 overflow-hidden"
          style={{ width: column.width, minWidth: column.minWidth }}
          title={String(data[column.key] ?? "")}
        >
          <div className="truncate">
            {formatValue(data[column.key], column.key)}
          </div>
        </div>
      ))}
    </div>
  );
}

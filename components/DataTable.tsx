"use client";

import React, { useMemo } from "react";
import { CampaignData, ColumnConfig, SortConfig } from "@/types";
import { useVirtualScroll } from "@/hooks/useVirtualScroll";
import TableHeader from "./TableHeader";
import TableRow from "./TableRow";

interface DataTableProps {
  data: CampaignData[];
  columns: ColumnConfig[];
  sortConfig: SortConfig | null;
  onSort: (key: keyof CampaignData) => void;
  onResize: (key: keyof CampaignData, width: number) => void;
}

const ROW_HEIGHT = 52;
const CONTAINER_HEIGHT = 600;

export default function DataTable({
  data,
  columns,
  sortConfig,
  onSort,
  onResize,
}: DataTableProps) {
  const { virtualItems, totalHeight, containerRef } = useVirtualScroll({
    itemCount: data.length,
    itemHeight: ROW_HEIGHT,
    containerHeight: CONTAINER_HEIGHT,
    overscan: 10,
  });

  return (
    <div className="border border-gray-300 rounded-lg overflow-hidden bg-white shadow-lg">
      <TableHeader
        columns={columns}
        sortConfig={sortConfig}
        onSort={onSort}
        onResize={onResize}
        onToggleColumn={() => {}}
      />
      <div
        ref={containerRef}
        className="overflow-auto"
        style={{ height: CONTAINER_HEIGHT }}
      >
        <div style={{ height: totalHeight, position: "relative" }}>
          {virtualItems.map(({ index, start }) => (
            <TableRow
              key={data[index].id}
              data={data[index]}
              columns={columns}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: ROW_HEIGHT,
                transform: `translateY(${start}px)`,
              }}
            />
          ))}
        </div>
      </div>
      <div className="px-4 py-3 bg-gray-50 border-t border-gray-300 text-sm text-gray-600">
        Showing {data.length.toLocaleString()} rows
      </div>
    </div>
  );
}

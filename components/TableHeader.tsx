"use client";

import React, { useState, useRef, useCallback } from "react";
import { ColumnConfig, CampaignData, SortConfig } from "@/types";

interface TableHeaderProps {
  columns: ColumnConfig[];
  sortConfig: SortConfig | null;
  onSort: (key: keyof CampaignData) => void;
  onResize: (key: keyof CampaignData, width: number) => void;
  onToggleColumn: (key: keyof CampaignData) => void;
}

export default function TableHeader({
  columns,
  sortConfig,
  onSort,
  onResize,
  onToggleColumn,
}: TableHeaderProps) {
  const [resizing, setResizing] = useState<keyof CampaignData | null>(null);
  const startXRef = useRef(0);
  const startWidthRef = useRef(0);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent, columnKey: keyof CampaignData, currentWidth: number) => {
      e.preventDefault();
      setResizing(columnKey);
      startXRef.current = e.clientX;
      startWidthRef.current = currentWidth;
    },
    []
  );

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!resizing) return;

      const diff = e.clientX - startXRef.current;
      const newWidth = Math.max(100, startWidthRef.current + diff);
      onResize(resizing, newWidth);
    },
    [resizing, onResize]
  );

  const handleMouseUp = useCallback(() => {
    setResizing(null);
  }, []);

  React.useEffect(() => {
    if (resizing) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };
    }
  }, [resizing, handleMouseMove, handleMouseUp]);

  const visibleColumns = columns.filter((col) => col.visible);

  return (
    <div className="flex bg-gray-100 border-b-2 border-gray-300 sticky top-0 z-10">
      {visibleColumns.map((column) => {
        const isSorted = sortConfig?.key === column.key;
        const direction = isSorted ? sortConfig.direction : null;

        return (
          <div
            key={String(column.key)}
            className="relative flex items-center border-r border-gray-300 last:border-r-0"
            style={{ width: column.width, minWidth: column.minWidth }}
          >
            <button
              onClick={() => column.sortable && onSort(column.key)}
              className={`flex-1 px-4 py-3 text-left font-semibold text-sm text-gray-700 hover:bg-gray-200 transition-colors ${
                column.sortable ? "cursor-pointer" : "cursor-default"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="truncate">{column.label}</span>
                {column.sortable && (
                  <span className="ml-2 flex-shrink-0">
                    {direction === "asc" && "↑"}
                    {direction === "desc" && "↓"}
                    {direction === null && "↕"}
                  </span>
                )}
              </div>
            </button>
            <div
              className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-blue-500 group"
              onMouseDown={(e) => handleMouseDown(e, column.key, column.width)}
            >
              <div className="w-1 h-full group-hover:bg-blue-500"></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

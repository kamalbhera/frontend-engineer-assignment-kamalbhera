"use client";

import React, { useState } from "react";
import { ColumnConfig, CampaignData } from "@/types";

interface ColumnManagerProps {
  columns: ColumnConfig[];
  onToggleColumn: (key: keyof CampaignData) => void;
}

export default function ColumnManager({
  columns,
  onToggleColumn,
}: ColumnManagerProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative mb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors font-medium"
      >
        Manage Columns
      </button>
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          ></div>
          <div className="absolute left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 z-20 max-h-96 overflow-y-auto">
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-3">
                Show/Hide Columns
              </h3>
              <div className="space-y-2">
                {columns.map((column) => (
                  <label
                    key={String(column.key)}
                    className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-2 rounded"
                  >
                    <input
                      type="checkbox"
                      checked={column.visible}
                      onChange={() => onToggleColumn(column.key)}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">
                      {column.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

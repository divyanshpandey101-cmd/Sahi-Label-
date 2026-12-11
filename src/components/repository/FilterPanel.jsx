import React from "react";
import { Filter, RotateCcw, ArrowUpDown, Calendar, Building2 } from "lucide-react";

export default function FilterPanel({
  statusFilter,
  onStatusChange,
  dateFilter,
  onDateChange,
  manufacturerFilter,
  onManufacturerChange,
  manufacturers = [],
  sortBy,
  onSortChange,
  onResetFilters,
  isFiltered = false
}) {
  const statusOptions = [
    { id: "All", label: "All Records" },
    { id: "Compliant", label: "Compliant" },
    { id: "Non-Compliant", label: "Non-Compliant" },
    { id: "Needs Review", label: "Needs Review" }
  ];

  return (
    <div className="filter-controls-row">
      <div className="filter-groups">
        <span className="filter-label-text">
          <Filter size={13} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} />
          Status:
        </span>

        {/* Status Segmented Buttons */}
        <div className="status-pill-group">
          {statusOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`status-pill-btn ${statusFilter === opt.id ? "active" : ""}`}
              onClick={() => onStatusChange(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Date Filter Dropdown */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
          <select
            className="filter-select"
            value={dateFilter}
            onChange={(e) => onDateChange(e.target.value)}
            title="Filter by Inspection Date"
          >
            <option value="all">Date: All Time</option>
            <option value="today">Date: Today</option>
            <option value="7days">Date: Last 7 Days</option>
            <option value="30days">Date: Last 30 Days</option>
          </select>
        </div>

        {/* Manufacturer Filter Dropdown */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
          <select
            className="filter-select"
            value={manufacturerFilter}
            onChange={(e) => onManufacturerChange(e.target.value)}
            title="Filter by Manufacturer"
          >
            <option value="all">Manufacturer: All</option>
            {manufacturers.map((mfg) => (
              <option key={mfg} value={mfg}>
                {mfg}
              </option>
            ))}
          </select>
        </div>

        {/* Sort By Dropdown */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
          <select
            className="filter-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            title="Sort Records"
          >
            <option value="newest">Sort: Newest First</option>
            <option value="oldest">Sort: Oldest First</option>
            <option value="most-violations">Sort: Most Violations</option>
            <option value="product-az">Sort: Product (A-Z)</option>
          </select>
        </div>
      </div>

      {/* Reset Filter Action */}
      {isFiltered && (
        <button
          type="button"
          className="reset-filters-btn"
          onClick={onResetFilters}
          title="Reset all filters and search"
        >
          <RotateCcw size={14} />
          <span>Reset Filters</span>
        </button>
      )}
    </div>
  );
}

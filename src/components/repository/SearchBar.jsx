import React from "react";
import { Search, X } from "lucide-react";

export default function SearchBar({ searchQuery, onSearchChange, onClearSearch }) {
  return (
    <div className="search-input-wrapper">
      <Search size={18} className="search-icon" />
      <input
        type="text"
        className="search-input"
        placeholder="Search by Product Name, Manufacturer, or Scan ID (e.g., 'Namkeen', 'ABC Foods', 'SL-0001')..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      {searchQuery && (
        <button
          type="button"
          className="search-clear-btn"
          onClick={onClearSearch}
          title="Clear search"
          aria-label="Clear search"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}

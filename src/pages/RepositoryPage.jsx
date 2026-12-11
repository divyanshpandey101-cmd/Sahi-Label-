import React, { useState, useEffect, useMemo } from "react";
import { Database, RefreshCw, Download, FileSpreadsheet } from "lucide-react";
import SearchBar from "../components/repository/SearchBar";
import FilterPanel from "../components/repository/FilterPanel";
import ScanTable from "../components/repository/ScanTable";
import { scanService } from "../services/scanService";

export default function RepositoryPage({
  onSelectScan,
  initialStatusFilter = "All"
}) {
  const [scans, setScans] = useState([]);
  const [manufacturers, setManufacturers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState(initialStatusFilter);
  const [dateFilter, setDateFilter] = useState("all");
  const [manufacturerFilter, setManufacturerFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  // Load scans from service
  const loadData = async () => {
    setLoading(true);
    try {
      const data = await scanService.fetchScans();
      setScans(data);
      const mfgs = await scanService.getUniqueManufacturers();
      setManufacturers(mfgs);
    } catch (err) {
      console.error("Error loading scans repository:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Update status filter if initialStatusFilter changes (e.g. from dashboard card click)
  useEffect(() => {
    if (initialStatusFilter) {
      setStatusFilter(initialStatusFilter);
    }
  }, [initialStatusFilter]);

  // Combined Search + Multi-Filter + Sort Pipeline
  const filteredScans = useMemo(() => {
    return scans
      .filter((scan) => {
        // 1. Search Query Filter (Product Name, Manufacturer, Scan ID)
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchId = scan.id.toLowerCase().includes(q);
          const matchProduct = scan.productName.toLowerCase().includes(q);
          const matchMfg = scan.manufacturer.toLowerCase().includes(q);
          const matchCategory = scan.category?.toLowerCase().includes(q);

          if (!matchId && !matchProduct && !matchMfg && !matchCategory) {
            return false;
          }
        }

        // 2. Compliance Status Filter
        if (statusFilter !== "All") {
          if (scan.overallStatus.toLowerCase() !== statusFilter.toLowerCase()) {
            return false;
          }
        }

        // 3. Manufacturer Filter
        if (manufacturerFilter !== "all") {
          if (scan.manufacturer !== manufacturerFilter) {
            return false;
          }
        }

        // 4. Date Filter
        if (dateFilter !== "all") {
          const scanDate = new Date(scan.timestamp);
          const now = new Date();
          const diffDays = (now - scanDate) / (1000 * 60 * 60 * 24);

          if (dateFilter === "today" && diffDays > 1) {
            return false;
          }
          if (dateFilter === "7days" && diffDays > 7) {
            return false;
          }
          if (dateFilter === "30days" && diffDays > 30) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        // Sort ordering
        if (sortBy === "newest") {
          return new Date(b.timestamp) - new Date(a.timestamp);
        }
        if (sortBy === "oldest") {
          return new Date(a.timestamp) - new Date(b.timestamp);
        }
        if (sortBy === "most-violations") {
          return b.failedChecks - a.failedChecks || b.warningChecks - a.warningChecks;
        }
        if (sortBy === "product-az") {
          return a.productName.localeCompare(b.productName);
        }
        return 0;
      });
  }, [scans, searchQuery, statusFilter, dateFilter, manufacturerFilter, sortBy]);

  const isFiltered =
    searchQuery !== "" ||
    statusFilter !== "All" ||
    dateFilter !== "all" ||
    manufacturerFilter !== "all" ||
    sortBy !== "newest";

  const handleResetFilters = () => {
    setSearchQuery("");
    setStatusFilter("All");
    setDateFilter("all");
    setManufacturerFilter("all");
    setSortBy("newest");
  };

  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Legal Metrology Inspection Repository</h1>
          <p className="page-desc">
            Complete database of inspected packaged commodities, extracted declarations, and statutory compliance status.
          </p>
        </div>

        <div className="header-action-group">
          <button
            type="button"
            className="btn-secondary"
            onClick={loadData}
            title="Reload repository from service"
          >
            <RefreshCw size={15} />
            <span>Reload</span>
          </button>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="repository-toolbar-card">
        {/* Dynamic Search Bar */}
        <div className="search-bar-row">
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onClearSearch={() => setSearchQuery("")}
          />
        </div>

        {/* Filter Controls */}
        <FilterPanel
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          dateFilter={dateFilter}
          onDateChange={setDateFilter}
          manufacturerFilter={manufacturerFilter}
          onManufacturerChange={setManufacturerFilter}
          manufacturers={manufacturers}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onResetFilters={handleResetFilters}
          isFiltered={isFiltered}
        />
      </div>

      {/* Results Summary Row */}
      <div className="results-summary-row">
        <span>
          Showing <strong className="results-count-bold">{filteredScans.length}</strong> of{" "}
          <strong className="results-count-bold">{scans.length}</strong> total records
          {searchQuery && (
            <span>
              {" "}
              matching "<strong>{searchQuery}</strong>"
            </span>
          )}
          {statusFilter !== "All" && (
            <span>
              {" "}
              with status: <strong>{statusFilter}</strong>
            </span>
          )}
        </span>

        {isFiltered && (
          <span style={{ fontSize: "0.76rem", color: "#64748b" }}>
            Filters Active
          </span>
        )}
      </div>

      {/* Repository Data Table */}
      {loading ? (
        <div style={{ textAlign: "center", padding: "4rem 2rem", color: "#64748b" }}>
          <p>Querying Legal Metrology repository records...</p>
        </div>
      ) : (
        <ScanTable
          scans={filteredScans}
          onSelectScan={onSelectScan}
          onResetFilters={handleResetFilters}
        />
      )}
    </div>
  );
}

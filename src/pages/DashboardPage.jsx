import React, { useState, useEffect } from "react";
import { RefreshCw, PlusCircle, Database, ShieldAlert, FileSearch } from "lucide-react";
import OverviewStats from "../components/dashboard/OverviewStats";
import ComplianceCharts from "../components/dashboard/ComplianceCharts";
import RecentScansWidget from "../components/dashboard/RecentScansWidget";
import { scanService } from "../services/scanService";

export default function DashboardPage({ onNavigate, onSelectScan, onSetRepositoryFilter }) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadStats = async () => {
    try {
      const data = await scanService.fetchDashboardStats();
      setStats(data);
    } catch (err) {
      console.error("Failed to load dashboard stats:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    loadStats();
  };

  const handleStatCardClick = (statusFilter) => {
    if (onSetRepositoryFilter) {
      onSetRepositoryFilter(statusFilter);
    }
    onNavigate("repository");
  };

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "4rem 2rem", color: "#64748b" }}>
        <RefreshCw size={32} className="animate-spin" style={{ animation: "spin 1s linear infinite" }} />
        <p style={{ marginTop: "1rem", fontWeight: 600 }}>Loading Officer Dashboard...</p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Page Title & Actions */}
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Officer Inspection Dashboard</h1>
          <p className="page-desc">
            Legal Metrology (Packaged Commodities) Rules, 2011 • Real-time Compliance Monitoring
          </p>
        </div>

        <div className="header-action-group">
          <button
            type="button"
            className="btn-secondary"
            onClick={handleRefresh}
            disabled={refreshing}
            title="Refresh inspection statistics"
          >
            <RefreshCw size={15} style={{ animation: refreshing ? "spin 1s linear infinite" : "none" }} />
            <span>{refreshing ? "Refreshing..." : "Refresh Data"}</span>
          </button>

          <button
            type="button"
            className="btn-primary"
            onClick={() => onNavigate("repository")}
            title="Open Complete Repository"
          >
            <Database size={15} />
            <span>Open Repository</span>
          </button>
        </div>
      </div>

      {/* Overview Stat Cards (Total, Compliant, Non-Compliant, Needs Review) */}
      <OverviewStats stats={stats} onFilterSelect={handleStatCardClick} />

      {/* Visual Analytics & Breakdown */}
      <ComplianceCharts stats={stats} />

      {/* Recent Scans Table Widget */}
      <RecentScansWidget
        scans={stats?.recentScans || []}
        onSelectScan={onSelectScan}
        onViewAll={() => onNavigate("repository")}
      />
    </div>
  );
}

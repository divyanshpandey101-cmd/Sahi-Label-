import React, { useState, useEffect } from "react";
import Header from "./components/common/Header";
import Sidebar from "./components/common/Sidebar";
import DashboardPage from "./pages/DashboardPage";
import RepositoryPage from "./pages/RepositoryPage";
import ScanDetailPage from "./pages/ScanDetailPage";
import RulesReferencePage from "./pages/RulesReferencePage";
import { scanService } from "./services/scanService";

export default function App() {
  const [activePage, setActivePage] = useState("dashboard"); // 'dashboard' | 'repository' | 'details' | 'rules'
  const [selectedScanId, setSelectedScanId] = useState(null);
  const [repositoryFilter, setRepositoryFilter] = useState("All");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [totalScansCount, setTotalScansCount] = useState(0);

  useEffect(() => {
    // Initial fetch to get scan count for sidebar badge
    scanService.fetchScans().then((scans) => {
      setTotalScansCount(scans.length);
    });
  }, []);

  const handleNavigate = (pageId) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectScan = (scanId) => {
    setSelectedScanId(scanId);
    setActivePage("details");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleStatCardClick = (status) => {
    setRepositoryFilter(status);
    setActivePage("repository");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <Sidebar
        activePage={activePage}
        onNavigate={handleNavigate}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        totalScansCount={totalScansCount}
      />

      {/* Main Wrapper */}
      <div className="main-wrapper">
        <Header
          onToggleSidebar={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          activePage={activePage}
          onNavigate={handleNavigate}
        />

        <main className="content-area">
          {activePage === "dashboard" && (
            <DashboardPage
              onNavigate={handleNavigate}
              onSelectScan={handleSelectScan}
              onSetRepositoryFilter={handleStatCardClick}
            />
          )}

          {activePage === "repository" && (
            <RepositoryPage
              onSelectScan={handleSelectScan}
              initialStatusFilter={repositoryFilter}
            />
          )}

          {activePage === "details" && (
            <ScanDetailPage
              scanId={selectedScanId}
              onBack={() => handleNavigate("repository")}
              onNavigate={handleNavigate}
            />
          )}

          {activePage === "rules" && (
            <RulesReferencePage onNavigate={handleNavigate} />
          )}
        </main>
      </div>
    </div>
  );
}

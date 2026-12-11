import React from "react";
import {
  LayoutDashboard,
  Database,
  BookOpen,
  Info,
  ShieldCheck,
  X,
  ExternalLink
} from "lucide-react";

export default function Sidebar({
  activePage,
  onNavigate,
  mobileOpen,
  onCloseMobile,
  totalScansCount = 0
}) {
  const navItems = [
    {
      id: "dashboard",
      label: "Officer Dashboard",
      icon: LayoutDashboard,
      badge: null
    },
    {
      id: "repository",
      label: "Scan Repository",
      icon: Database,
      badge: totalScansCount > 0 ? totalScansCount : null
    },
    {
      id: "rules",
      label: "LM Rules Reference",
      icon: BookOpen,
      badge: "LM01–06"
    }
  ];

  return (
    <>
      <div
        className={`sidebar-backdrop ${mobileOpen ? "active" : ""}`}
        onClick={onCloseMobile}
      />
      <aside className={`sidebar ${mobileOpen ? "mobile-open" : ""}`}>
        <div className="sidebar-brand">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div className="sidebar-brand-title">
              <ShieldCheck size={22} color="#60a5fa" />
              <span>SAHI LABEL</span>
            </div>
            {mobileOpen && (
              <button
                type="button"
                onClick={onCloseMobile}
                style={{ color: "#94a3b8", padding: "0.25rem" }}
              >
                <X size={20} />
              </button>
            )}
          </div>
          <div className="sidebar-brand-subtitle">
            Dept. of Consumer Affairs • Legal Metrology
          </div>
        </div>

        <div className="sidebar-section-label">Inspection Navigation</div>

        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              activePage === item.id ||
              (activePage === "details" && item.id === "repository");

            return (
              <button
                key={item.id}
                type="button"
                className={`nav-link ${isActive ? "active" : ""}`}
                onClick={() => {
                  onNavigate(item.id);
                  onCloseMobile();
                }}
              >
                <Icon size={18} />
                <span>{item.label}</span>
                {item.badge && <span className="nav-badge">{item.badge}</span>}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="module-badge-box">
            <div className="module-tag">Assigned Module 4</div>
            <div className="module-name">Dashboard & Repository</div>
            <div className="module-lead">Lead: Chitranshi</div>
          </div>
        </div>
      </aside>
    </>
  );
}

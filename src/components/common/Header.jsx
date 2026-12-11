import React from "react";
import { ShieldCheck, Menu, UserCheck, Scale } from "lucide-react";

export default function Header({ onToggleSidebar, activePage, onNavigate }) {
  return (
    <header className="gov-header">
      <div className="gov-tricolor-banner" />
      <div className="header-inner">
        <div className="header-brand-group">
          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={onToggleSidebar}
            aria-label="Toggle Navigation Menu"
          >
            <Menu size={20} />
          </button>

          <div
            className="emblem-shield"
            style={{ cursor: "pointer" }}
            onClick={() => onNavigate("dashboard")}
            title="Go to Dashboard"
          >
            <Scale size={24} strokeWidth={2.2} />
          </div>

          <div className="brand-text-block">
            <div className="brand-row">
              <span className="brand-title">
                SAHI <span className="brand-title-accent">LABEL</span>
              </span>
              <span className="portal-tag">Legal Metrology Portal</span>
            </div>
            <div className="brand-subtitle-row">
              <span className="brand-subtitle">
                Legal Metrology Compliance Scanner
              </span>
              <span className="brand-divider">•</span>
              <span className="brand-motto">Scan. Verify. Record.</span>
            </div>
          </div>
        </div>

        <div className="header-officer-group">
          <div className="sih-badge" title="SIH 2026 Problem Statement 26034">
            <span className="sih-dot" />
            <span>SIH 2026 • PS #26034</span>
          </div>

          <div className="officer-profile-card">
            <div className="officer-avatar" title="Officer In-Charge">
              <span>C</span>
            </div>
            <div className="officer-meta">
              <span className="officer-name">Insp. Chitranshi</span>
              <span className="officer-role">Dashboard & Repository Lead</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

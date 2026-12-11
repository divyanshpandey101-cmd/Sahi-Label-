import React from "react";
import { PieChart, AlertTriangle, ShieldCheck } from "lucide-react";

export default function ComplianceCharts({ stats }) {
  if (!stats) return null;

  const {
    totalScans = 0,
    compliant = 0,
    nonCompliant = 0,
    needsReview = 0,
    complianceRate = 0,
    ruleViolations = {}
  } = stats;

  const compliantWidth = totalScans > 0 ? (compliant / totalScans) * 100 : 0;
  const nonCompliantWidth = totalScans > 0 ? (nonCompliant / totalScans) * 100 : 0;
  const needsReviewWidth = totalScans > 0 ? (needsReview / totalScans) * 100 : 0;

  // Rule code mapping
  const ruleNames = {
    LM01: "Manufacturer & Address",
    LM02: "Net Quantity Unit",
    LM03: "MRP & Tax Declaration",
    LM04: "Month/Year of Packing",
    LM05: "Consumer Care Redressal",
    LM06: "Minimum Font Height"
  };

  const ruleEntries = Object.entries(ruleViolations);
  const maxViolations = Math.max(...Object.values(ruleViolations), 1);

  // SVG circular gauge calculation
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (complianceRate / 100) * circumference;

  return (
    <div className="dashboard-grid-2col">
      {/* Chart 1: Compliance Distribution */}
      <div className="chart-card">
        <div className="card-header-clean">
          <div>
            <div className="card-title">
              <ShieldCheck size={18} color="#2563eb" />
              <span>Compliance Distribution</span>
            </div>
            <div className="card-subtitle">
              Aggregate legal compliance across all {totalScans} inspections
            </div>
          </div>
        </div>

        <div className="compliance-ring-container">
          {/* Circular SVG Gauge */}
          <div className="rate-circle-box">
            <svg width="130" height="130" viewBox="0 0 130 130">
              <circle
                cx="65"
                cy="65"
                r={radius}
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="10"
              />
              <circle
                cx="65"
                cy="65"
                r={radius}
                fill="none"
                stroke="#10b981"
                strokeWidth="10"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                transform="rotate(-90 65 65)"
                style={{ transition: "stroke-dashoffset 0.6s ease" }}
              />
            </svg>
            <div
              style={{
                position: "absolute",
                display: "flex",
                flexDirection: "column",
                alignItems: "center"
              }}
            >
              <span className="rate-percentage-number">{complianceRate}%</span>
              <span className="rate-percentage-label">Pass Rate</span>
            </div>
          </div>

          {/* Breakdown Progress Bars */}
          <div className="distribution-bars">
            <div className="bar-row">
              <div className="bar-meta">
                <span style={{ color: "#065f46" }}>Compliant ({compliant})</span>
                <span style={{ color: "#065f46" }}>{Math.round(compliantWidth)}%</span>
              </div>
              <div className="bar-track">
                <div
                  className="bar-fill compliant"
                  style={{ width: `${compliantWidth}%` }}
                />
              </div>
            </div>

            <div className="bar-row">
              <div className="bar-meta">
                <span style={{ color: "#991b1b" }}>Non-Compliant ({nonCompliant})</span>
                <span style={{ color: "#991b1b" }}>{Math.round(nonCompliantWidth)}%</span>
              </div>
              <div className="bar-track">
                <div
                  className="bar-fill noncompliant"
                  style={{ width: `${nonCompliantWidth}%` }}
                />
              </div>
            </div>

            <div className="bar-row">
              <div className="bar-meta">
                <span style={{ color: "#92400e" }}>Needs Review ({needsReview})</span>
                <span style={{ color: "#92400e" }}>{Math.round(needsReviewWidth)}%</span>
              </div>
              <div className="bar-track">
                <div
                  className="bar-fill warning"
                  style={{ width: `${needsReviewWidth}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chart 2: Rule Violations Frequency */}
      <div className="chart-card">
        <div className="card-header-clean">
          <div>
            <div className="card-title">
              <AlertTriangle size={18} color="#ef4444" />
              <span>Rule Violation Frequency (LM01–LM06)</span>
            </div>
            <div className="card-subtitle">
              Top failure / warning causes under Packaged Commodities Rules, 2011
            </div>
          </div>
        </div>

        <div className="rule-frequency-list">
          {ruleEntries.map(([ruleCode, count]) => {
            const barPct = Math.round((count / maxViolations) * 100);
            return (
              <div key={ruleCode} className="rule-freq-item">
                <span className="rule-badge">{ruleCode}</span>
                <span className="rule-name-label" title={ruleNames[ruleCode]}>
                  {ruleNames[ruleCode] || ruleCode}
                </span>
                <div className="rule-freq-bar-container">
                  <div
                    className="rule-freq-fill"
                    style={{
                      width: `${count > 0 ? barPct : 0}%`,
                      opacity: count > 0 ? 1 : 0.2
                    }}
                  />
                </div>
                <span className="rule-violation-count">
                  {count} {count === 1 ? "flag" : "flags"}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

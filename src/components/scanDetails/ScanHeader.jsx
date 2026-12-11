import React from "react";
import { CheckCircle2, Clock, MapPin, Shield, User, Building } from "lucide-react";
import StatusBadge from "../common/StatusBadge";

export default function ScanHeader({ scan }) {
  if (!scan) return null;

  const dateObj = new Date(scan.timestamp);
  const formattedDate = dateObj.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });
  const formattedTime = dateObj.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit"
  });

  return (
    <div className="inspection-summary-card">
      <div className="inspection-headline">
        <div className="scan-id-chip-row">
          <span className="inspection-scan-id">{scan.id}</span>
          <StatusBadge status={scan.overallStatus} />
          {scan.verifiedByOfficer ? (
            <span className="verified-stamp">
              <CheckCircle2 size={13} />
              <span>Officer Verified</span>
            </span>
          ) : (
            <span className="verified-stamp unverified">
              <Clock size={13} />
              <span>Pending Officer Sign-off</span>
            </span>
          )}
        </div>

        <h1 className="inspection-product-title">{scan.productName}</h1>

        <div className="inspection-mfg-row">
          <span>
            <Building size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} />
            Manufacturer: <strong className="mfg-bold">{scan.manufacturer}</strong>
          </span>
          <span className="brand-divider">•</span>
          <span>
            Net Content: <strong className="mfg-bold">{scan.packSize}</strong> ({scan.category})
          </span>
          <span className="brand-divider">•</span>
          <span>
            <Clock size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} />
            Scanned: {formattedDate} at {formattedTime}
          </span>
          <span className="brand-divider">•</span>
          <span>
            <MapPin size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} />
            {scan.location}
          </span>
        </div>
      </div>

      <div className="overall-score-block">
        <div className="score-stats-col">
          <div className="score-stat-line" style={{ color: "#065f46" }}>
            <span className="dot-indicator green" />
            <span>Passed Checks: <strong>{scan.passedChecks} / 6</strong></span>
          </div>
          <div className="score-stat-line" style={{ color: "#991b1b" }}>
            <span className="dot-indicator red" />
            <span>Violations / Fails: <strong>{scan.failedChecks}</strong></span>
          </div>
          <div className="score-stat-line" style={{ color: "#92400e" }}>
            <span className="dot-indicator amber" />
            <span>Warnings / Review: <strong>{scan.warningChecks}</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}

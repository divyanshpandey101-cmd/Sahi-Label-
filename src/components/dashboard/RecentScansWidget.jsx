import React from "react";
import { ArrowRight, Eye, ShieldCheck, Calendar, MapPin } from "lucide-react";
import StatusBadge from "../common/StatusBadge";

export default function RecentScansWidget({ scans, onSelectScan, onViewAll }) {
  if (!scans || scans.length === 0) return null;

  return (
    <div className="widget-card">
      <div className="widget-header">
        <div>
          <div className="widget-title">Recent Inspection Scans</div>
          <div className="card-subtitle">
            Latest commodities scanned by field officers
          </div>
        </div>

        <button
          type="button"
          className="btn-secondary"
          onClick={onViewAll}
          style={{ fontSize: "0.82rem", padding: "0.45rem 0.85rem" }}
        >
          <span>View All in Repository</span>
          <ArrowRight size={15} />
        </button>
      </div>

      <div className="responsive-table-wrapper">
        <table className="scan-table">
          <thead>
            <tr>
              <th>Scan ID</th>
              <th>Product / Pack Size</th>
              <th>Manufacturer</th>
              <th>Date & Location</th>
              <th>Status</th>
              <th>Checks Result</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {scans.map((scan) => {
              const formattedDate = new Date(scan.timestamp).toLocaleDateString(
                "en-IN",
                {
                  day: "2-digit",
                  month: "short",
                  year: "numeric"
                }
              );

              return (
                <tr key={scan.id}>
                  <td>
                    <span className="table-scan-id">{scan.id}</span>
                  </td>

                  <td>
                    <span className="table-product-name">{scan.productName}</span>
                    <span className="table-product-cat">
                      {scan.packSize} • {scan.category}
                    </span>
                  </td>

                  <td>
                    <span className="table-mfg">{scan.manufacturer}</span>
                  </td>

                  <td>
                    <div className="table-date">{formattedDate}</div>
                    <div
                      style={{
                        fontSize: "0.7rem",
                        color: "#94a3b8",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.25rem",
                        marginTop: "0.15rem"
                      }}
                    >
                      <MapPin size={11} />
                      <span style={{ maxWidth: "180px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {scan.location}
                      </span>
                    </div>
                  </td>

                  <td>
                    <StatusBadge status={scan.overallStatus} />
                  </td>

                  <td>
                    <div className="checks-summary-pills">
                      <span className="check-mini-pill pass" title="Passed Checks">
                        ✓ {scan.passedChecks}
                      </span>
                      {scan.failedChecks > 0 && (
                        <span className="check-mini-pill fail" title="Failed Checks">
                          ✗ {scan.failedChecks}
                        </span>
                      )}
                      {scan.warningChecks > 0 && (
                        <span className="check-mini-pill warn" title="Warnings">
                          ⚠ {scan.warningChecks}
                        </span>
                      )}
                    </div>
                  </td>

                  <td>
                    <button
                      type="button"
                      className="btn-inspect"
                      onClick={() => onSelectScan(scan.id)}
                      title="Inspect full Legal Metrology record"
                    >
                      <Eye size={14} />
                      <span>Inspect</span>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

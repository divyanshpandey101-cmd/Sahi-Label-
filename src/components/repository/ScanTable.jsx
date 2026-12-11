import React from "react";
import { Eye, MapPin, Calendar, SearchX, CheckCircle, AlertOctagon } from "lucide-react";
import StatusBadge from "../common/StatusBadge";

export default function ScanTable({ scans, onSelectScan, onResetFilters }) {
  if (scans.length === 0) {
    return (
      <div className="table-container">
        <div className="empty-state-box">
          <div className="empty-state-icon">
            <SearchX size={28} />
          </div>
          <h3 className="empty-state-title">No inspection records match your criteria</h3>
          <p className="empty-state-text">
            Try adjusting your search query, clearing specific filters, or resetting to view all Legal Metrology records.
          </p>
          <button
            type="button"
            className="btn-secondary"
            onClick={onResetFilters}
            style={{ marginTop: "1.25rem" }}
          >
            Clear All Filters
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="table-container">
      <div className="responsive-table-wrapper">
        <table className="scan-table">
          <thead>
            <tr>
              <th>Scan ID</th>
              <th>Product & Net Quantity</th>
              <th>Manufacturer</th>
              <th>Inspection Date & Location</th>
              <th>Compliance Status</th>
              <th>Rules Breakdown</th>
              <th style={{ textAlign: "right" }}>Inspect Record</th>
            </tr>
          </thead>
          <tbody>
            {scans.map((scan) => {
              const dateObj = new Date(scan.timestamp);
              const formattedDate = dateObj.toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric"
              });
              const formattedTime = dateObj.toLocaleTimeString("en-IN", {
                hour: "2-digit",
                minute: "2-digit"
              });

              return (
                <tr key={scan.id}>
                  {/* Scan ID */}
                  <td>
                    <span className="table-scan-id">{scan.id}</span>
                  </td>

                  {/* Product & Size */}
                  <td>
                    <span className="table-product-name">{scan.productName}</span>
                    <span className="table-product-cat">
                      {scan.packSize} • {scan.category}
                    </span>
                  </td>

                  {/* Manufacturer */}
                  <td>
                    <span className="table-mfg">{scan.manufacturer}</span>
                  </td>

                  {/* Date & Location */}
                  <td>
                    <div className="table-date">
                      {formattedDate}, {formattedTime}
                    </div>
                    <div
                      style={{
                        fontSize: "0.72rem",
                        color: "#94a3b8",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.25rem",
                        marginTop: "0.15rem"
                      }}
                    >
                      <MapPin size={11} />
                      <span
                        style={{
                          maxWidth: "180px",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis"
                        }}
                        title={scan.location}
                      >
                        {scan.location}
                      </span>
                    </div>
                  </td>

                  {/* Overall Compliance Status */}
                  <td>
                    <StatusBadge status={scan.overallStatus} />
                  </td>

                  {/* Passed / Failed / Warnings */}
                  <td>
                    <div className="checks-summary-pills">
                      <span className="check-mini-pill pass" title={`${scan.passedChecks} Rules Passed`}>
                        ✓ {scan.passedChecks}
                      </span>
                      {scan.failedChecks > 0 && (
                        <span className="check-mini-pill fail" title={`${scan.failedChecks} Rules Failed`}>
                          ✗ {scan.failedChecks}
                        </span>
                      )}
                      {scan.warningChecks > 0 && (
                        <span className="check-mini-pill warn" title={`${scan.warningChecks} Warnings`}>
                          ⚠ {scan.warningChecks}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Action Button */}
                  <td style={{ textAlign: "right" }}>
                    <button
                      type="button"
                      className="btn-inspect"
                      onClick={() => onSelectScan(scan.id)}
                      title="Inspect full Legal Metrology record"
                    >
                      <Eye size={14} />
                      <span>Inspect Details</span>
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

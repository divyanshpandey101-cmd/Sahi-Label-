import React from "react";
import { Package, ShieldCheck, Camera, Info, UserCheck, Layers } from "lucide-react";

export default function ProductPreview({ scan }) {
  if (!scan) return null;

  return (
    <div className="preview-card">
      <div className="preview-card-header">
        <span>Package Scan & Bounding Box</span>
        <span style={{ fontSize: "0.72rem", color: "#64748b", fontWeight: 600 }}>
          Scale Calibration Active
        </span>
      </div>

      {/* Visual Product Packet Frame */}
      <div className="product-mockup-frame">
        <div className="packet-mockup-box">
          <div className="packet-brand-header">
            <div className="packet-brand-text">{scan.productName}</div>
            <div style={{ fontSize: "0.62rem", color: "#64748b" }}>
              {scan.category}
            </div>
          </div>

          <div className="packet-pdp-content">
            {/* Simulated OCR Detection Bounding Box Tags */}
            <div className="bounding-box-tag pass" title="LM01: Detected Manufacturer">
              [LM01] Mfg: {scan.manufacturer.slice(0, 18)}...
            </div>
            <div className="bounding-box-tag pass" title="LM02: Detected Net Wt">
              [LM02] Net Qty: {scan.packSize}
            </div>
            <div
              className={`bounding-box-tag ${
                scan.checks.find((c) => c.ruleId === "LM03")?.status === "PASSED"
                  ? "pass"
                  : scan.checks.find((c) => c.ruleId === "LM03")?.status === "WARNING"
                  ? "warn"
                  : "fail"
              }`}
              title="LM03: MRP Detection"
            >
              [LM03] MRP: {scan.checks.find((c) => c.ruleId === "LM03")?.extractedValue.slice(0, 15)}...
            </div>
            <div
              className={`bounding-box-tag ${
                scan.checks.find((c) => c.ruleId === "LM04")?.status === "PASSED"
                  ? "pass"
                  : "fail"
              }`}
              title="LM04: Packing Date Detection"
            >
              [LM04] Date: {scan.checks.find((c) => c.ruleId === "LM04")?.extractedValue}
            </div>
            <div
              className={`bounding-box-tag ${
                scan.checks.find((c) => c.ruleId === "LM06")?.status === "PASSED"
                  ? "pass"
                  : scan.checks.find((c) => c.ruleId === "LM06")?.status === "WARNING"
                  ? "warn"
                  : "fail"
              }`}
              title="LM06: Font Height Measurement"
            >
              [LM06] Font: {scan.checks.find((c) => c.ruleId === "LM06")?.extractedValue.slice(0, 8)}
            </div>
          </div>

          {/* Reference Coin Indicator */}
          <div className="coin-scale-indicator" title="₹1 Reference Coin used by OpenCV for physical scale measurement">
            ₹1
          </div>
        </div>
      </div>

      {/* Package Metadata */}
      <div className="packet-meta-list">
        <div className="meta-item">
          <span className="meta-item-label">Inspecting Officer</span>
          <span className="meta-item-value">{scan.officerName}</span>
        </div>
        <div className="meta-item">
          <span className="meta-item-label">Jurisdiction Area</span>
          <span className="meta-item-value">{scan.location.split(",")[0]}</span>
        </div>
        <div className="meta-item">
          <span className="meta-item-label">Pack Category</span>
          <span className="meta-item-value">{scan.category}</span>
        </div>
        <div className="meta-item">
          <span className="meta-item-label">Declared Net Qty</span>
          <span className="meta-item-value">{scan.packSize}</span>
        </div>
        <div className="meta-item">
          <span className="meta-item-label">Verification ID</span>
          <span className="meta-item-value" style={{ fontFamily: "monospace" }}>
            {scan.id}
          </span>
        </div>
      </div>

      {/* Module Boundary Clarity Notice */}
      <div className="team-disclaimer-box">
        <strong>SIH Module Architecture:</strong>
        <br />
        • Camera Capture by <em>Sonit (Scan UI)</em>
        <br />
        • OCR & Bounding Boxes by <em>Rawat (OCR Lead)</em>
        <br />
        • Rule Engine Logic by <em>Divyansh (Rule Engine Lead)</em>
        <br />
        • PDF Reports by <em>Aryan (Reports Lead)</em>
        <br />
        • Data displayed & archived by <strong>Chitranshi (Dashboard & Repository)</strong>
      </div>
    </div>
  );
}

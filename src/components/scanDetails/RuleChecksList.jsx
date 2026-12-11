import React from "react";
import StatusBadge from "../common/StatusBadge";
import { CheckCircle2, XCircle, AlertTriangle, FileText, Bookmark } from "lucide-react";

export default function RuleChecksList({ checks = [] }) {
  if (!checks || checks.length === 0) return null;

  return (
    <div className="rules-checklist-container">
      <div className="section-section-title">
        <span>Statutory Declarations Verification (LM01–LM06)</span>
        <span style={{ fontSize: "0.78rem", fontWeight: 600, color: "#64748b" }}>
          Legal Metrology (Packaged Commodities) Rules, 2011
        </span>
      </div>

      {checks.map((chk) => {
        let cardClass = "card-pass";
        if (chk.status === "FAILED") cardClass = "card-fail";
        if (chk.status === "WARNING") cardClass = "card-warn";

        return (
          <div key={chk.ruleId} className={`rule-check-card ${cardClass}`}>
            <div className="check-card-header">
              <div className="check-title-group">
                <div className="check-badge-row">
                  <span className="check-rule-code">{chk.ruleId}</span>
                  <h3 className="check-rule-name">{chk.ruleName}</h3>
                </div>
                <div className="check-legal-ref">
                  <Bookmark size={12} style={{ display: "inline", verticalAlign: "middle", marginRight: "3px" }} />
                  {chk.legalRef}
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <StatusBadge status={chk.status} />
              </div>
            </div>

            <div className="check-body-grid">
              {/* Extracted Value */}
              <div className="data-col-group">
                <span className="data-field-label">Extracted from Packaging:</span>
                <div className="data-field-value extracted">
                  {chk.extractedValue}
                </div>
                {chk.confidence && (
                  <span style={{ fontSize: "0.68rem", color: "#64748b", marginTop: "0.2rem" }}>
                    OCR Model Confidence: <strong>{Math.round(chk.confidence * 100)}%</strong>
                  </span>
                )}
              </div>

              {/* Prescribed Legal Standard */}
              <div className="data-col-group">
                <span className="data-field-label">Prescribed Rule Requirement:</span>
                <div className="data-field-value" style={{ fontSize: "0.82rem", color: "#334155" }}>
                  {chk.prescribedRequirement}
                </div>
              </div>
            </div>

            {/* Officer Audit Notes / Compliance Remarks */}
            <div className="check-remarks-row">
              <span className="remarks-tag">Analysis:</span>
              <span>{chk.remarks}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

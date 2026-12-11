import React from "react";
import { BookOpen, Scale, AlertTriangle, ShieldCheck, FileCheck } from "lucide-react";
import { LM_RULES_INFO } from "../data/mockScans";

export default function RulesReferencePage({ onNavigate }) {
  return (
    <div className="animate-fade-in">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Legal Metrology Compliance Rules Reference</h1>
          <p className="page-desc">
            Statutory framework for pre-packaged commodities under Legal Metrology (Packaged Commodities) Rules, 2011
          </p>
        </div>

        <button
          type="button"
          className="btn-primary"
          onClick={() => onNavigate("repository")}
        >
          <span>Return to Repository</span>
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "1.25rem", maxWidth: "1100px" }}>
        {LM_RULES_INFO.map((rule) => (
          <div
            key={rule.code}
            style={{
              background: "#ffffff",
              borderRadius: "12px",
              border: "1px solid #e2e8f0",
              padding: "1.5rem",
              boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.75rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                <span
                  style={{
                    fontFamily: "monospace",
                    fontSize: "0.85rem",
                    fontWeight: 800,
                    background: "#eff6ff",
                    color: "#1d4ed8",
                    padding: "0.2rem 0.55rem",
                    borderRadius: "4px",
                    border: "1px solid #dbeafe"
                  }}
                >
                  {rule.code}
                </span>
                <h2 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#0f172a" }}>
                  {rule.title}
                </h2>
              </div>

              <span
                style={{
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  color: "#64748b",
                  background: "#f1f5f9",
                  padding: "0.25rem 0.65rem",
                  borderRadius: "9999px"
                }}
              >
                {rule.section}
              </span>
            </div>

            <p style={{ fontSize: "0.88rem", color: "#334155", lineHeight: 1.6, marginBottom: "1rem" }}>
              {rule.description}
            </p>

            <div
              style={{
                background: "#fef2f2",
                border: "1px solid #fecaca",
                borderRadius: "8px",
                padding: "0.65rem 1rem",
                fontSize: "0.78rem",
                color: "#991b1b",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem"
              }}
            >
              <AlertTriangle size={15} color="#dc2626" style={{ flexShrink: 0 }} />
              <span>
                <strong>Penal Provision:</strong> {rule.penalty}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

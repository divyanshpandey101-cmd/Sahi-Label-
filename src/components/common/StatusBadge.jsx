import React from "react";
import { CheckCircle2, XCircle, AlertTriangle } from "lucide-react";

export default function StatusBadge({ status, size = "md" }) {
  if (!status) return null;

  const normalized = status.toUpperCase();

  if (normalized === "COMPLIANT" || normalized === "PASSED") {
    return (
      <span className="status-badge compliant" title="Compliant with Legal Metrology Rules">
        <span className="status-badge-dot" />
        <CheckCircle2 size={size === "sm" ? 12 : 14} />
        <span>{status === "PASSED" ? "Passed" : "Compliant"}</span>
      </span>
    );
  }

  if (normalized === "NON-COMPLIANT" || normalized === "FAILED") {
    return (
      <span className="status-badge non-compliant" title="Violates Legal Metrology Rules">
        <span className="status-badge-dot" />
        <XCircle size={size === "sm" ? 12 : 14} />
        <span>{status === "FAILED" ? "Failed" : "Non-Compliant"}</span>
      </span>
    );
  }

  // Needs Review / Warning
  return (
    <span className="status-badge needs-review" title="Flagged for manual officer review">
      <span className="status-badge-dot" />
      <AlertTriangle size={size === "sm" ? 12 : 14} />
      <span>{status === "WARNING" ? "Warning" : "Needs Review"}</span>
    </span>
  );
}

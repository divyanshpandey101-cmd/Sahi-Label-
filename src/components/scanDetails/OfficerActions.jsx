import React, { useState } from "react";
import { UserCheck, AlertTriangle, Save, CheckCircle2 } from "lucide-react";

export default function OfficerActions({ scan, onUpdateVerification }) {
  const [notes, setNotes] = useState(scan.officerNotes || "");
  const [isVerified, setIsVerified] = useState(scan.verifiedByOfficer);
  const [saveFeedback, setSaveFeedback] = useState("");

  const handleSaveNotes = async () => {
    try {
      await onUpdateVerification(scan.id, {
        officerNotes: notes,
        verifiedByOfficer: isVerified
      });
      setSaveFeedback("Officer audit remarks recorded successfully!");
      setTimeout(() => setSaveFeedback(""), 3000);
    } catch (err) {
      setSaveFeedback("Failed to record remarks: " + err.message);
    }
  };

  const handleToggleVerified = async (newStatus) => {
    setIsVerified(newStatus);
    try {
      await onUpdateVerification(scan.id, {
        officerNotes: notes,
        verifiedByOfficer: newStatus
      });
      setSaveFeedback(
        newStatus
          ? "Record signed-off as Verified by Inspecting Officer!"
          : "Sign-off retracted. Flagged for re-inspection."
      );
      setTimeout(() => setSaveFeedback(""), 3500);
    } catch (err) {
      setSaveFeedback("Update failed: " + err.message);
    }
  };

  return (
    <div className="officer-actions-panel">
      <div className="officer-panel-title">
        <UserCheck size={18} color="#2563eb" />
        <span>Officer Inspection Log & Verification Actions</span>
      </div>

      <div>
        <label
          htmlFor="officer-remarks"
          style={{
            display: "block",
            fontSize: "0.75rem",
            fontWeight: 700,
            color: "#64748b",
            textTransform: "uppercase",
            marginBottom: "0.35rem"
          }}
        >
          Official Field Inspection Remarks / Evidence Notes:
        </label>
        <textarea
          id="officer-remarks"
          className="officer-textarea"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Enter inspector audit notes, sample seizure memo numbers, or re-inspection requirements..."
        />
      </div>

      {saveFeedback && (
        <div
          style={{
            padding: "0.5rem 0.85rem",
            borderRadius: "6px",
            fontSize: "0.8rem",
            fontWeight: 600,
            background: saveFeedback.includes("failed") ? "#fef2f2" : "#ecfdf5",
            color: saveFeedback.includes("failed") ? "#991b1b" : "#065f46",
            border: saveFeedback.includes("failed")
              ? "1px solid #fecaca"
              : "1px solid #a7f3d0"
          }}
        >
          {saveFeedback}
        </div>
      )}

      <div className="officer-actions-bar">
        <button
          type="button"
          className="btn-secondary"
          onClick={handleSaveNotes}
          title="Save audit notes to repository record"
        >
          <Save size={15} />
          <span>Save Audit Notes</span>
        </button>

        <div style={{ display: "flex", gap: "0.65rem" }}>
          {isVerified ? (
            <button
              type="button"
              className="btn-flag-danger"
              onClick={() => handleToggleVerified(false)}
              title="Flag packet for formal notice and re-inspection"
            >
              <AlertTriangle size={15} />
              <span>Flag for Seizure / Re-inspection</span>
            </button>
          ) : (
            <button
              type="button"
              className="btn-verify-success"
              onClick={() => handleToggleVerified(true)}
              title="Formally sign-off record as reviewed"
            >
              <CheckCircle2 size={15} />
              <span>Mark Verified by Officer</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

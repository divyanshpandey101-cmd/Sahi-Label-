import React, { useState, useEffect } from "react";
import { ArrowLeft, RefreshCw, Printer, ShieldCheck, Share2 } from "lucide-react";
import ScanHeader from "../components/scanDetails/ScanHeader";
import ProductPreview from "../components/scanDetails/ProductPreview";
import RuleChecksList from "../components/scanDetails/RuleChecksList";
import OfficerActions from "../components/scanDetails/OfficerActions";
import { scanService } from "../services/scanService";

export default function ScanDetailPage({ scanId, onBack, onNavigate }) {
  const [scan, setScan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadScan = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await scanService.fetchScanById(scanId);
      setScan(data);
    } catch (err) {
      setError(err.message || "Failed to load scan record.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (scanId) {
      loadScan();
    }
  }, [scanId]);

  const handleUpdateVerification = async (id, payload) => {
    const updated = await scanService.updateOfficerVerification(id, payload);
    setScan(updated);
  };

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "5rem 2rem", color: "#64748b" }}>
        <p style={{ fontWeight: 600 }}>Loading inspection record {scanId}...</p>
      </div>
    );
  }

  if (error || !scan) {
    return (
      <div className="animate-fade-in" style={{ padding: "3rem 2rem", textAlign: "center" }}>
        <h2 style={{ color: "#dc2626", marginBottom: "0.5rem" }}>Record Not Found</h2>
        <p style={{ color: "#64748b", marginBottom: "1.5rem" }}>
          {error || `Scan record '${scanId}' could not be located in the repository.`}
        </p>
        <button type="button" className="btn-primary" onClick={onBack}>
          <ArrowLeft size={16} />
          <span>Back to Repository</span>
        </button>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Navigation & Actions Top Bar */}
      <div className="details-nav-bar">
        <button type="button" className="btn-back-link" onClick={onBack}>
          <ArrowLeft size={18} />
          <span>Back to Repository</span>
        </button>

        <div className="details-action-buttons">
          <button
            type="button"
            className="btn-secondary"
            onClick={loadScan}
            title="Reload this record"
          >
            <RefreshCw size={14} />
            <span>Reload</span>
          </button>

          <button
            type="button"
            className="btn-secondary"
            onClick={() => onNavigate("rules")}
            title="View Legal Metrology Rules handbook"
          >
            <span>LM Rules Handbook</span>
          </button>
        </div>
      </div>

      {/* Main Inspection Header */}
      <ScanHeader scan={scan} />

      {/* 2-Column Inspection View */}
      <div className="inspection-layout-grid">
        {/* Left Column: Product Visual Mock & Details */}
        <ProductPreview scan={scan} />

        {/* Right Column: 6 Legal Metrology Rule Checks (LM01-LM06) & Officer Actions */}
        <div>
          <RuleChecksList checks={scan.checks} />
          <OfficerActions
            scan={scan}
            onUpdateVerification={handleUpdateVerification}
          />
        </div>
      </div>
    </div>
  );
}

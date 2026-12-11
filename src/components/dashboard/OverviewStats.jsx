import React from "react";
import { Files, CheckCircle, AlertOctagon, HelpCircle } from "lucide-react";
import StatCard from "../common/StatCard";

export default function OverviewStats({ stats, onFilterSelect }) {
  if (!stats) return null;

  const { totalScans, compliant, nonCompliant, needsReview } = stats;

  const compliantPct = totalScans > 0 ? Math.round((compliant / totalScans) * 100) : 0;
  const nonCompliantPct = totalScans > 0 ? Math.round((nonCompliant / totalScans) * 100) : 0;
  const needsReviewPct = totalScans > 0 ? Math.round((needsReview / totalScans) * 100) : 0;

  return (
    <div className="stat-cards-grid">
      <StatCard
        title="Total Scans"
        value={totalScans}
        icon={Files}
        iconVariant="total"
        subtext="All packaged commodities inspected"
        onClick={() => onFilterSelect && onFilterSelect("All")}
      />

      <StatCard
        title="Compliant"
        value={compliant}
        percentage={compliantPct}
        percentageType="good"
        icon={CheckCircle}
        iconVariant="compliant"
        subtext="Passed all 6 LM mandatory rules"
        onClick={() => onFilterSelect && onFilterSelect("Compliant")}
      />

      <StatCard
        title="Non-Compliant"
        value={nonCompliant}
        percentage={nonCompliantPct}
        percentageType="danger"
        icon={AlertOctagon}
        iconVariant="noncompliant"
        subtext="Violated at least 1 mandatory rule"
        onClick={() => onFilterSelect && onFilterSelect("Non-Compliant")}
      />

      <StatCard
        title="Needs Review"
        value={needsReview}
        percentage={needsReviewPct}
        percentageType="neutral"
        icon={HelpCircle}
        iconVariant="warning"
        subtext="Ambiguous / Borderline checks"
        onClick={() => onFilterSelect && onFilterSelect("Needs Review")}
      />
    </div>
  );
}

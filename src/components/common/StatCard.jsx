import React from "react";

export default function StatCard({
  title,
  value,
  percentage,
  percentageType = "neutral", // "good" | "danger" | "neutral"
  icon: Icon,
  iconVariant = "total", // "total" | "compliant" | "noncompliant" | "warning"
  subtext,
  onClick
}) {
  return (
    <div
      className="stat-card"
      onClick={onClick}
      style={{ cursor: onClick ? "pointer" : "default" }}
    >
      <div className="stat-card-top">
        <span className="stat-label">{title}</span>
        <div className={`stat-icon-wrapper stat-icon-${iconVariant}`}>
          <Icon size={20} />
        </div>
      </div>

      <div className="stat-value-row">
        <span className="stat-value">{value}</span>
        {percentage !== undefined && (
          <span className={`stat-percentage-badge ${percentageType}`}>
            {percentage}%
          </span>
        )}
      </div>

      {subtext && <span className="stat-subtext">{subtext}</span>}
    </div>
  );
}

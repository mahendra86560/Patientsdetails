import React from "react";


function StatsCards({ diagnosisHistory = [] }) {
  if (!diagnosisHistory.length) return null;

  const latest =
    diagnosisHistory[diagnosisHistory.length - 1];

  return (
    <div className="stats-container">
      <div className="stat-card respiratory">
        <div className="stat-icon">🫁</div>

        <h4>Respiratory Rate</h4>

        <h2>
          {latest.respiratory_rate?.value || "--"} bpm
        </h2>

        <p>
          {latest.respiratory_rate?.levels || "Normal"}
        </p>
      </div>

      <div className="stat-card temperature">
        <div className="stat-icon">🌡️</div>

        <h4>Temperature</h4>

        <h2>
          {latest.temperature?.value || "--"}°F
        </h2>

        <p>
          {latest.temperature?.levels || "Normal"}
        </p>
      </div>

      <div className="stat-card heart">
        <div className="stat-icon">❤️</div>

        <h4>Heart Rate</h4>

        <h2>
          {latest.heart_rate?.value || "--"} bpm
        </h2>

        <p>
          {latest.heart_rate?.levels || "Normal"}
        </p>
      </div>
    </div>
  );
}

export default StatsCards;
import React from "react";


function LabResults({ labResults = [] }) {
  return (
    <div className="lab-results-card">
      <h2>Lab Results</h2>

      <div className="lab-results-list">
        {labResults.length > 0 ? (
          labResults.map((result, index) => (
            <div
              key={index}
              className="lab-result-item"
            >
              <span>{result}</span>

              <button className="download-btn">
                ⬇
              </button>
            </div>
          ))
        ) : (
          <p>No Lab Results Available</p>
        )}
      </div>
    </div>
  );
}

export default LabResults;
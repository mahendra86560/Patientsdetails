import React from "react";


function DiagnosticTable({ diagnostics = [] }) {
  if (!diagnostics.length) {
    return (
      <div className="diagnostic-card">
        <h2>Diagnostic List</h2>
        <p>No diagnostic data available.</p>
      </div>
    );
  }

  return (
    <div className="diagnostic-card">
      <h2>Diagnostic List</h2>

      <div className="table-wrapper">
        <table className="diagnostic-table">
          <thead>
            <tr>
              <th>Problem / Diagnosis</th>
              <th>Description</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {diagnostics.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>{item.description}</td>
                <td>{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DiagnosticTable;
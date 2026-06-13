import React from "react";
import "./Sidebar.css";

const Sidebar = ({ patients, selectedPatient }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Patients</h2>
      </div>

      <div className="patient-list">
        {patients.map((patient, index) => (
          <div
            key={index}
            className={`patient-card ${
              patient.name === selectedPatient?.name ? "active" : ""
            }`}
          >
            <img
              src={patient.profile_picture}
              alt={patient.name}
              className="patient-image"
            />

            <div className="patient-info">
              <h4>{patient.name}</h4>
              <p>
                {patient.gender}, {patient.age}
              </p>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
import React from "react";


function PatientProfile({ patient }) {
  if (!patient) return null;

  return (
    <div className="profile-card">
      <div className="profile-header">
        <img
          src={patient.profile_picture}
          alt={patient.name}
          className="profile-image"
        />

        <h2>{patient.name}</h2>
      </div>

      <div className="profile-details">
        <div className="detail-item">
          <div className="detail-icon">📅

          <div className="detail-content">
            <span className="label"> <b>Date Of Birth: </b></span>
            <span className="value">
              {patient.date_of_birth}
            </span>
          </div>
          </div>
        </div>

        <div className="detail-item">
          <div className="detail-icon">⚥</div>

          <div className="detail-content">
            <span className="label"><b>Gender: </b></span>
            <span className="value">
              {patient.gender}
            </span>
          </div>
        </div>

        <div className="detail-item">
          <div className="detail-icon">📞</div>

          <div className="detail-content">
            <span className="label"><b>Contact Info: </b></span>
            <span className="value">
              {patient.phone_number}
            </span>
          </div>
        </div>

        <div className="detail-item">
          <div className="detail-icon">☎️</div>

          <div className="detail-content">
            <span className="label">
              <b>Emergency Contacts: </b>
            </span>
            <span className="value">
              {patient.emergency_contact}
            </span>
          </div>
        </div>

        <div className="detail-item">
          <div className="detail-icon">🛡️ </div>

          <div className="detail-content">
            <span className="label">
             <b>Insurance Provider:</b>
            </span>
            <span className="value">
              {patient.insurance_type}
            </span>
          </div>
        </div>
      </div>

      <button className="profile-btn btn-dark">
        Show All Information
      </button>
    </div>
  );
}

export default PatientProfile;
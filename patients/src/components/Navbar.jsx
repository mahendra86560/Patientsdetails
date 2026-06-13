import React from "react";


function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <h2><b>Tech.Care</b></h2>
      </div>

      <ul className="nav-links">
        <li>🏠 Overview</li>
        <li className="active">👨‍⚕️ Patients</li>
        <li>📅 Schedule</li>
        <li>💬 Message</li>
        <li>💳 Transactions</li>
      </ul>

      <div className="profile-nav">
        <img
          src="https://i.pravatar.cc/40"
          alt="profile"
        />
        <div>
          <h4>Dr. Williams</h4>
          <p>General Practitioner</p>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
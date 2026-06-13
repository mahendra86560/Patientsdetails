import { useEffect, useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import PatientProfile from "./components/PatientProfile";
import DiagnosisChart from "./components/DiagnosisChart";
import StatsCards from "./components/StatsCard";
import DiagnosticTable from "./components/DiagnosticTable";
import LabResults from "./components/LabResult";

import { getPatients, getJessicaTaylor } from "./services/api";

function App() {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const allPatients = await getPatients();
        const jessica = await getJessicaTaylor();

        setPatients(allPatients);
        setSelectedPatient(jessica);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <h2>Loading Dashboard...</h2>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      {/* Top Navbar */}
      <Navbar />

      {/* Dashboard Layout */}
      <div className="app-container">
        {/* Left Sidebar */}
        <aside className="sidebar-wrapper">
          <Sidebar
            patients={patients}
            selectedPatient={selectedPatient}
          />
        </aside>

        {/* Main Content */}
        <main className="main-content">
          <DiagnosisChart
            history={selectedPatient?.diagnosis_history || []}
          />

          <StatsCards
            diagnosisHistory={
              selectedPatient?.diagnosis_history || []
            }
          />

          <DiagnosticTable
            diagnostics={
              selectedPatient?.diagnostic_list || []
            }
          />
        </main>

        {/* Right Profile */}
        <aside className="profile-wrapper">
          <PatientProfile patient={selectedPatient} />

         <div  className="bg-white">
           <LabResults
            labResults={
              selectedPatient?.lab_results || []
            }
          />
        </div>
        </aside>
      </div>
    </div>
  );
}

export default App;
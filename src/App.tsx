import { useEffect, useState } from "react";

import type { Patient } from "./types/patient";
import { getPatients } from "./services/patientService";

import Navbar from "./components/Navbar/Navbar";
import Sidebar from "./components/Sidebar/Sidebar";
import MainContent from "./components/MainContent/MainContent";
import PatientProfile from "./components/PatientProfile/PatientProfile";
import DiagnosisHistory from "./components/DiagnosisHistory/DiagnosisHistory";
import DiagnosticList from "./components/DiagnosticList/DiagnosticList";
import LabResults from "./components/LabResults/LabResults";

import "./styles/global.css";

function App() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatient, setSelectedPatient] =
    useState<Patient | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPatients = async () => {
      try {
        const data = await getPatients();

        setPatients(data);

        const jessica = data.find(
          (patient) => patient.name === "Jessica Taylor"
        );

        if (jessica) {
          setSelectedPatient(jessica);
        }
      } catch (error) {
        console.error("Error fetching patients:", error);
      } finally {
        setLoading(false);
      }
    };

    loadPatients();
  }, []);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <Sidebar
          patients={patients}
          selectedPatient={selectedPatient}
        />

        
<MainContent>
  <div className="history-card">
    <DiagnosisHistory patient={selectedPatient} />
  </div>

  <div className="diagnostic-card">
    <DiagnosticList patient={selectedPatient} />
  </div>
</MainContent>
        <div className="right-panel">
          <PatientProfile patient={selectedPatient} />
           <LabResults patient={selectedPatient} />
        </div>
      </div>
    </>
  );
}

export default App;
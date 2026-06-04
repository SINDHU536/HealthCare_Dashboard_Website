import "./Sidebar.css";
import type { Patient } from "../../types/patient";
import searchIcon from "../../assets/search.svg";

import { HiOutlineDotsHorizontal } from "react-icons/hi";
interface SidebarProps {
  patients: Patient[];
  selectedPatient: Patient | null;
}

function Sidebar({
  patients,
  selectedPatient,
}: SidebarProps) {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>Patients</h2>
         <img
    src={searchIcon}
    alt="Search"
    className="search-icon"
  />
      </div>

      <div className="patient-list">
        {patients.map((patient) => (
          <div
            key={patient.name}
            className={`patient-item ${
              selectedPatient?.name === patient.name
                ? "active"
                : ""
            }`}
          >
             <div className="patient-left">
            <img
              src={patient.profile_picture}
              alt={patient.name}
            />

            <div className="patient-info">
              <h4>{patient.name}</h4>
              <p>
                {patient.gender}, {patient.age}
              </p>
            </div>
            </div>
           <HiOutlineDotsHorizontal className="more-icon" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;
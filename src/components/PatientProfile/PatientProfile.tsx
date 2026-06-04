import "./PatientProfile.css";

import calendarIcon from "../../assets/calendar.svg";
import genderIcon from "../../assets/gender.svg";
import phoneIcon from "../../assets/phone.svg";
import insuranceIcon from "../../assets/InsuranceIcon.svg";

import type { Patient } from "../../types/patient";

interface Props {
  patient: Patient | null;
}

function PatientProfile({ patient }: Props) {
  if (!patient) return null;

  const formattedDate = new Date(
    patient.date_of_birth
  ).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="patient-profile">
      <img
        src={patient.profile_picture}
        alt={patient.name}
        className="profile-image"
      />

      <h2>{patient.name}</h2>

      <div className="profile-row">
        <div className="icon-box">
          <img src={calendarIcon} alt="" />
        </div>

        <div>
          <span className="label">
            Date Of Birth
          </span>

          <p>{formattedDate}</p>
        </div>
      </div>

      <div className="profile-row">
        <div className="icon-box">
          <img src={genderIcon} alt="" />
        </div>

        <div>
          <span className="label">
            Gender
          </span>

          <p>{patient.gender}</p>
        </div>
      </div>

      <div className="profile-row">
        <div className="icon-box">
          <img src={phoneIcon} alt="" />
        </div>

        <div>
          <span className="label">
            Contact Info.
          </span>

          <p>{patient.phone_number}</p>
        </div>
      </div>

      <div className="profile-row">
        <div className="icon-box">
          <img src={phoneIcon} alt="" />
        </div>

        <div>
          <span className="label">
            Emergency Contacts
          </span>

          <p>{patient.emergency_contact}</p>
        </div>
      </div>

      <div className="profile-row">
        <div className="icon-box">
          <img src={insuranceIcon} alt="" />
        </div>

        <div>
          <span className="label">
            Insurance Provider
          </span>

          <p>{patient.insurance_type}</p>
        </div>
      </div>

      <button className="show-btn">
        Show All Information
      </button>
    </div>
  );
}

export default PatientProfile;
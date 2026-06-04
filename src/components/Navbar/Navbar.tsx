import logo from "../../assets/Logo.svg";

import homeIcon from "../../assets/Overview.svg";
import patientsIcon from "../../assets/patients.svg";
import scheduleIcon from "../../assets/schedule.svg";
import messageIcon from "../../assets/message.svg";
import transactionsIcon from "../../assets/transactions.svg";
import doctorImage from "../../assets/doctor.png";
import settingsIcon from "../../assets/settings.svg";
import moreIcon from "../../assets/moreVertical.svg";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <img src={logo} alt="Tech Care" />
      </div>

      <div className="nav-links">
        <div className="nav-item">
          <img src={homeIcon} alt="" />
          <span>Overview</span>
        </div>

        <div className="nav-item active">
          <img src={patientsIcon} alt="" />
          <span>Patients</span>
        </div>

        <div className="nav-item">
          <img src={scheduleIcon} alt="" />
          <span>Schedule</span>
        </div>

        <div className="nav-item">
          <img src={messageIcon} alt="" />
          <span>Message</span>
        </div>

        <div className="nav-item">
          <img src={transactionsIcon} alt="" />
          <span>Transactions</span>
        </div>
      </div>

      <div className="navbar-right">
  <div className="doctor-info">
    <img
      src={doctorImage}
      alt="Dr Jose Simmons"
      className="doctor-image"
    />

    <div className="doctor-text">
      <h4>Dr. Jose Simmons</h4>
      <p>General Practitioner</p>
    </div>
  </div>

  <div className="navbar-actions">
    <img
      src={settingsIcon}
      alt="Settings"
      className="action-icon"
    />

    <img
      src={moreIcon}
      alt="More"
      className="action-icon"
    />
  </div>
</div>
    </nav>
  );
}

export default Navbar;
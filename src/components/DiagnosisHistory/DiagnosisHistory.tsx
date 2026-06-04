import "./DiagnosisHistory.css";
import type { Patient } from "../../types/patient";
import BloodPressureChart from "../BloodPressureChart/BloodPressureChart";
import heartIcon from "../../assets/HeartBPM.svg";
import temperatureIcon from "../../assets/Temperature.svg";
import respiratoryIcon from "../../assets/respiratory rate.svg";
interface Props {
  patient: Patient | null;
}

function DiagnosisHistory({ patient }: Props) {
  if (!patient) return null;

  const latest =
    patient.diagnosis_history[
      patient.diagnosis_history.length - 1
    ];

  return (
    <div className="diagnosis-history">
      <h2>Diagnosis History</h2>
        <BloodPressureChart diagnosisHistory={patient.diagnosis_history} />
      <div className="vitals-cards">
        <div className="vital-card respiratory">
  <div className="icon-circle">
    <img
      src={respiratoryIcon}
      alt="Respiratory"
    />
  </div>

  <h4>Respiratory Rate</h4>

  <h2>{latest.respiratory_rate.value} bpm</h2>

  <p>{latest.respiratory_rate.levels}</p>
</div>

        <div className="vital-card temperature">
  <div className="icon-circle">
    <img
      src={temperatureIcon}
      alt="Temperature"
    />
  </div>

  <h4>Temperature</h4>

  <h2>{latest.temperature.value}°F</h2>

  <p>{latest.temperature.levels}</p>
</div>

       <div className="vital-card heart">
  <div className="icon-circle">
    <img
      src={heartIcon}
      alt="Heart"
    />
  </div>

  <h4>Heart Rate</h4>

  <h2>{latest.heart_rate.value} bpm</h2>

  <p>{latest.heart_rate.levels}</p>
</div>
      </div>
    </div>
  );
}

export default DiagnosisHistory;